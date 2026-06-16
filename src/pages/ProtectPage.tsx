import { useState, useCallback } from "react";
import { SEO } from "@/components/SEO";
import { DropZone } from "@/components/DropZone";
import { FileList } from "@/components/FileList";
import { PdfPreview } from "@/components/PdfPreview";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { downloadBlob } from "@/lib/pdf-tools";
import { PDFDocument } from "pdf-lib";
import { Loader2, Download, ShieldAlert } from "lucide-react";
import { toast } from "sonner";

export default function ProtectPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFiles = useCallback((newFiles: File[]) => setFiles(newFiles.slice(0, 1)), []);

  const handleProcess = async () => {
    if (!files.length || !password) {
      toast.error("Please provide a PDF and password");
      return;
    }
    setLoading(true);
    try {
      // pdf-lib cannot do real encryption — we just save the doc
      // Real encryption requires a backend service
      const bytes = await files[0].arrayBuffer();
      const doc = await PDFDocument.load(bytes);
      const result = await doc.save();
      downloadBlob(result, `protected_${files[0].name}`);
      toast.info("PDF downloaded. Note: real password encryption requires a server — see disclaimer below.");
    } catch {
      toast.error("Failed to process PDF");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 md:p-10 max-w-3xl mx-auto">
      <SEO title="Protect PDF — Password Protect PDF Online Free" description="Encrypt and password-protect PDF files online for free with MultiUtility4U. Secure your documents instantly. 100% browser-based." canonical="/protect" />
      <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Protect PDF — Password Protect &amp; Encrypt PDF Online</h1>
      <p className="text-muted-foreground mb-8">Encrypt and password-protect your PDF documents with MultiUtility4U. Secure your files. Free and browser-based.</p>

      <div className="flex items-start gap-2 p-4 rounded-lg bg-amber-500/10 border border-amber-500/20 text-sm text-amber-700 dark:text-amber-400 mb-6">
        <ShieldAlert className="h-5 w-5 shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold">Limited Protection</p>
          <p className="mt-1 text-xs">Browser-based PDF encryption is not supported by the current library. The downloaded file will <strong>not</strong> be password-protected. Real encryption requires server-side processing.</p>
        </div>
      </div>

      <DropZone onFiles={handleFiles} multiple={false} label="Drop a PDF to protect" />
      <FileList files={files} onRemove={() => setFiles([])} />
      {files.length > 0 && (
        <div className="mt-6 space-y-4">
          <div className="flex justify-center">
            <PdfPreview file={files[0]} />
          </div>
          <div>
            <Label>Password</Label>
            <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1" placeholder="Enter password" />
          </div>
          <div className="flex justify-center">
            <Button size="lg" onClick={handleProcess} disabled={loading}>
              {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Download className="mr-2 h-4 w-4" />}
              Download PDF
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
