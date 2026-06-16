import { useState, useCallback } from "react";
import { SEO } from "@/components/SEO";
import { DropZone } from "@/components/DropZone";
import { FileList } from "@/components/FileList";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { addWatermark, downloadBlob } from "@/lib/pdf-tools";
import { Loader2, Download } from "lucide-react";
import { toast } from "sonner";

export default function WatermarkPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [text, setText] = useState("CONFIDENTIAL");
  const [opacity, setOpacity] = useState(15);
  const [loading, setLoading] = useState(false);

  const handleFiles = useCallback((newFiles: File[]) => setFiles(newFiles.slice(0, 1)), []);

  const handleProcess = async () => {
    if (!files.length || !text.trim()) return;
    setLoading(true);
    try {
      const result = await addWatermark(files[0], text, opacity / 100);
      downloadBlob(result, `watermarked_${files[0].name}`);
      toast.success("Watermark added!");
    } catch {
      toast.error("Failed to add watermark");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 md:p-10 max-w-3xl mx-auto">
      <SEO title="Add Watermark to PDF Online Free" description="Add text watermarks to PDF files online for free with MultiUtility4U. Stamp, label and secure your documents. 100% browser-based." canonical="/watermark" />
      <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Add Watermark to PDF Online Free — Stamp PDF Pages</h1>
      <p className="text-muted-foreground mb-8">Add text watermarks, stamps and labels to every page of your PDF with MultiUtility4U. Free and secure, works in your browser.</p>
      <DropZone onFiles={handleFiles} multiple={false} label="Drop a PDF file" />
      <FileList files={files} onRemove={() => setFiles([])} />
      {files.length > 0 && (
        <div className="mt-6 space-y-4">
          <div>
            <Label>Watermark Text</Label>
            <Input value={text} onChange={(e) => setText(e.target.value)} className="mt-1" />
          </div>
          <div>
            <Label>Opacity: {opacity}%</Label>
            <Slider value={[opacity]} onValueChange={(v) => setOpacity(v[0])} min={5} max={80} step={5} className="mt-2" />
          </div>
          <div className="flex justify-center">
            <Button size="lg" onClick={handleProcess} disabled={loading}>
              {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Download className="mr-2 h-4 w-4" />}
              Add Watermark
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
