import assert from "node:assert/strict";
import { randomUUID, scryptSync } from "node:crypto";
import path from "node:path";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { eq } from "drizzle-orm";
import app from "../src/app";
import {
  db,
  pool,
  siteContentTable,
  consultationBookingsTable,
  bookingRepliesTable,
} from "@workspace/db";
import { seedContent } from "../src/lib/initialize-content";
import { sent } from "./mock-mail";
import { pageDefaults } from "../src/data/page-defaults";

process.env.ADMIN_EMAIL = "admin@example.com";
process.env.ADMIN_PASSWORD_HASH =
  "scrypt:131072:8:1:" +
  "ab".repeat(16) +
  ":" +
  scryptSync("cms-test-password", "ab".repeat(16), 64, {
    N: 131072,
    r: 8,
    p: 1,
    maxmem: 268435456,
  }).toString("hex");
process.env.NODE_ENV = "development";
let server: ReturnType<typeof app.listen> | undefined;
try {
  await migrate(db, { migrationsFolder: path.resolve("dist/migrations") });
  const legacySoftwareCopy = Object.fromEntries(Object.entries(pageDefaults["services-software-solutions"]).map(([key, field]) => [key, field.value]));
  await db.insert(siteContentTable).values({
    kind: "pages", id: "services-software-solutions", published: true,
    data: { ...legacySoftwareCopy, "001": "Draft custom capability" },
    publishedData: { ...legacySoftwareCopy, "001": "Published custom capability" },
  });
  await db.insert(siteContentTable).values({
    kind: "pages", id: "home", published: true,
    data: { "003": "Our custom draft headline", "004": "One Solution at a Time.", "section-testimonials": "Hidden" },
    publishedData: { "003": "Engineering the Future, ", "004": "Our custom published headline", "section-testimonials": "Hidden" },
  });
  await seedContent();
  const [upgradedHome] = await db.select().from(siteContentTable).where(eq(siteContentTable.id, "home"));
  assert.equal(upgradedHome.data["003"], "Our custom draft headline");
  assert.equal(upgradedHome.data["004"], pageDefaults.home["004"].value);
  assert.equal(upgradedHome.publishedData!["003"], pageDefaults.home["003"].value);
  assert.equal(upgradedHome.publishedData!["004"], "Our custom published headline");
  assert.equal(upgradedHome.publishedData!["section-testimonials"], "Hidden");
  assert.equal(upgradedHome.data["faq-1-question"], pageDefaults.home["faq-1-question"].value);
  const before = await db.select().from(siteContentTable);
  await seedContent();
  assert.equal(
    (await db.select().from(siteContentTable)).length,
    before.length,
  );
  server = app.listen(0, "127.0.0.1");
  await new Promise<void>((resolve, reject) => {
    server!.once("listening", resolve);
    server!.once("error", reject);
  });
  const base = `http://127.0.0.1:${(server.address() as { port: number }).port}/api`;
  let cookie = "",
    csrf = "";
  async function request(
    url: string,
    method = "GET",
    body?: unknown,
    auth = true,
  ) {
    return fetch(base + url, {
      method,
      headers: {
        "Content-Type": "application/json",
        ...(auth ? { Cookie: cookie, "X-CSRF-Token": csrf } : {}),
        ...(url === "/admin/login" ? { "X-Admin-Request": "1" } : {}),
      },
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    });
  }
  let res = await request("/admin/content/products");
  assert.equal(res.status, 401);
  res = await request("/admin/login", "POST", {
    email: "admin@example.com",
    password: "cms-test-password",
  });
  assert.equal(res.status, 200);
  cookie = res.headers.get("set-cookie")!.split(";")[0];
  csrf = ((await res.json()) as { csrfToken: string }).csrfToken;
  const pricingId = randomUUID();
  const pricingProduct = { slug: "pricing-test", name: "Pricing test", tagline: "Test", description: "A product for pricing tests", category: "Business", status: "Live", features: [] };
  let pricingVersion = 0;
  async function pricingCommand(data: Record<string, unknown>, action: string, expected = 200) {
    const response = await request(`/admin/content/products/${pricingId}`, "PUT", { data, action, version: pricingVersion });
    assert.equal(response.status, expected);
    if (expected === 200) pricingVersion = (await response.json() as { version: number }).version;
  }
  const publicPricing = async () => (await (await request("/products")).json() as Array<Record<string, unknown>>).find(p => p.id === pricingId);
  await pricingCommand(pricingProduct, "publish");
  assert.equal((await publicPricing())!.pricingVisibility, undefined, "Old products remain compatible");
  await pricingCommand({ ...pricingProduct, pricingVisibility: "Shown", price: " " }, "publish", 400);
  const withPrice = { ...pricingProduct, pricingVisibility: "Shown", price: "UGX 50,000 / month", pricingDetails: "Includes support" };
  await pricingCommand(withPrice, "save");
  assert.equal((await publicPricing())!.price, undefined, "Draft pricing stays private");
  await pricingCommand(withPrice, "publish");
  assert.equal((await publicPricing())!.price, withPrice.price);
  await pricingCommand({ ...withPrice, pricingVisibility: "Hidden" }, "publish");
  assert.equal((await publicPricing())!.pricingVisibility, "Hidden");
  assert.equal((await publicPricing())!.price, withPrice.price, "Hiding retains pricing values");
  assert.equal((await request(`/admin/content/products/${pricingId}`, "DELETE", { version: pricingVersion })).status, 200);
  const capabilityList = async () => await (await request("/capabilities")).json() as Array<Record<string, unknown>>;
  assert.equal((await capabilityList()).length, 6);
  assert.equal((await capabilityList())[0].title, "Published custom capability");
  const capabilityRows = await (await request("/admin/content/capabilities")).json() as Array<{ id: string; data: Record<string, unknown>; version: number }>;
  assert.equal(capabilityRows[0].data.title, "Draft custom capability");
  const capabilityId = randomUUID();
  const capabilityData = { title: "API Development", description: "Custom API integrations for business systems.", icon: "Code" };
  let capabilityVersion = 0;
  const updateCapability = async (action: string, data: Record<string, unknown> = capabilityData) => {
    const response = await request(`/admin/content/capabilities/${capabilityId}`, "PUT", {
      data, version: capabilityVersion, action, position: 999,
    });
    assert.equal(response.status, 200);
    capabilityVersion = (await response.json() as { version: number }).version;
  };
  await updateCapability("save");
  assert.equal((await capabilityList()).length, 6, "Draft capability must not appear publicly");
  await updateCapability("publish");
  assert.equal((await capabilityList()).at(-1)!.title, "API Development", "Published priority controls order");
  await updateCapability("save", { ...capabilityData, title: "Updated API Development" });
  assert.equal((await capabilityList()).at(-1)!.title, "API Development", "Draft edit must stay private");
  await updateCapability("publish", { ...capabilityData, title: "Updated API Development" });
  assert.equal((await capabilityList()).at(-1)!.title, "Updated API Development");
  const invalidCapability = await request(`/admin/content/capabilities/${capabilityId}`, "PUT", {
    data: { ...capabilityData, icon: "UnknownIcon" }, version: capabilityVersion, action: "publish",
  });
  assert.equal(invalidCapability.status, 400);
  await updateCapability("unpublish");
  assert.equal((await capabilityList()).length, 6);
  await updateCapability("publish");
  const deletedCapability = await request(`/admin/content/capabilities/${capabilityId}`, "DELETE", { version: capabilityVersion });
  assert.equal(deletedCapability.status, 200);
  assert.equal((await capabilityList()).length, 6);
  const seededCapability = capabilityRows[0];
  assert.equal((await request(`/admin/content/capabilities/${seededCapability.id}`, "DELETE", { version: seededCapability.version })).status, 200);
  await seedContent();
  assert.equal((await capabilityList()).length, 5, "Restart must not restore deleted capabilities");
  res = await request("/admin/content/products");
  const rows = (await res.json()) as Array<{
    id: string;
    data: Record<string, unknown>;
    version: number;
    position: number;
  }>;
  assert.equal(rows.length, 6);
  let row = rows[0];
  const changed = { ...row.data, name: "CMS integration test product" };
  res = await request(`/admin/content/products/${row.id}`, "PUT", {
    data: changed,
    version: row.version,
    position: 999,
    action: "save",
  });
  assert.equal(res.status, 200);
  let saved = (await res.json()) as typeof row;
  let products = (await (await request("/products")).json()) as Array<
    Record<string, unknown>
  >;
  assert.equal(products[0].name, row.data.name);
  assert.equal(products[0].id, row.id);
  res = await request(`/admin/content/products/${row.id}`, "PUT", {
    data: changed,
    version: row.version,
    position: 999,
    action: "publish",
  });
  assert.equal(res.status, 409);
  res = await request(`/admin/content/products/${row.id}`, "PUT", {
    data: changed,
    version: saved.version,
    position: 999,
    action: "publish",
  });
  assert.equal(res.status, 200);
  saved = (await res.json()) as typeof row;
  products = (await (await request("/products")).json()) as Array<
    Record<string, unknown>
  >;
  assert.equal(products.at(-1)!.name, changed.name);
  await seedContent();
  assert.equal(
    (
      await db
        .select()
        .from(siteContentTable)
        .where(eq(siteContentTable.id, row.id))
    )[0].data.name,
    changed.name,
  );
  res = await request(`/admin/content/products/${row.id}`, "PUT", {
    data: { ...changed, url: "javascript:alert(1)" },
    version: saved.version,
    position: 999,
    action: "save",
  });
  assert.equal(res.status, 400);
  res = await request(`/admin/content/products/${row.id}`, "PUT", {
    data: changed,
    version: saved.version,
    position: 999,
    action: "unpublish",
  });
  assert.equal(res.status, 200);
  saved = (await res.json()) as typeof row;
  products = (await (await request("/products")).json()) as Array<
    Record<string, unknown>
  >;
  assert.equal(products.length, 5);
  res = await request(`/admin/content/products/${row.id}`, "DELETE", {
    version: saved.version,
  });
  assert.equal(res.status, 200);
  await seedContent();
  assert.equal(
    (
      await db
        .select()
        .from(siteContentTable)
        .where(eq(siteContentTable.id, row.id))
    ).length,
    0,
  );
  const pages = (await (await request("/admin/content/pages")).json()) as Array<
    typeof row
  >;
  const page = pages.find((p) => p.id === "about")!;
  res = await request("/admin/content/pages/about", "PUT", {
    data: { ...page.data, layout: "new-design" },
    version: page.version,
    action: "publish",
  });
  assert.equal(res.status, 400);
  const key = Object.keys(pageDefaults.about)[0];
  res = await request("/admin/content/pages/about", "PUT", {
    data: { ...page.data, [key]: "Updated company copy" },
    version: page.version,
    action: "publish",
  });
  assert.equal(res.status, 200);
  assert.equal(
    (
      (await (await request("/site/pages")).json()) as Record<
        string,
        Record<string, string>
      >
    ).about[key],
    "Updated company copy",
  );
  // Existing page records have no visibility keys. Saving them must keep sections shown.
  let home = pages.find((p) => p.id === "home")!;
  res = await request("/admin/content/pages/home", "PUT", {
    data: { ...home.data, "section-stats": "sometimes" },
    version: home.version,
    action: "publish",
  });
  assert.equal(res.status, 400);
  res = await request("/admin/content/pages/home", "PUT", {
    data: { ...home.data, "section-stats": "Hidden" },
    version: home.version,
    action: "save",
  });
  assert.equal(res.status, 200);
  home = await res.json() as typeof row;
  let publicPages = await (await request("/site/pages")).json();
  assert.notEqual(publicPages.home["section-stats"], "Hidden", "Draft must not hide the live section");
  res = await request("/admin/content/pages/home", "PUT", {
    data: home.data,
    version: home.version,
    action: "publish",
  });
  assert.equal(res.status, 200);
  home = await res.json() as typeof row;
  publicPages = await (await request("/site/pages")).json();
  assert.equal(publicPages.home["section-stats"], "Hidden");
  assert.equal(publicPages.home["section-services-overview"], "Shown");
  assert.equal(publicPages.home["008"], home.data["008"], "Hiding must preserve section copy");
  res = await request("/admin/content/pages/home", "PUT", {
    data: { ...home.data, "section-stats": "Shown" },
    version: home.version,
    action: "publish",
  });
  assert.equal(res.status, 200);
  publicPages = await (await request("/site/pages")).json();
  assert.equal(publicPages.home["section-stats"], "Shown");
  const [booking] = await db
    .insert(consultationBookingsTable)
    .values({
      name: "Test Customer",
      email: "customer@example.invalid",
      company: "Test",
      topic: "Consultation",
      preferredAt: new Date(Date.now() + 86400000),
      timezone: "Africa/Kampala",
    })
    .returning();
  delete process.env.SMTP_HOST;
  delete process.env.SMTP_USER;
  delete process.env.SMTP_PASS;
  res = await request(`/admin/bookings/${booking.id}/replies`, "POST", {
    id: randomUUID(),
    subject: "Test response",
    message: "Hello",
    kind: "message",
  });
  assert.equal(res.status, 502);
  assert.equal(sent.length, 0);
  assert.equal(
    (
      await db
        .select()
        .from(consultationBookingsTable)
        .where(eq(consultationBookingsTable.id, booking.id))
    )[0].status,
    "new",
  );
  process.env.SMTP_HOST = "mock-only";
  process.env.SMTP_USER = "sender@example.invalid";
  process.env.SMTP_PASS = "test";
  const reply = {
    id: randomUUID(),
    subject: "Appointment confirmed",
    message: "Hello <script>alert(1)</script>",
    kind: "confirm",
    appointmentAt: new Date(Date.now() + 2 * 86400000).toISOString(),
  };
  res = await request(`/admin/bookings/${booking.id}/replies`, "POST", reply);
  assert.equal(res.status, 200);
  assert.equal(sent.length, 1);
  assert.match(String(sent[0].html), /&lt;script&gt;/);
  assert.equal(sent[0].to, "customer@example.invalid");
  res = await request(`/admin/bookings/${booking.id}/replies`, "POST", reply);
  assert.equal(res.status, 200);
  assert.equal(sent.length, 1);
  assert.equal(
    (
      await db
        .select()
        .from(consultationBookingsTable)
        .where(eq(consultationBookingsTable.id, booking.id))
    )[0].status,
    "scheduled",
  );
  const replies = (await (
    await request(`/admin/bookings/${booking.id}/replies`)
  ).json()) as unknown[];
  assert.equal(replies.length, 2);
  const denied = await fetch(base + "/admin/content/pages/about", {
    method: "PUT",
    headers: { Cookie: cookie, "Content-Type": "application/json" },
    body: JSON.stringify({}),
  });
  assert.equal(denied.status, 403);
  console.log(
    "PASS: repeatable seeding, non-overwriting edits, draft isolation, publish/unpublish/delete, ordering, version conflicts, section visibility draft/publish/restore, fixed page fields, safe URLs, authenticated access, CSRF, SMTP failure, reply history, escaped email content and send idempotency. No real emails sent.",
  );
} finally {
  if (server) {
    server.closeAllConnections();
    await new Promise<void>((resolve) => server!.close(() => resolve()));
  }
  await pool.end();
}
