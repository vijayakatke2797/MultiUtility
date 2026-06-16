import { useState, useCallback } from "react";
import { SEO } from "@/components/SEO";
import { DropZone } from "@/components/DropZone";
import { FileList } from "@/components/FileList";
import { ResultSummary } from "@/components/ResultSummary";
import { Button } from "@/components/ui/button";
import { mergePDFs } from "@/lib/pdf-tools";
import { Loader2, Combine } from "lucide-react";
import { toast } from "sonner";

export default function MergePage() {
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ data: Uint8Array; totalOriginal: number } | null>(null);

  const handleFiles = useCallback((newFiles: File[]) => {
    setFiles((prev) => [...prev, ...newFiles]);
  }, []);

  const handleRemove = useCallback((index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const handleMerge = async () => {
    if (files.length < 2) {
      toast.error("Please add at least 2 PDF files");
      return;
    }
    setLoading(true);
    try {
      const resultData = await mergePDFs(files);
      const totalOriginal = files.reduce((sum, f) => sum + f.size, 0);
      setResult({ data: resultData, totalOriginal });
      toast.success("PDFs merged successfully!");
    } catch {
      toast.error("Failed to merge PDFs");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setFiles([]);
  };

  if (result) {
    return (
      <ResultSummary
        originalSize={result.totalOriginal}
        resultSize={result.data.byteLength}
        fileName="merged.pdf"
        resultData={result.data}
        onReset={handleReset}
        title="PDFs have been merged!"
        showSizeComparison={false}
      />
    );
  }

  return (
    <div className="p-6 md:p-10 max-w-3xl mx-auto">
      <SEO title="Merge PDF Online — Combine PDF Files Free" description="Merge PDF files online for free with MultiUtility4U. Combine, join and merge multiple PDFs into one document instantly. 100% browser-based, no uploads." canonical="/merge" />
      <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Merge PDF Online — Combine Multiple PDFs into One</h1>
      <p className="text-muted-foreground mb-8">Combine, join and merge multiple PDF files into a single document with MultiUtility4U. Free, fast and 100% browser-based.</p>
      <DropZone onFiles={handleFiles} label="Drop PDF files to merge" />
      <FileList files={files} onRemove={handleRemove} />
      {files.length >= 2 && (
        <div className="mt-6 flex justify-center">
          <Button size="lg" onClick={handleMerge} disabled={loading}>
            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Combine className="mr-2 h-4 w-4" />}
            Merge {files.length} files
          </Button>
        </div>
      )}
    </div>
  );
}
