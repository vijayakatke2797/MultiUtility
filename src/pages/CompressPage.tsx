import { useState, useCallback } from "react";
import { SEO } from "@/components/SEO";
import { DropZone } from "@/components/DropZone";
import { FileList } from "@/components/FileList";
import { ResultSummary } from "@/components/ResultSummary";
import { PdfPreview } from "@/components/PdfPreview";
import { Button } from "@/components/ui/button";
import { compressPDFReal } from "@/lib/pdf-compress";
import { Loader2, Download, Check, AlertTriangle } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";

type CompressionLevel = "extreme" | "recommended" | "less";

const levels: { key: CompressionLevel; label: string; desc: string }[] = [
  { key: "extreme", label: "EXTREME COMPRESSION", desc: "Much smaller file, lower quality (images become blurry)" },
  { key: "recommended", label: "RECOMMENDED COMPRESSION", desc: "Good balance of quality and file size" },
  { key: "less", label: "LESS COMPRESSION", desc: "High quality, modest size reduction" },
];

export default function CompressPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [level, setLevel] = useState<CompressionLevel>("recommended");
  const [result, setResult] = useState<{ data: Uint8Array; originalSize: number } | null>(null);
  const [progressCurrent, setProgressCurrent] = useState(0);
  const [progressTotal, setProgressTotal] = useState(0);

  const handleFiles = useCallback((newFiles: File[]) => setFiles(newFiles.slice(0, 1)), []);

  const handleProcess = async () => {
    if (!files.length) return;
    setLoading(true);
    try {
      const resultData = await compressPDFReal(files[0], level, (current, total) => {
        setProgressCurrent(current);
        setProgressTotal(total);
      });
      setResult({ data: resultData, originalSize: files[0].size });
      toast.success("PDF compressed!");
    } catch {
      toast.error("Failed to compress PDF");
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
        fileName={`compressed_${files[0].name}`}
        resultData={result.data}
        onReset={handleReset}
        title="PDFs have been compressed!"
        showSizeComparison={true}
      />
    );
  }

  return (
    <div className="p-6 md:p-10 max-w-3xl mx-auto">
      <SEO title="Compress PDF Online — Reduce PDF File Size Free" description="Compress PDF files online for free with MultiUtility4U. Reduce, shrink and optimize PDF file size while keeping quality. 100% browser-based, no uploads." canonical="/compress" />
      <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Compress PDF Online — Reduce PDF File Size Free</h1>
      <p className="text-muted-foreground mb-8">Compress, shrink and reduce PDF file size while keeping quality with MultiUtility4U. Free PDF compression in your browser.</p>
      <DropZone onFiles={handleFiles} multiple={false} label="Drop a PDF to compress" />
      <FileList files={files} onRemove={() => setFiles([])} />
      {files.length > 0 && (
        <div className="mt-8 space-y-6">
          <div className="flex justify-center">
            <PdfPreview file={files[0]} />
          </div>

          <h2 className="text-xl font-bold text-foreground text-center">Compression level</h2>
          <div className="space-y-1">
            {levels.map((l) => (
              <button
                key={l.key}
                onClick={() => setLevel(l.key)}
                className={`w-full flex items-center justify-between p-4 rounded-lg text-left transition-colors ${
                  level === l.key ? "bg-accent border border-primary/20" : "hover:bg-muted"
                }`}
              >
                <div>
                  <p className="font-semibold text-sm text-primary">{l.label}</p>
                  <p className="text-muted-foreground text-sm">{l.desc}</p>
                </div>
                {level === l.key && (
                  <div className="w-7 h-7 rounded-full bg-green-500 flex items-center justify-center shrink-0">
                    <Check className="h-4 w-4 text-white" />
                  </div>
                )}
              </button>
            ))}
          </div>

          <div className="flex items-start gap-2 p-3 rounded-lg bg-muted/50 text-xs text-muted-foreground">
            <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
            <p>Compression converts pages to images. Text won't be selectable in the output. For lossless compression, a server-side solution is needed.</p>
          </div>

          <div className="flex justify-center">
            <Button size="lg" onClick={handleProcess} disabled={loading}>
              {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Download className="mr-2 h-4 w-4" />}
              Compress PDF
            </Button>
            {loading && progressTotal > 0 && (
              <div className="space-y-1 w-full max-w-sm mx-auto">
                <Progress value={(progressCurrent / progressTotal) * 100} className="h-2" />
                <p className="text-xs text-muted-foreground text-center">Page {progressCurrent} of {progressTotal}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
