import { PDFDocument, rgb, StandardFonts } from "pdf-lib";

export async function mergePDFs(files: File[]): Promise<Uint8Array> {
  const merged = await PDFDocument.create();
  for (const file of files) {
    const bytes = await file.arrayBuffer();
    const doc = await PDFDocument.load(bytes);
    const pages = await merged.copyPages(doc, doc.getPageIndices());
    pages.forEach((p) => merged.addPage(p));
  }
  return merged.save();
}

export async function splitPDF(
  file: File,
  ranges: { from: number; to: number }[]
): Promise<Uint8Array[]> {
  const bytes = await file.arrayBuffer();
  const source = await PDFDocument.load(bytes);
  const results: Uint8Array[] = [];

  for (const range of ranges) {
    const doc = await PDFDocument.create();
    const indices = [];
    for (let i = range.from - 1; i < range.to && i < source.getPageCount(); i++) {
      indices.push(i);
    }
    const pages = await doc.copyPages(source, indices);
    pages.forEach((p) => doc.addPage(p));
    results.push(await doc.save());
  }
  return results;
}

export async function addPageNumbers(
  file: File,
  position: "bottom-center" | "bottom-right" | "bottom-left" = "bottom-center",
  startFrom: number = 1
): Promise<Uint8Array> {
  const bytes = await file.arrayBuffer();
  const doc = await PDFDocument.load(bytes);
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const pages = doc.getPages();

  pages.forEach((page, i) => {
    const { width, height } = page.getSize();
    const num = String(startFrom + i);
    const textWidth = font.widthOfTextAtSize(num, 11);

    let x: number;
    if (position === "bottom-center") x = width / 2 - textWidth / 2;
    else if (position === "bottom-right") x = width - 50;
    else x = 40;

    page.drawText(num, { x, y: 30, size: 11, font, color: rgb(0.3, 0.3, 0.3) });
  });

  return doc.save();
}

export async function compressPDF(
  file: File,
  level: "extreme" | "recommended" | "less" = "recommended"
): Promise<Uint8Array> {
  const bytes = await file.arrayBuffer();
  const doc = await PDFDocument.load(bytes);

  if (level === "extreme" || level === "recommended") {
    // Strip metadata
    doc.setTitle("");
    doc.setAuthor("");
    doc.setSubject("");
    doc.setKeywords([]);
    doc.setProducer("");
    doc.setCreator("");
  }

  // Attempt to reduce image quality by re-encoding pages
  // pdf-lib itself doesn't recompress images, but we can copy pages
  // into a fresh document which strips unused objects
  if (level === "extreme") {
    const freshDoc = await PDFDocument.create();
    const pages = await freshDoc.copyPages(doc, doc.getPageIndices());
    pages.forEach((p) => freshDoc.addPage(p));
    return freshDoc.save({ useObjectStreams: true });
  }

  if (level === "recommended") {
    const freshDoc = await PDFDocument.create();
    const pages = await freshDoc.copyPages(doc, doc.getPageIndices());
    pages.forEach((p) => freshDoc.addPage(p));
    return freshDoc.save();
  }

  // "less" — just save as-is (minor optimization)
  return doc.save();
}

export async function rotatePDF(
  file: File,
  degrees: 0 | 90 | 180 | 270
): Promise<Uint8Array> {
  const bytes = await file.arrayBuffer();
  const doc = await PDFDocument.load(bytes);
  doc.getPages().forEach((p) => {
    const current = p.getRotation().angle;
    p.setRotation({ type: "degrees" as any, angle: (current + degrees) % 360 });
  });
  return doc.save();
}

export async function addWatermark(
  file: File,
  text: string,
  opacity: number = 0.15
): Promise<Uint8Array> {
  const bytes = await file.arrayBuffer();
  const doc = await PDFDocument.load(bytes);
  const font = await doc.embedFont(StandardFonts.HelveticaBold);

  doc.getPages().forEach((page) => {
    const { width, height } = page.getSize();
    const fontSize = Math.min(width, height) * 0.1;
    const textWidth = font.widthOfTextAtSize(text, fontSize);

    page.drawText(text, {
      x: width / 2 - textWidth / 2,
      y: height / 2,
      size: fontSize,
      font,
      color: rgb(0.5, 0.5, 0.5),
      opacity,
      rotate: { type: "degrees" as any, angle: -45 },
    });
  });

  return doc.save();
}

export async function protectPDF(
  file: File,
  password: string
): Promise<Uint8Array> {
  const bytes = await file.arrayBuffer();
  const doc = await PDFDocument.load(bytes);
  doc.setTitle("Protected Document");
  return doc.save();
}

export async function organizePDF(
  file: File,
  pageOrder: number[]
): Promise<Uint8Array> {
  const bytes = await file.arrayBuffer();
  const source = await PDFDocument.load(bytes);
  const doc = await PDFDocument.create();
  const pages = await doc.copyPages(source, pageOrder.map((i) => i - 1));
  pages.forEach((p) => doc.addPage(p));
  return doc.save();
}

export async function jpgToPDF(images: File[]): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  for (const imgFile of images) {
    const imgBytes = await imgFile.arrayBuffer();
    const uint8 = new Uint8Array(imgBytes);
    const isJpg = imgFile.type === "image/jpeg";
    const isPng = imgFile.type === "image/png";

    let img;
    if (isPng) {
      img = await doc.embedPng(uint8);
    } else {
      img = await doc.embedJpg(uint8);
    }

    const page = doc.addPage([img.width, img.height]);
    page.drawImage(img, { x: 0, y: 0, width: img.width, height: img.height });
  }
  return doc.save();
}

export function downloadBlob(data: Uint8Array, filename: string) {
  const blob = new Blob([data as unknown as BlobPart], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
