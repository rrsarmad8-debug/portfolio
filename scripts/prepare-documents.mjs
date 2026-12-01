#!/usr/bin/env node
/**
 * Generates preview images for the documentation library.
 *
 *   npm run docs:previews
 *
 * For every file in public/documents/files (PDF, PPTX, DOCX, XLSX, or a PNG/JPG/WebP
 * screenshot such as a Teamwork user story or bug report):
 *   0. Screenshots become a single preview page (no extra tools needed).
 *   1. Office files are converted to PDF with LibreOffice (`soffice`).
 *   2. Pages are rendered with Poppler (`pdftoppm`) and saved as WebP in
 *      public/documents/previews/<file-name>/page-N.webp
 *   3. content/documents.generated.json is rewritten with the page list and
 *      page count for each file, keyed by its public path.
 *
 * Requirements (local machine only; Vercel never runs this):
 *   - Poppler:     macOS `brew install poppler`, Ubuntu `apt install poppler-utils`
 *   - LibreOffice: only for PPTX/DOCX/XLSX (macOS `brew install --cask libreoffice`)
 *
 * Options: DOC_PREVIEW_PAGES=12 (max pages rendered per document), DOC_PREVIEW_DPI=110
 */

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, extname, join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const filesDir = join(root, "public/documents/files");
const previewsDir = join(root, "public/documents/previews");
const manifestPath = join(root, "content/documents.generated.json");
const maxPages = Number(process.env.DOC_PREVIEW_PAGES ?? 12);
const dpi = Number(process.env.DOC_PREVIEW_DPI ?? 110);
const imageTypes = new Set([".png", ".jpg", ".jpeg", ".webp"]);
const supported = new Set([".pdf", ".pptx", ".ppt", ".docx", ".doc", ".xlsx", ".xls", ...imageTypes]);
const isImage = (f) => imageTypes.has(extname(f).toLowerCase());

const run = (cmd, args) => execFileSync(cmd, args, { stdio: ["ignore", "pipe", "pipe"] }).toString();

function requireTool(cmd, hint) {
  try {
    execFileSync(cmd, ["--version"], { stdio: "ignore" });
  } catch (error) {
    if (error.code === "ENOENT") {
      console.error(`✗ "${cmd}" not found. ${hint}`);
      process.exit(1);
    }
  }
}

let sharp = null;
try {
  sharp = (await import("sharp")).default;
} catch {
  console.warn("! sharp not available: previews will be saved as PNG instead of WebP.");
}

if (!existsSync(filesDir)) {
  mkdirSync(filesDir, { recursive: true });
}
const files = readdirSync(filesDir).filter((f) => supported.has(extname(f).toLowerCase()));
if (files.length === 0) {
  writeFileSync(manifestPath, "{}\n");
  console.log("No documents in public/documents/files. Wrote an empty manifest.");
  process.exit(0);
}

if (files.some((f) => !isImage(f))) requireTool("pdftoppm", "Install Poppler (see the header of this script).");
const needsOffice = files.some((f) => !isImage(f) && extname(f).toLowerCase() !== ".pdf");
if (needsOffice) requireTool("soffice", "Install LibreOffice to preview PPTX/DOCX/XLSX files.");

const manifest = {};
const work = mkdtempSync(join(tmpdir(), "doc-previews-"));

for (const file of files) {
  const source = join(filesDir, file);
  const slug = basename(file, extname(file)).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  let pdf = source;

  if (isImage(file)) {
    if (!sharp) {
      console.error(`✗ ${file}: screenshots need the "sharp" package (installed with Next.js). Run npm install.`);
      process.exit(1);
    }
    const outDir = join(previewsDir, slug);
    rmSync(outDir, { recursive: true, force: true });
    mkdirSync(outDir, { recursive: true });
    const output = join(outDir, "page-1.webp");
    const { width, height } = await sharp(source)
      .resize({ width: 1800, withoutEnlargement: true })
      .webp({ quality: 88 })
      .toFile(output);
    manifest[`/documents/files/${file}`] = {
      pages: [{ src: `/documents/previews/${slug}/page-1.webp`, width, height }],
      pageCount: 1,
    };
    console.log(`✓ ${file}: screenshot prepared`);
    continue;
  }

  if (extname(file).toLowerCase() !== ".pdf") {
    run("soffice", ["--headless", "--convert-to", "pdf", "--outdir", work, source]);
    pdf = join(work, `${basename(file, extname(file))}.pdf`);
  }

  const info = run("pdfinfo", [pdf]);
  const pageCount = Number(/Pages:\s+(\d+)/.exec(info)?.[1] ?? 0);
  const last = Math.min(pageCount, maxPages);

  const outDir = join(previewsDir, slug);
  rmSync(outDir, { recursive: true, force: true });
  mkdirSync(outDir, { recursive: true });

  const prefix = join(work, slug);
  run("pdftoppm", ["-png", "-r", String(dpi), "-f", "1", "-l", String(last), pdf, prefix]);

  const rendered = readdirSync(work)
    .filter((f) => f.startsWith(`${slug}-`) && f.endsWith(".png"))
    .sort((a, b) => Number(/-(\d+)\.png$/.exec(a)[1]) - Number(/-(\d+)\.png$/.exec(b)[1]));

  const pages = [];
  for (const [i, png] of rendered.entries()) {
    const input = join(work, png);
    const name = `page-${i + 1}.${sharp ? "webp" : "png"}`;
    const output = join(outDir, name);
    let width;
    let height;
    if (sharp) {
      const result = await sharp(input).webp({ quality: 86 }).toFile(output);
      ({ width, height } = result);
    } else {
      execFileSync("cp", [input, output]);
      const dims = /(\d+) x (\d+)/.exec(run("file", [output]));
      width = Number(dims?.[1] ?? 1240);
      height = Number(dims?.[2] ?? 1754);
    }
    pages.push({ src: `/documents/previews/${slug}/${name}`, width, height });
  }

  manifest[`/documents/files/${file}`] = { pages, pageCount };
  console.log(`✓ ${file}: ${pages.length} of ${pageCount} page(s) rendered`);
}

rmSync(work, { recursive: true, force: true });
writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`Wrote ${manifestPath.replace(`${root}/`, "")}`);
