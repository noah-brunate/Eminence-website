import { randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import express, { Router } from "express";
import { requireAdmin } from "../lib/admin-auth";

export const productImagesRouter = Router();
const imageDir = fileURLToPath(
  new URL("../../../uploads/product-screenshots/", import.meta.url),
);
const imageTypes = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
} as const;

function validImage(bytes: Buffer, type: keyof typeof imageTypes) {
  if (type === "image/png")
    return bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  if (type === "image/jpeg")
    return bytes.length >= 3 && bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255;
  return bytes.length >= 12 && bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP";
}

productImagesRouter.post(
  "/admin/product-images",
  requireAdmin,
  express.raw({ type: ["image/png", "image/jpeg", "image/webp"], limit: "8mb" }),
  async (req, res) => {
    const type = req.get("Content-Type")?.split(";")[0] as keyof typeof imageTypes;
    if (!imageTypes[type] || !Buffer.isBuffer(req.body) || !validImage(req.body, type)) {
      res.status(415).json({ error: "Choose a PNG, JPEG, or WebP image." });
      return;
    }
    const filename = `${randomUUID()}.${imageTypes[type]}`;
    await mkdir(imageDir, { recursive: true });
    await writeFile(`${imageDir}/${filename}`, req.body, { flag: "wx", mode: 0o644 });
    res.status(201).json({ url: `/api/product-images/${filename}` });
  },
);

productImagesRouter.get("/product-images/:filename", async (req, res) => {
  const filename = String(req.params.filename);
  const match = /^[a-f0-9-]{36}\.(png|jpg|webp)$/.exec(filename);
  if (!match) {
    res.status(404).end();
    return;
  }
  try {
    const bytes = await readFile(`${imageDir}/${filename}`);
    res.setHeader("Content-Type", `image/${match[1] === "jpg" ? "jpeg" : match[1]}`);
    res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.send(bytes);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      res.status(404).end();
      return;
    }
    throw error;
  }
});
