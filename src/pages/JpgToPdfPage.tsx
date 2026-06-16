import { useState, useCallback } from "react";
import { SEO } from "@/components/SEO";
import { DropZone } from "@/components/DropZone";
import { FileList } from "@/components/FileList";
import { Button } from "@/components/ui/button";
import { jpgToPDF, downloadBlob } from "@/lib/pdf-tools";
import { Loader2, Image } from "lucide-react";
import { toast } from "sonner";
import { ResultSummary } from "@/components/ResultSummary";

export default function JpgToPdfPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ data: Uint8Array; totalOriginal: number } | null>(null);

  const handleFiles = useCallback((newFiles: File[]) => {
    setFiles((prev) => [...prev, ...newFiles]);
  }, []);

  const handleRemove = useCallback((index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const handleProcess = async () => {
    if (!files.length) return;
    setLoading(true);
    try {
      const resultData = await jpgToPDF(files);
      const totalOriginal = files.reduce((sum, f) => sum + f.size, 0);
      setResult({ data: resultData, totalOriginal });
      toast.success("Images converted to PDF!");
    } catch {
      toast.error("Failed to convert images");
    } finally {
      setLoading(false);
    }
  };

  if (result) {
    return (
      <ResultSummary
        originalSize={result.totalOriginal}
        resultSize={result.data.byteLength}
        fileName="images.pdf"
        resultData={result.data}
        onReset={() => { setResult(null); setFiles([]); }}
        title="Images converted to PDF!"
        showSizeComparison={false}
      />
    );
  }

  return (
    <div className="p-6 md:p-10 max-w-3xl mx-auto">
      <SEO title="JPG to PDF — Convert Images to PDF Online Free" description="Convert JPG, PNG images to PDF online for free with MultiUtility4U. Combine images into a single PDF instantly. 100% browser-based." canonical="/jpg-to-pdf" />
      <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">JPG to PDF — Convert Images to PDF Online Free</h1>
      <p className="text-muted-foreground mb-8">Convert JPG, PNG and images to PDF documents with MultiUtility4U. Combine multiple images into one PDF. Free and browser-based.</p>
      <DropZone onFiles={handleFiles} label="Drop images (JPG, PNG)" accept="image/jpeg,image/png" />
      <FileList files={files} onRemove={handleRemove} />
      {files.length > 0 && (
        <div className="mt-6 flex justify-center">
          <Button size="lg" onClick={handleProcess} disabled={loading}>
            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Image className="mr-2 h-4 w-4" />}
            Convert to PDF
          </Button>
        </div>
      )}
    </div>
  );
}
