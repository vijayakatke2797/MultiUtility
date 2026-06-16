import { useParams } from "react-router-dom";

const toolInfo: Record<string, { title: string; description: string }> = {
  "pdf-to-word": { title: "PDF to Word", description: "Convert PDF files into editable Word documents." },
  "pdf-to-powerpoint": { title: "PDF to PowerPoint", description: "Turn PDF files into editable presentations." },
  "pdf-to-excel": { title: "PDF to Excel", description: "Pull data from PDFs into Excel spreadsheets." },
  "word-to-pdf": { title: "Word to PDF", description: "Convert DOC/DOCX files to PDF." },
  "powerpoint-to-pdf": { title: "PowerPoint to PDF", description: "Convert PPTX presentations to PDF." },
  "excel-to-pdf": { title: "Excel to PDF", description: "Convert Excel spreadsheets to PDF." },
  "pdf-to-jpg": { title: "PDF to JPG", description: "Convert PDF pages into JPG images." },
  "edit-pdf": { title: "Edit PDF", description: "Add text, images, shapes, or annotations." },
  "sign-pdf": { title: "Sign PDF", description: "Sign documents electronically." },
  "html-to-pdf": { title: "HTML to PDF", description: "Convert webpages to PDF documents." },
  "pdf-to-pdfa": { title: "PDF to PDF/A", description: "Convert to ISO-standard archival format." },
  "repair-pdf": { title: "Repair PDF", description: "Fix damaged PDF files and recover data." },
  "scan-to-pdf": { title: "Scan to PDF", description: "Capture document scans as PDFs." },
  "ocr-pdf": { title: "OCR PDF", description: "Make scanned PDFs searchable with OCR." },
  "compare-pdf": { title: "Compare PDF", description: "Side-by-side document comparison." },
  "redact-pdf": { title: "Redact PDF", description: "Permanently remove sensitive information." },
  "crop-pdf": { title: "Crop PDF", description: "Crop margins and adjust page dimensions." },
  "ai-summarizer": { title: "AI Summarizer", description: "Generate concise summaries from documents." },
  "translate-pdf": { title: "Translate PDF", description: "Translate PDF files while keeping layout." },
};

export default function ComingSoonPage() {
  const { tool } = useParams<{ tool: string }>();
  const info = toolInfo[tool || ""] || { title: "Coming Soon", description: "" };

  return (
    <div className="p-6 md:p-10 max-w-3xl mx-auto text-center">
      <div className="mt-20">
        <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6">
          Coming Soon
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{info.title}</h1>
        <p className="text-lg text-muted-foreground max-w-md mx-auto mb-8">{info.description}</p>
        <p className="text-muted-foreground text-sm">
          We're working hard to bring this feature to you. Stay tuned!
        </p>
      </div>
    </div>
  );
}
