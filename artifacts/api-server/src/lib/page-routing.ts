import type { Request, Response } from "express";
import { publicPagePaths } from "../data/seo-fields";
import { publicRecords } from "../routes/site-content";

const pagePaths = new Set([...publicPagePaths, "/admin", "/admin/bookings"]);

export async function knownPage(pathname: string) {
  const normalized = pathname.replace(/\/+$/, "") || "/";
  if (pagePaths.has(normalized)) return true;
  const match = /^\/(products|blog)\/([a-z0-9-]+)$/.exec(normalized);
  if (!match) return false;
  const records = await publicRecords(match[1] === "blog" ? "posts" : "products");
  return records.some(record => record.slug === match[2]);
}

export function missingPage(_req: Request, res: Response) {
  res.status(404).setHeader("X-Robots-Tag", "noindex, follow");
  res.type("html").send(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, follow"><title>Page not found | EMINENCE</title></head><body style="font-family:Arial,sans-serif;max-width:650px;margin:12vh auto;padding:24px;color:#1F3864"><h1>Page not found</h1><p>The address you requested is not available.</p><p><a href="/">Return to EMINENCE</a> or <a href="/contact">contact our team</a>.</p></body></html>`);
}
