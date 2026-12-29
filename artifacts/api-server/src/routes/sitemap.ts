import { Router } from "express";
import { publicRecords } from "./site-content";
import { publicPagePaths } from "../data/seo-fields";

export const sitemapRouter = Router();
const origin = "https://eminence.co.ug";
const xmlEscape = (value: string) => value.replace(/[&<>"']/g, character =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[character]!);

sitemapRouter.get("/sitemap.xml", async (_req, res) => {
  const [products, posts] = await Promise.all([publicRecords("products"), publicRecords("posts")]);
  const paths = new Set(publicPagePaths);
  for (const [prefix, records] of [["products", products], ["blog", posts]] as const) {
    for (const item of records) {
      if (typeof item.slug === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.slug))
        paths.add(`/${prefix}/${item.slug}`);
    }
  }
  res.setHeader("Cache-Control", "no-cache");
  res.type("application/xml").send('<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    [...paths].map(path => `  <url><loc>${xmlEscape(origin + path)}</loc></url>`).join("\n") +
    '\n</urlset>\n');
});
