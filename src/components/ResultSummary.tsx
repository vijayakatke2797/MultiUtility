import { Button } from "@/components/ui/button";
import { Download, ArrowLeft, FileText } from "lucide-react";
import { downloadBlob } from "@/lib/pdf-tools";

interface ResultSummaryProps {
  originalSize: number;
  resultSize: number;
  fileName: string;
  resultData: Uint8Array;
  onReset: () => void;
  title?: string;
  showSizeComparison?: boolean;
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function ResultSummary({
  originalSize,
  resultSize,
  fileName,
  resultData,
  onReset,
  title = "PDFs have been processed!",
  showSizeComparison = true,
}: ResultSummaryProps) {
  const saved = originalSize > 0 ? Math.round(((originalSize - resultSize) / originalSize) * 100) : 0;
  const circumference = 2 * Math.PI * 40;
  const offset = circumference - (Math.max(0, saved) / 100) * circumference;

  return (
    <div className="p-6 md:p-10 max-w-3xl mx-auto text-center animate-in fade-in duration-500">
      <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8">{title}</h2>

      <div className="flex items-center justify-center gap-4 mb-8">
        <button
          onClick={onReset}
          className="w-12 h-12 rounded-full bg-muted flex items-center justify-center hover:bg-muted-foreground/20 transition-colors"
        >
          <ArrowLeft className="h-5 w-5 text-muted-foreground" />
        </button>
        <Button
          size="lg"
          className="px-10 py-6 text-lg font-semibold"
          onClick={() => downloadBlob(resultData, fileName)}
        >
          <Download className="mr-2 h-5 w-5" />
          Download {fileName.includes("compressed") ? "compressed" : "processed"} PDF
        </Button>
      </div>

      {showSizeComparison && saved > 0 && (
        <div className="flex items-center justify-center gap-6 mt-6">
          <div className="relative w-24 h-24">
            <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="40" fill="none" stroke="hsl(var(--muted))" strokeWidth="8" />
              <circle
                cx="50" cy="50" r="40" fill="none"
                stroke="hsl(var(--primary))"
                strokeWidth="8"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                strokeLinecap="round"
                className="transition-all duration-1000"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xl font-bold text-foreground">{saved}%</span>
              <span className="text-[10px] font-semibold text-primary uppercase tracking-wider">saved</span>
            </div>
          </div>
          <div className="text-left">
            <p className="text-muted-foreground text-sm">
              Your PDF is now {saved}% smaller!
            </p>
            <p className="font-semibold text-foreground">
              {formatSize(originalSize)} → {formatSize(resultSize)}
            </p>
          </div>
        </div>
      )}

      {showSizeComparison && saved <= 0 && (
        <div className="flex items-center justify-center gap-3 mt-6 text-muted-foreground">
          <FileText className="h-5 w-5" />
          <p>Output: {formatSize(resultSize)}</p>
        </div>
      )}
    </div>
  );
}
