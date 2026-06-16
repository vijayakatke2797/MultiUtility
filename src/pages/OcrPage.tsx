import { useState, useCallback } from "react";
import { SEO } from "@/components/SEO";
import { DropZone } from "@/components/DropZone";
import { PdfPreview } from "@/components/PdfPreview";
import { Button } from "@/components/ui/button";
import { Loader2, Copy, ScanLine } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import * as pdfjsLib from "pdfjs-dist";
import Tesseract from "tesseract.js";

pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js`;

export default function OcrPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState("");
  const [progressCurrent, setProgressCurrent] = useState(0);
  const [progressTotal, setProgressTotal] = useState(0);
  const [text, setText] = useState("");

  const handleFiles = useCallback((f: File[]) => {
    setFiles(f.slice(0, 1));
    setText("");
  }, []);

  const handleProcess = async () => {
    if (!files.length) return;
    setLoading(true);
    setText("");
    try {
      const file = files[0];
      const isPdf = file.name.toLowerCase().endsWith(".pdf");

      if (isPdf) {
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(arrayBuffer) }).promise;
        let allText = "";
        setProgressTotal(pdf.numPages);

        for (let i = 1; i <= pdf.numPages; i++) {
          setProgressCurrent(i);
          setProgress(`Processing page ${i} of ${pdf.numPages}...`);
          const page = await pdf.getPage(i);
          const viewport = page.getViewport({ scale: 2 });
          const canvas = document.createElement("canvas");
          canvas.width = viewport.width;
          canvas.height = viewport.height;
          const ctx = canvas.getContext("2d")!;
          await page.render({ canvasContext: ctx, viewport }).promise;

          const { data } = await Tesseract.recognize(canvas, "eng");
          allText += `--- Page ${i} ---\n${data.text}\n\n`;
        }
        setText(allText);
      } else {
        setProgress("Recognizing text...");
        const { data } = await Tesseract.recognize(file, "eng");
        setText(data.text);
      }

      toast.success("OCR complete!");
    } catch {
      toast.error("OCR failed");
    } finally {
      setLoading(false);
      setProgress("");
    }
  };

  const copyText = () => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard");
  };

  const isPdf = files[0]?.name.toLowerCase().endsWith(".pdf");

  return (
    <div className="p-6 md:p-10 max-w-4xl mx-auto">
      <SEO title="PDF OCR Scanner — Extract Text from Scanned PDFs" description="Extract text from scanned PDFs and images using OCR with MultiUtility4U. Free text recognition, runs in your browser." canonical="/ocr" />
      <h1 className="text-3xl font-bold text-foreground mb-2">PDF OCR Scanner — Extract Text from Scanned PDFs &amp; Images</h1>
      <p className="text-muted-foreground mb-6">Extract and recognize text from scanned PDFs and images using OCR with MultiUtility4U. Free, browser-based text extraction.</p>

      {!text ? (
        <>
          <DropZone onFiles={handleFiles} multiple={false} accept=".pdf,image/jpeg,image/png,image/webp" label="Drop a PDF or image file" />
          {files.length > 0 && (
            <div className="mt-6 space-y-4">
              {isPdf && <PdfPreview file={files[0]} />}
              {!isPdf && (
                <div className="border rounded-lg overflow-hidden bg-muted/30 max-w-xs">
                  <img src={URL.createObjectURL(files[0])} alt="Preview" className="w-full" />
                </div>
              )}
              <Button size="lg" onClick={handleProcess} disabled={loading}>
                {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> {progress}</> : <><ScanLine className="mr-2 h-4 w-4" /> Extract Text (OCR)</>}
              </Button>
              {loading && progressTotal > 0 && (
                <div className="space-y-1">
                  <Progress value={(progressCurrent / progressTotal) * 100} className="h-2" />
                  <p className="text-xs text-muted-foreground text-center">Page {progressCurrent} of {progressTotal}</p>
                </div>
              )}
            </div>
          )}
        </>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Extracted text</p>
            <Button size="sm" variant="outline" onClick={copyText}><Copy className="mr-2 h-4 w-4" /> Copy All</Button>
          </div>
          <pre className="whitespace-pre-wrap text-sm text-foreground bg-muted/30 border rounded-lg p-4 max-h-[60vh] overflow-auto font-mono">
            {text}
          </pre>
          <Button variant="outline" onClick={() => { setText(""); setFiles([]); }}>Scan Another</Button>
        </div>
      )}
    </div>
  );
}
