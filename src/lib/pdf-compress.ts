import { PDFDocument } from "pdf-lib";
import * as pdfjsLib from "pdfjs-dist";

// Set worker source
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js`;

const QUALITY_MAP = {
  extreme: 0.08,
  recommended: 0.35,
  less: 0.92,
};

const SCALE_MAP = {
  extreme: 0.45,
  recommended: 0.7,
  less: 1.0,
};

export async function compressPDFReal(
  file: File,
  level: "extreme" | "recommended" | "less" = "recommended",
  onProgress?: (current: number, total: number) => void
): Promise<Uint8Array> {
  const arrayBuffer = await file.arrayBuffer();
  const pdfDoc = await pdfjsLib.getDocument({ data: new Uint8Array(arrayBuffer) }).promise;
  const numPages = pdfDoc.numPages;

  const newDoc = await PDFDocument.create();
  const quality = QUALITY_MAP[level];
  const scale = SCALE_MAP[level];

  for (let i = 1; i <= numPages; i++) {
    onProgress?.(i, numPages);
    const page = await pdfDoc.getPage(i);
    const viewport = page.getViewport({ scale });

    const canvas = document.createElement("canvas");
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    const ctx = canvas.getContext("2d")!;

    await page.render({ canvasContext: ctx, viewport }).promise;

    // Convert canvas to JPEG blob
    const blob = await new Promise<Blob>((resolve) =>
      canvas.toBlob((b) => resolve(b!), "image/jpeg", quality)
    );
    const imgBytes = new Uint8Array(await blob.arrayBuffer());
    const img = await newDoc.embedJpg(imgBytes);

    // Use original page dimensions (in PDF points)
    const origViewport = page.getViewport({ scale: 1 });
    const pdfPage = newDoc.addPage([origViewport.width, origViewport.height]);
    pdfPage.drawImage(img, {
      x: 0,
      y: 0,
      width: origViewport.width,
      height: origViewport.height,
    });
  }

  return newDoc.save();
}

export async function renderPagePreview(
  file: File,
  pageNum: number = 1,
  maxWidth: number = 200
): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const pdfDoc = await pdfjsLib.getDocument({ data: new Uint8Array(arrayBuffer) }).promise;
  const page = await pdfDoc.getPage(pageNum);
  const viewport = page.getViewport({ scale: 1 });
  const scale = maxWidth / viewport.width;
  const scaledViewport = page.getViewport({ scale });

  const canvas = document.createElement("canvas");
  canvas.width = scaledViewport.width;
  canvas.height = scaledViewport.height;
  const ctx = canvas.getContext("2d")!;

  await page.render({ canvasContext: ctx, viewport: scaledViewport }).promise;
  return canvas.toDataURL("image/jpeg", 0.7);
}

export async function getPDFPageCount(file: File): Promise<number> {
  const arrayBuffer = await file.arrayBuffer();
  const pdfDoc = await pdfjsLib.getDocument({ data: new Uint8Array(arrayBuffer) }).promise;
  return pdfDoc.numPages;
}
