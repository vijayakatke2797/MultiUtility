import { useState, useCallback } from "react";
import { SEO } from "@/components/SEO";
import { DropZone } from "@/components/DropZone";
import { FileList } from "@/components/FileList";
import { ResultSummary } from "@/components/ResultSummary";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { organizePDF } from "@/lib/pdf-tools";
import { Loader2, ArrowUpDown } from "lucide-react";
import { toast } from "sonner";
import { PDFDocument } from "pdf-lib";

export default function OrganizePage() {
  const [files, setFiles] = useState<File[]>([]);
  const [pageOrder, setPageOrder] = useState("");
  const [pageCount, setPageCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ data: Uint8Array; originalSize: number } | null>(null);

  const handleFiles = useCallback(async (newFiles: File[]) => {
    const f = newFiles[0];
    setFiles([f]);
    const bytes = await f.arrayBuffer();
    const doc = await PDFDocument.load(bytes);
    const count = doc.getPageCount();
    setPageCount(count);
    setPageOrder(Array.from({ length: count }, (_, i) => i + 1).join(", "));
  }, []);

  const handleProcess = async () => {
    if (!files.length) return;
    setLoading(true);
    try {
      const order = pageOrder.split(",").map((s) => parseInt(s.trim())).filter((n) => !isNaN(n));
      const resultData = await organizePDF(files[0], order);
      setResult({ data: resultData, originalSize: files[0].size });
      toast.success("PDF reorganized!");
    } catch {
      toast.error("Failed to organize PDF");
    } finally {
      setLoading(false);
    }
  };

  if (result) {
    return (
      <ResultSummary
        originalSize={result.originalSize}
        resultSize={result.data.byteLength}
        fileName={`organized_${files[0].name}`}
        resultData={result.data}
        onReset={() => { setResult(null); setFiles([]); setPageCount(0); }}
        title="PDF has been reorganized!"
        showSizeComparison={false}
      />
    );
  }

  return (
    <div className="p-6 md:p-10 max-w-3xl mx-auto">
      <SEO title="Organize PDF — Reorder PDF Pages Online Free" description="Reorder, sort and delete PDF pages online for free with MultiUtility4U. Organize your documents easily. 100% browser-based." canonical="/organize" />
      <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Organize PDF — Reorder, Sort &amp; Delete PDF Pages Free</h1>
      <p className="text-muted-foreground mb-8">Reorder, sort, rearrange and delete pages from your PDF with MultiUtility4U. Free PDF organizer, works in your browser.</p>
      <DropZone onFiles={handleFiles} multiple={false} label="Drop a PDF to organize" />
      <FileList files={files} onRemove={() => { setFiles([]); setPageCount(0); }} />
      {files.length > 0 && (
        <div className="mt-6 space-y-4">
          <div>
            <Label>Page order ({pageCount} pages) — e.g. 3, 1, 2 to reorder</Label>
            <Input className="mt-1" value={pageOrder} onChange={(e) => setPageOrder(e.target.value)} />
          </div>
          <div className="flex justify-center">
            <Button size="lg" onClick={handleProcess} disabled={loading}>
              {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <ArrowUpDown className="mr-2 h-4 w-4" />}
              Organize PDF
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
