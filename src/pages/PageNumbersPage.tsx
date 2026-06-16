import { useState, useCallback } from "react";
import { SEO } from "@/components/SEO";
import { DropZone } from "@/components/DropZone";
import { FileList } from "@/components/FileList";
import { ResultSummary } from "@/components/ResultSummary";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { addPageNumbers } from "@/lib/pdf-tools";
import { Loader2, Hash } from "lucide-react";
import { toast } from "sonner";

export default function PageNumbersPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [position, setPosition] = useState<"bottom-center" | "bottom-right" | "bottom-left">("bottom-center");
  const [startFrom, setStartFrom] = useState(1);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ data: Uint8Array; originalSize: number } | null>(null);

  const handleFiles = useCallback((newFiles: File[]) => setFiles(newFiles.slice(0, 1)), []);

  const handleProcess = async () => {
    if (!files.length) return;
    setLoading(true);
    try {
      const resultData = await addPageNumbers(files[0], position, startFrom);
      setResult({ data: resultData, originalSize: files[0].size });
      toast.success("Page numbers added!");
    } catch {
      toast.error("Failed to add page numbers");
    } finally {
      setLoading(false);
    }
  };

  if (result) {
    return (
      <ResultSummary
        originalSize={result.originalSize}
        resultSize={result.data.byteLength}
        fileName={`numbered_${files[0].name}`}
        resultData={result.data}
        onReset={() => { setResult(null); setFiles([]); }}
        title="Page numbers added!"
        showSizeComparison={false}
      />
    );
  }

  return (
    <div className="p-6 md:p-10 max-w-3xl mx-auto">
      <SEO title="Add Page Numbers to PDF Online Free" description="Add page numbers to PDF files online for free with MultiUtility4U. Automatically number every page. Customize position and format. 100% browser-based." canonical="/page-numbers" />
      <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Add Page Numbers to PDF Online Free</h1>
      <p className="text-muted-foreground mb-8">Automatically number every page in your PDF. Customize position and starting number with MultiUtility4U. Free and browser-based.</p>
      <DropZone onFiles={handleFiles} multiple={false} label="Drop a PDF file" />
      <FileList files={files} onRemove={() => setFiles([])} />
      {files.length > 0 && (
        <div className="mt-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Position</Label>
              <Select value={position} onValueChange={(v: any) => setPosition(v)}>
                <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="bottom-center">Bottom Center</SelectItem>
                  <SelectItem value="bottom-left">Bottom Left</SelectItem>
                  <SelectItem value="bottom-right">Bottom Right</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Start from</Label>
              <Input type="number" min={1} value={startFrom} onChange={(e) => setStartFrom(Number(e.target.value))} className="mt-1" />
            </div>
          </div>
          <div className="flex justify-center">
            <Button size="lg" onClick={handleProcess} disabled={loading}>
              {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Hash className="mr-2 h-4 w-4" />}
              Add Page Numbers
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
