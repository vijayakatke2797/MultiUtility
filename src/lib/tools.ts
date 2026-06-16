import {
  Combine, Scissors, Hash, Minimize2, RotateCw, Droplets, Lock, Unlock,
  Image as ImageIcon, ArrowUpDown, ScanLine, QrCode,
} from "lucide-react";

export interface ToolEntry {
  title: string;
  path: string;
  description: string;
  keywords: string[];
  icon: any;
  color: string;
}

export const TOOLS: ToolEntry[] = [
  { title: "Merge PDF", path: "/merge", description: "Combine multiple PDFs into one document.", keywords: ["merge", "combine", "join", "pdf"], icon: Combine, color: "text-tool-merge" },
  { title: "Split PDF", path: "/split", description: "Separate PDF pages into individual files.", keywords: ["split", "separate", "extract", "pdf"], icon: Scissors, color: "text-tool-split" },
  { title: "Compress PDF", path: "/compress", description: "Reduce PDF file size while keeping quality.", keywords: ["compress", "reduce", "shrink", "smaller", "size", "pdf"], icon: Minimize2, color: "text-tool-compress" },
  { title: "Rotate PDF", path: "/rotate", description: "Rotate PDF pages in any direction.", keywords: ["rotate", "turn", "orient", "pdf"], icon: RotateCw, color: "text-tool-rotate" },
  { title: "Page Numbers", path: "/page-numbers", description: "Add page numbers to your PDF automatically.", keywords: ["page", "numbers", "numbering", "pdf"], icon: Hash, color: "text-tool-numbers" },
  { title: "Watermark PDF", path: "/watermark", description: "Add text watermarks to your PDF.", keywords: ["watermark", "stamp", "text", "pdf"], icon: Droplets, color: "text-tool-watermark" },
  { title: "Protect PDF", path: "/protect", description: "Encrypt PDFs with a password.", keywords: ["protect", "encrypt", "password", "secure", "pdf"], icon: Lock, color: "text-tool-protect" },
  { title: "Unlock PDF", path: "/unlock", description: "Remove PDF password protection.", keywords: ["unlock", "remove", "password", "decrypt", "pdf"], icon: Unlock, color: "text-tool-unlock" },
  { title: "JPG to PDF", path: "/jpg-to-pdf", description: "Convert JPG/PNG images into a PDF.", keywords: ["jpg", "png", "image", "to", "pdf", "convert"], icon: ImageIcon, color: "text-tool-compress" },
  { title: "Organize PDF", path: "/organize", description: "Reorder, rotate, or delete PDF pages.", keywords: ["organize", "reorder", "sort", "arrange", "pdf"], icon: ArrowUpDown, color: "text-tool-split" },
  { title: "PDF to Image", path: "/pdf-to-image", description: "Convert PDF pages to JPG or PNG images.", keywords: ["pdf", "to", "image", "jpg", "png", "convert"], icon: ImageIcon, color: "text-tool-rotate" },
  { title: "Image Compressor", path: "/image-compressor", description: "Reduce JPG/PNG image file sizes.", keywords: ["image", "compress", "compressor", "jpg", "png", "reduce"], icon: Minimize2, color: "text-tool-compress" },
  { title: "QR Code Generator", path: "/qr-code", description: "Generate QR codes for URLs and text.", keywords: ["qr", "code", "generator", "url", "barcode"], icon: QrCode, color: "text-tool-numbers" },
  { title: "OCR Scanner", path: "/ocr", description: "Extract text from scanned PDFs and images.", keywords: ["ocr", "scan", "text", "extract", "recognize"], icon: ScanLine, color: "text-tool-merge" },
];

export function searchTools(query: string): ToolEntry[] {
  const q = query.trim().toLowerCase();
  if (!q) return TOOLS;
  return TOOLS.filter((t) => {
    const hay = (t.title + " " + t.description + " " + t.keywords.join(" ")).toLowerCase();
    return q.split(/\s+/).every((part) => hay.includes(part));
  });
}