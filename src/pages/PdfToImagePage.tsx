import { useState, useCallback } from "react";
import { SEO } from "@/components/SEO";
import { DropZone } from "@/components/DropZone";
import { PdfPreview } from "@/components/PdfPreview";
import { Button } from "@/components/ui/button";
import { Loader2, Download, ImageIcon } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import * as pdfjsLib from "pdfjs-dist";

pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js`;

type Format = "jpg" | "png";

export default function PdfToImagePage() {
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [format, setFormat] = useState<Format>("jpg");
  const [scale, setScale] = useState(2);
  const [results, setResults] = useState<string[]>([]);
  const [progressCurrent, setProgressCurrent] = useState(0);
  const [progressTotal, setProgressTotal] = useState(0);

  const handleFiles = useCallback((f: File[]) => {
    setFiles(f.slice(0, 1));
    setResults([]);
  }, []);

  const handleProcess = async () => {
    if (!files.length) return;
    setLoading(true);
    try {
      const arrayBuffer = await files[0].arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(arrayBuffer) }).promise;
      const images: string[] = [];
      setProgressTotal(pdf.numPages);

      for (let i = 1; i <= pdf.numPages; i++) {
        setProgressCurrent(i);
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale });
        const canvas = document.createElement("canvas");
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        const ctx = canvas.getContext("2d")!;
        await page.render({ canvasContext: ctx, viewport }).promise;

        const mimeType = format === "png" ? "image/png" : "image/jpeg";
        const quality = format === "jpg" ? 0.92 : undefined;
        images.push(canvas.toDataURL(mimeType, quality));
      }

      setResults(images);
      toast.success(`Converted ${images.length} page(s) to ${format.toUpperCase()}`);
    } catch (e) {
      toast.error("Failed to convert PDF");
    } finally {
      setLoading(false);
    }
  };

  const downloadAll = () => {
    results.forEach((dataUrl, i) => {
      const a = document.createElement("a");
      a.href = dataUrl;
      a.download = `page-${i + 1}.${format}`;
      a.click();
    });
  };

  return (
    <div className="p-6 md:p-10 max-w-4xl mx-auto">
      <SEO title="PDF to Image — Convert PDF Pages to JPG/PNG Free" description="Convert PDF pages to JPG or PNG images online for free with MultiUtility4U. High-quality PDF to image converter. 100% browser-based." canonical="/pdf-to-image" />
      <h1 className="text-3xl font-bold text-foreground mb-2">PDF to Image — Convert PDF Pages to JPG/PNG Online Free</h1>
      <p className="text-muted-foreground mb-6">Convert PDF pages to high-quality JPG or PNG images with MultiUtility4U. Free PDF to image converter, browser-based.</p>

      {!results.length ? (
        <>
          <DropZone onFiles={handleFiles} multiple={false} label="Drop your PDF file here" />
          {files.length > 0 && (
            <div className="mt-6 space-y-4">
              <PdfPreview file={files[0]} />
              <div className="flex items-center gap-4">
                <label className="text-sm font-medium text-foreground">Format:</label>
                {(["jpg", "png"] as Format[]).map((f) => (
                  <button key={f} onClick={() => setFormat(f)} className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${format === f ? "bg-foreground text-background border-foreground" : "bg-background text-muted-foreground border-border hover:border-foreground/30"}`}>
                    {f.toUpperCase()}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-4">
                <label className="text-sm font-medium text-foreground">Quality:</label>
                {([1, 2, 3] as number[]).map((s) => (
                  <button key={s} onClick={() => setScale(s)} className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${scale === s ? "bg-foreground text-background border-foreground" : "bg-background text-muted-foreground border-border hover:border-foreground/30"}`}>
                    {s === 1 ? "Normal" : s === 2 ? "High" : "Ultra"}
                  </button>
                ))}
              </div>
              <Button size="lg" onClick={handleProcess} disabled={loading}>
                {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Converting...</> : <><ImageIcon className="mr-2 h-4 w-4" /> Convert to {format.toUpperCase()}</>}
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
            <p className="text-sm text-muted-foreground">{results.length} page(s) converted</p>
            <Button onClick={downloadAll}><Download className="mr-2 h-4 w-4" /> Download All</Button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {results.map((src, i) => (
              <div key={i} className="border rounded-lg overflow-hidden bg-muted/30">
                <img src={src} alt={`Page ${i + 1}`} className="w-full" />
                <div className="p-2 text-center text-xs text-muted-foreground">Page {i + 1}</div>
              </div>
            ))}
          </div>
          <Button variant="outline" onClick={() => { setResults([]); setFiles([]); }}>Convert Another</Button>
        </div>
      )}
    </div>
  );
}
