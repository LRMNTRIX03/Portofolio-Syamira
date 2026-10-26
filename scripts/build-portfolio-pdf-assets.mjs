import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { PDFDocument } from "pdf-lib";

const root = "F:/laragon/www/Portofolio-Syamira";
const srcPdf = path.join(root, "public/assets/pdf/cv/Syamira Layna_Fashion Portofolio.pdf");
const outDir = path.join(root, "public/assets/pdf/projects");
const coverDir = path.join(outDir, "covers");
fs.mkdirSync(coverDir, { recursive: true });

const projects = [
  { slug: "inai", title: "Inai", pages: [18, 7, 8], cover: 18 },
  { slug: "eywas-grace", title: "Eywa's Grace", pages: [6], cover: 6 },
  { slug: "kawung", title: "Kawung", pages: [5], cover: 5 },
  { slug: "jejak", title: "Jejak", pages: [9], cover: 9 },
  { slug: "reverie", title: "Reverie", pages: [10], cover: 10 },
  { slug: "mores", title: "Mores", pages: [15, 16], cover: 15 },
  { slug: "symphonic-wood", title: "Symphonic Wood", pages: [20, 13, 14], cover: 20 },
  { slug: "eleganza", title: "Eleganza", pages: [19, 11, 12], cover: 19 },
  { slug: "daily-wear-styling", title: "Daily Wear Styling", pages: [21, 22], cover: 21 },
  { slug: "achievements", title: "Achievements", pages: [4], cover: 4 },
];

const pdfjsPath = path.join(root, "node_modules/pdfjs-dist/legacy/build/pdf.mjs");
const { getDocument, GlobalWorkerOptions } = await import(pathToFileURL(pdfjsPath).href);
GlobalWorkerOptions.workerSrc = pathToFileURL(
  path.join(root, "node_modules/pdfjs-dist/legacy/build/pdf.worker.mjs")
).href;
const { createCanvas } = await import(
  pathToFileURL(path.join(root, "node_modules/@napi-rs/canvas/index.js")).href
);
const sharp = (await import(pathToFileURL(path.join(root, "node_modules/sharp/lib/index.js")).href)).default;

console.log("Reading source PDF...");
const srcBytes = fs.readFileSync(srcPdf);
const renderDoc = await getDocument({ data: new Uint8Array(srcBytes), useSystemFonts: true }).promise;
console.log(`Source pages: ${renderDoc.numPages}`);

async function renderPage(pageNumber, targetWidth = 1800) {
  const page = await renderDoc.getPage(pageNumber);
  const base = page.getViewport({ scale: 1 });
  const viewport = page.getViewport({ scale: targetWidth / base.width });
  const canvas = createCanvas(Math.ceil(viewport.width), Math.ceil(viewport.height));
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  await page.render({ canvasContext: ctx, viewport }).promise;
  return {
    png: canvas.toBuffer("image/png"),
    width: canvas.width,
    height: canvas.height,
  };
}

for (const project of projects) {
  // Build a lightweight, web-ready PDF for just this project's pages.
  // Pages are rasterised at 1800px and embedded, so a recruiter never waits
  // for the 62 MB master deck to download inside the case-study viewer.
  const out = await PDFDocument.create();
  out.setTitle(`Syamira Layna — ${project.title}`);
  out.setAuthor("Syamira Layna");
  out.setSubject("Fashion Design Portfolio");
  out.setCreator("Syamira Layna Portfolio");

  for (const pageNumber of project.pages) {
    const rendered = await renderPage(pageNumber);
    const jpg = await sharp(rendered.png)
      .jpeg({ quality: 82, mozjpeg: true, chromaSubsampling: "4:4:4" })
      .toBuffer();
    const image = await out.embedJpg(jpg);
    const pageWidth = 960;
    const pageHeight = (rendered.height / rendered.width) * pageWidth;
    const page = out.addPage([pageWidth, pageHeight]);
    page.drawImage(image, { x: 0, y: 0, width: pageWidth, height: pageHeight });
  }

  const bytes = await out.save();
  const target = path.join(outDir, `${project.slug}.pdf`);
  fs.writeFileSync(target, bytes);
  console.log(`slice ${project.slug}.pdf (${(bytes.length / 1024 / 1024).toFixed(2)} MB)`);

  const renderedCover = await renderPage(project.cover);
  const webp = await sharp(renderedCover.png).webp({ quality: 84, effort: 5 }).toBuffer();
  fs.writeFileSync(path.join(coverDir, `${project.slug}.webp`), webp);
  console.log(`cover ${project.slug}.webp (${(webp.length / 1024).toFixed(0)} KB)`);
}

await renderDoc.destroy();
console.log("done");
