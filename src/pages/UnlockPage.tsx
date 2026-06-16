import { useState, useCallback } from "react";
import { SEO } from "@/components/SEO";
import { DropZone } from "@/components/DropZone";
import { FileList } from "@/components/FileList";
import { Button } from "@/components/ui/button";
import { downloadBlob } from "@/lib/pdf-tools";
import { PDFDocument } from "pdf-lib";
import { Loader2, Download } from "lucide-react";
import { toast } from "sonner";

export default function UnlockPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);

  const handleFiles = useCallback((newFiles: File[]) => setFiles(newFiles.slice(0, 1)), []);

  const handleProcess = async () => {
    if (!files.length) return;
    setLoading(true);
    try {
      const bytes = await files[0].arrayBuffer();
      const doc = await PDFDocument.load(bytes, { ignoreEncryption: true });
      const result = await doc.save();
      downloadBlob(result, `unlocked_${files[0].name}`);
      toast.success("PDF unlocked!");
    } catch {
      toast.error("Failed to unlock PDF. The file may require a password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 md:p-10 max-w-3xl mx-auto">
      <SEO title="Unlock PDF — Remove PDF Password Online Free" description="Remove password protection from PDF files online for free with MultiUtility4U. Unlock secured PDFs instantly. 100% browser-based." canonical="/unlock" />
      <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Unlock PDF — Remove PDF Password Protection Online Free</h1>
      <p className="text-muted-foreground mb-8">Remove password protection and unlock secured PDF files with MultiUtility4U. Free, instant and browser-based.</p>
      <DropZone onFiles={handleFiles} multiple={false} label="Drop a protected PDF" />
      <FileList files={files} onRemove={() => setFiles([])} />
      {files.length > 0 && (
        <div className="mt-6 flex justify-center">
          <Button size="lg" onClick={handleProcess} disabled={loading}>
            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Download className="mr-2 h-4 w-4" />}
            Unlock PDF
          </Button>
        </div>
      )}
    </div>
  );
}
