import { useState, useCallback } from "react";
import { SEO } from "@/components/SEO";
import { DropZone } from "@/components/DropZone";
import { FileList } from "@/components/FileList";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { splitPDF, downloadBlob } from "@/lib/pdf-tools";
import { Loader2, Download } from "lucide-react";
import { toast } from "sonner";

export default function SplitPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [rangeText, setRangeText] = useState("1-3, 4-6");
  const [loading, setLoading] = useState(false);

  const handleFiles = useCallback((newFiles: File[]) => {
    setFiles(newFiles.slice(0, 1));
  }, []);

  const handleRemove = useCallback(() => {
    setFiles([]);
  }, []);

  const handleSplit = async () => {
    if (!files.length) return;
    setLoading(true);
    try {
      const ranges = rangeText.split(",").map((r) => {
        const [from, to] = r.trim().split("-").map(Number);
        return { from, to: to || from };
      });
      const results = await splitPDF(files[0], ranges);
      results.forEach((data, i) => {
        downloadBlob(data, `split_part_${i + 1}.pdf`);
      });
      toast.success(`Split into ${results.length} files!`);
    } catch {
      toast.error("Failed to split PDF");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 md:p-10 max-w-3xl mx-auto">
      <SEO title="Split PDF Online — Extract PDF Pages Free" description="Split PDF files and extract pages online for free with MultiUtility4U. Separate PDF into individual files instantly. 100% browser-based, no uploads." canonical="/split" />
      <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Split PDF Online — Extract &amp; Separate PDF Pages Free</h1>
      <p className="text-muted-foreground mb-8">Split, extract and separate pages from PDF files instantly with MultiUtility4U. Free, no uploads, works in your browser.</p>

      <DropZone onFiles={handleFiles} multiple={false} label="Drop a PDF file to split" />
      <FileList files={files} onRemove={() => handleRemove()} />

      {files.length > 0 && (
        <div className="mt-6 space-y-4">
          <div>
            <Label htmlFor="ranges">Page ranges (e.g. 1-3, 4-6, 7)</Label>
            <Input
              id="ranges"
              value={rangeText}
              onChange={(e) => setRangeText(e.target.value)}
              className="mt-1"
            />
          </div>
          <div className="flex justify-center">
            <Button size="lg" onClick={handleSplit} disabled={loading}>
              {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Download className="mr-2 h-4 w-4" />}
              Split PDF
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
