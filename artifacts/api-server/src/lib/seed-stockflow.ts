import { db, siteContentTable, siteSeedsTable } from "@workspace/db";
import { eq, sql } from "drizzle-orm";
import { stockFlowProduct } from "../data/stockflow-product";

export async function seedStockFlow() {
  await db.transaction(async (tx) => {
    await tx.execute(sql`select pg_advisory_xact_lock(73180421)`);
    const seedName = "stockflow-product-v1";
    if ((await tx.select().from(siteSeedsTable).where(eq(siteSeedsTable.name, seedName))).length) return;

    const products = await tx.select().from(siteContentTable)
      .where(eq(siteContentTable.kind, "products"));
    const existing = products.find(product => product.id === stockFlowProduct.id ||
      product.data.slug === stockFlowProduct.slug || product.publishedData?.slug === stockFlowProduct.slug);

    // Preserve a StockFlow entry already created in the CMS, including private drafts.
    if (!existing) {
      const position = products.reduce((highest, product) =>
        Math.max(highest, product.position, product.publishedPosition), -1) + 1;
      await tx.insert(siteContentTable).values({
        kind: "products",
        id: stockFlowProduct.id,
        data: stockFlowProduct,
        publishedData: stockFlowProduct,
        published: true,
        position,
        publishedPosition: position,
      }).onConflictDoNothing();
    }
    // This marker prevents future restarts from restoring deleted or unpublished content.
    await tx.insert(siteSeedsTable).values({ name: seedName });
  });
  await correctStockFlowUrl();
}

async function correctStockFlowUrl() {
  await db.transaction(async (tx) => {
    await tx.execute(sql`select pg_advisory_xact_lock(73180421)`);
    const seedName = "stockflow-url-v2";
    if ((await tx.select().from(siteSeedsTable).where(eq(siteSeedsTable.name, seedName))).length) return;
    const [product] = await tx.select().from(siteContentTable)
      .where(sql`${siteContentTable.kind} = 'products' AND ${siteContentTable.id} = 'stockflow'`);
    if (product) {
      const correct = (data: Record<string, unknown>) =>
        data.url === "https://eminence.co.ug/" ? { ...data, url: stockFlowProduct.url } : data;
      const data = correct(product.data);
      const publishedData = product.publishedData ? correct(product.publishedData) : null;
      if (data !== product.data || publishedData !== product.publishedData) {
        await tx.update(siteContentTable).set({
          data, publishedData, version: product.version + 1, updatedAt: new Date(),
        }).where(sql`${siteContentTable.kind} = 'products' AND ${siteContentTable.id} = 'stockflow'`);
      }
    }
    await tx.insert(siteSeedsTable).values({ name: seedName });
  });
}
