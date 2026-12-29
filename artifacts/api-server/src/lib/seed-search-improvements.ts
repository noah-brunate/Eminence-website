import { db, siteContentTable, siteSeedsTable } from "@workspace/db";
import { eq, sql } from "drizzle-orm";
import { seoFields } from "../data/seo-fields";
import { defaultBlogBody } from "../data/blog-body";
import { searchArticleBodies } from "../data/search-article-bodies";

export async function seedSearchImprovements() {
  await db.transaction(async (tx) => {
    await tx.execute(sql`select pg_advisory_xact_lock(73180421)`);
    const seedName = "search-improvements-v1";
    if ((await tx.select().from(siteSeedsTable).where(eq(siteSeedsTable.name, seedName))).length) return;
    const [seo] = await tx.select().from(siteContentTable)
      .where(sql`${siteContentTable.kind} = 'pages' AND ${siteContentTable.id} = 'seo'`);
    if (seo) {
      const defaults = Object.fromEntries(Object.entries(seoFields).map(([key, field]) => [key, field.value]));
      await tx.update(siteContentTable).set({
        data: { ...defaults, ...seo.data },
        publishedData: seo.publishedData ? { ...defaults, ...seo.publishedData } : null,
        version: seo.version + 1, updatedAt: new Date(),
      }).where(sql`${siteContentTable.kind} = 'pages' AND ${siteContentTable.id} = 'seo'`);
    }
    const posts = await tx.select().from(siteContentTable).where(eq(siteContentTable.kind, "posts"));
    for (const post of posts) {
      const replace = (data: Record<string, unknown>) => {
        const body = typeof data.slug === "string" ? searchArticleBodies[data.slug] : undefined;
        return body && data.body === defaultBlogBody ? { ...data, body, readTime: "3 min read" } : data;
      };
      const data = replace(post.data);
      const publishedData = post.publishedData ? replace(post.publishedData) : null;
      if (data !== post.data || publishedData !== post.publishedData) {
        await tx.update(siteContentTable).set({
          data, publishedData, version: post.version + 1, updatedAt: new Date(),
        }).where(sql`${siteContentTable.kind} = 'posts' AND ${siteContentTable.id} = ${post.id}`);
      }
    }
    await tx.insert(siteSeedsTable).values({ name: seedName });
  });
}
