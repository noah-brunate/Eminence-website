import { liveProductFields } from "../data/live-product-fields";
import { db, siteContentTable, siteSeedsTable } from "@workspace/db";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { sql, eq } from "drizzle-orm";
import { fileURLToPath } from "node:url";
import {
  PRODUCTS,
  BLOG_POSTS,
  TESTIMONIALS,
  STATS,
  OPEN_ROLES,
} from "../data/catalog-defaults";
import { defaultBlogBody } from "../data/blog-body";
import { pageDefaults } from "../data/page-defaults";
import { seedStockFlow } from "./seed-stockflow";
import { seedSearchImprovements } from "./seed-search-improvements";

export async function seedContent() {
  await db.transaction(async (tx) => {
    await tx.execute(sql`select pg_advisory_xact_lock(73180421)`);
    const seedName = "existing-website-v1";
    if (
      (
        await tx
          .select()
          .from(siteSeedsTable)
          .where(eq(siteSeedsTable.name, seedName))
      ).length
    )
      return;
    const collections = {
      products: PRODUCTS,
      posts: BLOG_POSTS,
      testimonials: TESTIMONIALS,
      roles: OPEN_ROLES,
    };
    for (const [kind, records] of Object.entries(collections)) {
      for (const [position, record] of records.entries()) {
        const data = {
          ...record,
          ...(kind === "posts" ? { body: defaultBlogBody } : {}),
        } as Record<string, unknown>;
        await tx
          .insert(siteContentTable)
          .values({
            kind,
            id: record.id,
            data,
            publishedData: data,
            published: true,
            position,
            publishedPosition: position,
          })
          .onConflictDoNothing();
      }
    }
    await tx
      .insert(siteContentTable)
      .values({
        kind: "stats",
        id: "company",
        data: STATS,
        publishedData: STATS,
        published: true,
      })
      .onConflictDoNothing();
    for (const [id, fields] of Object.entries(pageDefaults)) {
      const data = Object.fromEntries(
        Object.entries(fields).map(([key, field]) => [key, field.value]),
      );
      await tx
        .insert(siteContentTable)
        .values({
          kind: "pages",
          id,
          data,
          publishedData: data,
          published: true,
        })
        .onConflictDoNothing();
    }
    await tx.insert(siteSeedsTable).values({ name: seedName });
  });
  await seedSoftwareCapabilities();
  await upgradeHomeContent();
  await seedLiveProductCopy();
  await updateQuickContact();
  await seedWhatsAppNumber();
  await seedStockFlow();
  await seedSearchImprovements();
}

async function seedSoftwareCapabilities() {
  await db.transaction(async (tx) => {
    await tx.execute(sql`select pg_advisory_xact_lock(73180421)`);
    const seedName = "software-capabilities-v1";
    const existingSeed = await tx.select().from(siteSeedsTable)
      .where(eq(siteSeedsTable.name, seedName));
    if (existingSeed.length) return;
    const [page] = await tx.select().from(siteContentTable)
      .where(sql`${siteContentTable.kind} = 'pages' AND ${siteContentTable.id} = 'services-software-solutions'`);
    const defaults = pageDefaults["services-software-solutions"];
    const published = page?.publishedData as Record<string, string> | null;
    const draft = page?.data as Record<string, string> | undefined;
    const icons = ["Code", "Smartphone", "Layout", "Cpu", "GitMerge", "FastForward"];
    for (const [position, icon] of icons.entries()) {
      const titleKey = String(position * 2 + 1).padStart(3, "0") as keyof typeof defaults;
      const descriptionKey = String(position * 2 + 2).padStart(3, "0") as keyof typeof defaults;
      const id = `software-capability-${position + 1}`;
      const publishedData = {
        id, icon,
        title: published?.[titleKey] ?? defaults[titleKey].value,
        description: published?.[descriptionKey] ?? defaults[descriptionKey].value,
      };
      const data = {
        ...publishedData,
        title: draft?.[titleKey] ?? publishedData.title,
        description: draft?.[descriptionKey] ?? publishedData.description,
      };
      await tx.insert(siteContentTable).values({
        kind: "capabilities", id, data, publishedData,
        published: true, position, publishedPosition: position,
      }).onConflictDoNothing();
    }
    await tx.insert(siteSeedsTable).values({ name: seedName });
  });
}


