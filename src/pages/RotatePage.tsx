import { useState, useCallback } from "react";
import { SEO } from "@/components/SEO";
import { DropZone } from "@/components/DropZone";
import { FileList } from "@/components/FileList";
import { ResultSummary } from "@/components/ResultSummary";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { rotatePDF } from "@/lib/pdf-tools";
import { Loader2, RotateCw } from "lucide-react";
import { toast } from "sonner";

export default function RotatePage() {
  const [files, setFiles] = useState<File[]>([]);
  const [degrees, setDegrees] = useState<0 | 90 | 180 | 270>(90);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ data: Uint8Array; originalSize: number } | null>(null);

  const handleFiles = useCallback((newFiles: File[]) => setFiles(newFiles.slice(0, 1)), []);

  const handleProcess = async () => {
    if (!files.length) return;
    setLoading(true);
    try {
      const resultData = await rotatePDF(files[0], degrees);
      setResult({ data: resultData, originalSize: files[0].size });
      toast.success("PDF rotated!");
    } catch {
      toast.error("Failed to rotate PDF");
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
        originalSize={result.originalSize}
        resultSize={result.data.byteLength}
        fileName={`rotated_${files[0].name}`}
        resultData={result.data}
        onReset={handleReset}
        title="PDF has been rotated!"
        showSizeComparison={false}
      />
    );
  }

  return (
    <div className="p-6 md:p-10 max-w-3xl mx-auto">
      <SEO title="Rotate PDF Online — Rotate PDF Pages Free" description="Rotate PDF pages online for free with MultiUtility4U. Turn pages 90°, 180° or 270° instantly. No uploads, works in your browser." canonical="/rotate" />
      <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Rotate PDF Online — Turn PDF Pages 90°, 180°, 270° Free</h1>
      <p className="text-muted-foreground mb-8">Rotate, turn and change PDF page orientation in any direction with MultiUtility4U. Free, instant and browser-based.</p>
      <DropZone onFiles={handleFiles} multiple={false} label="Drop a PDF to rotate" />
      <FileList files={files} onRemove={() => setFiles([])} />
      {files.length > 0 && (
        <div className="mt-6 space-y-4">
          <div>
            <Label>Rotation</Label>
            <Select value={String(degrees)} onValueChange={(v) => setDegrees(Number(v) as any)}>
              <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="90">90° Clockwise</SelectItem>
                <SelectItem value="180">180°</SelectItem>
                <SelectItem value="270">270° Clockwise</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex justify-center">
            <Button size="lg" onClick={handleProcess} disabled={loading}>
              {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <RotateCw className="mr-2 h-4 w-4" />}
              Rotate PDF
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
