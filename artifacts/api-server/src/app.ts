import express, { type Express } from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import cors from "cors";
import pinoHttp from "pino-http";
import router from "./routes";
import { logger } from "./lib/logger";
import { knownPage, missingPage } from "./lib/page-routing";

const app: Express = express();
app.set("trust proxy", 1);

app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req) {
        return {
          id: req.id,
          method: req.method,
          url: req.url?.split("?")[0],
        };
      },
      res(res) {
        return {
          statusCode: res.statusCode,
        };
      },
    },
  }),
);
// Admin authentication is same-origin only; do not grant CORS access.
const publicCors = cors();
app.use((req, res, next) => {
  if (/^\/api\/admin(?:\/|$)/i.test(req.path)) {
    next();
    return;
  }
  publicCors(req, res, next);
});
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
  if ((req.method === "GET" || req.method === "HEAD") && req.hostname.toLowerCase() === "www.eminence.co.ug") {
    res.redirect(301, `https://eminence.co.ug${req.originalUrl}`);
    return;
  }
  next();
});
app.get("/index.html", (req, res) => {
  const query = req.originalUrl.includes("?") ? req.originalUrl.slice(req.originalUrl.indexOf("?")) : "";
  res.redirect(301, "/" + query);
});
app.get(/^\/egra(?:\/.*)?$/, missingPage);
app.get("/sitemap.xml", (_req, res) => { res.redirect(302, "/api/sitemap.xml"); });
app.use("/api", router);

// cPanel can run the website and API as one Node application on the same
// domain. The deployment build places Vite's output beside the API bundle.
const publicDir = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "public",
);
app.use(express.static(publicDir, { index: "index.html" }));
app.use(async (req, res, next) => {
  if (
    (req.method !== "GET" && req.method !== "HEAD") ||
    req.path === "/api" ||
    req.path.startsWith("/api/") ||
    path.extname(req.path)
  ) {
    next();
    return;
  }
  if (!await knownPage(req.path)) {
    missingPage(req, res);
    return;
  }
  if (req.path === "/admin" || req.path.startsWith("/admin/"))
    res.setHeader("X-Robots-Tag", "noindex, follow");
  res.sendFile(path.join(publicDir, "index.html"), (err) => {
    if (err) next(err);
  });
});

export default app;