async function upgradeHomeContent() {
  await db.transaction(async (tx) => {
    await tx.execute(sql`select pg_advisory_xact_lock(73180421)`);
    const seedName = "home-enquiries-v1";
    if ((await tx.select().from(siteSeedsTable).where(eq(siteSeedsTable.name, seedName))).length) return;
    const [page] = await tx.select().from(siteContentTable)
      .where(sql`${siteContentTable.kind} = 'pages' AND ${siteContentTable.id} = 'home'`);
    if (!page) return;
    const replacements: Record<string, string> = {
    "Pioneering Enterprise Solutions": "Technology that works for your business",
    "Engineering the Future, ": "Build better systems. ",
    "One Solution at a Time.": "Move your business forward.",
    "Precision-engineered software, cloud infrastructure, and deep technical consultancy for companies scaling to the next level.": "Custom software, dependable cloud hosting, and practical technology advice to simplify your operations and support your growth.",
    "Get Started": "Discuss Your Project",
    "Bespoke enterprise applications, scalable architectures, and modern web platforms built for performance.": "Replace manual work with custom applications, websites, and connected systems built around your team.",
    "High-availability infrastructure, seamless migrations, and managed DevOps for mission-critical workloads.": "Keep your applications running with cloud hosting, migration planning, and infrastructure management.",
    "Strategic tech leadership, architecture audits, and digital transformation roadmaps for scale-ups.": "Make informed technology decisions with architecture reviews, technical guidance, and a practical delivery roadmap."
};
    const upgrade = (existing: Record<string, unknown>) => {
      const data = { ...existing };
      for (const [key, field] of Object.entries(pageDefaults.home)) {
        if (!(key in data) || (typeof data[key] === "string" && replacements[data[key] as string] === field.value)) data[key] = field.value;
      }
      return data;
    };
    await tx.update(siteContentTable).set({
      data: upgrade(page.data),
      publishedData: page.publishedData ? upgrade(page.publishedData) : null,
      version: page.version + 1,
      updatedAt: new Date(),
    }).where(sql`${siteContentTable.kind} = 'pages' AND ${siteContentTable.id} = 'home'`);
    await tx.insert(siteSeedsTable).values({ name: seedName });
  });
}


async function seedLiveProductCopy() {
  await db.transaction(async (tx) => {
    await tx.execute(sql`select pg_advisory_xact_lock(73180421)`);
    const seedName = "home-live-products-v1";
    if ((await tx.select().from(siteSeedsTable).where(eq(siteSeedsTable.name, seedName))).length) return;
    const [page] = await tx.select().from(siteContentTable)
      .where(sql`${siteContentTable.kind} = 'pages' AND ${siteContentTable.id} = 'home'`);
    if (!page) return;
    const defaults = Object.fromEntries(Object.entries(liveProductFields).map(([key, field]) => [key, field.value]));
    await tx.update(siteContentTable).set({
      data: { ...defaults, ...page.data },
      publishedData: page.publishedData ? { ...defaults, ...page.publishedData } : null,
      version: page.version + 1,
      updatedAt: new Date(),
    }).where(sql`${siteContentTable.kind} = 'pages' AND ${siteContentTable.id} = 'home'`);
    await tx.insert(siteSeedsTable).values({ name: seedName });
  });
}

async function updateQuickContact() {
  await db.transaction(async (tx) => {
    await tx.execute(sql`select pg_advisory_xact_lock(73180421)`);
    const seedName = "home-quick-contact-message-v1";
    if ((await tx.select().from(siteSeedsTable).where(eq(siteSeedsTable.name, seedName))).length) return;
    const [page] = await tx.select().from(siteContentTable)
      .where(sql`${siteContentTable.kind} = 'pages' AND ${siteContentTable.id} = 'home'`);
    if (!page) return;
    const updates = {
      "quick-contact-label": "Send Message",
      "quick-contact-url": "/contact#send-message",
      "quick-contact-note": "Have a project in mind? Send us a message.",
    };
    await tx.update(siteContentTable).set({
      data: { ...page.data, ...updates },
      publishedData: page.publishedData ? { ...page.publishedData, ...updates } : null,
      version: page.version + 1,
      updatedAt: new Date(),
    }).where(sql`${siteContentTable.kind} = 'pages' AND ${siteContentTable.id} = 'home'`);
    await tx.insert(siteSeedsTable).values({ name: seedName });
  });
}

async function seedWhatsAppNumber() {
  await db.transaction(async (tx) => {
    await tx.execute(sql`select pg_advisory_xact_lock(73180421)`);
    const seedName = "whatsapp-number-v1";
    if ((await tx.select().from(siteSeedsTable).where(eq(siteSeedsTable.name, seedName))).length) return;
    const [page] = await tx.select().from(siteContentTable)
      .where(sql`${siteContentTable.kind} = 'pages' AND ${siteContentTable.id} = 'chat-widget'`);
    if (!page) return;
    const defaults = { "whatsapp-number": pageDefaults["chat-widget"]["whatsapp-number"].value };
    await tx.update(siteContentTable).set({
      data: { ...defaults, ...page.data },
      publishedData: page.publishedData ? { ...defaults, ...page.publishedData } : null,
      version: page.version + 1,
      updatedAt: new Date(),
    }).where(sql`${siteContentTable.kind} = 'pages' AND ${siteContentTable.id} = 'chat-widget'`);
    await tx.insert(siteSeedsTable).values({ name: seedName });
  });
}

export async function initializeContent() {
  // Build copies committed migrations alongside the server bundle for deployment.
  await migrate(db, {
    migrationsFolder: fileURLToPath(new URL("./migrations", import.meta.url)),
  });
  await seedContent();
}
