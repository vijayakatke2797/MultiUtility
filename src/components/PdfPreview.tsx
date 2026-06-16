import { useEffect, useState } from "react";
import { renderPagePreview, getPDFPageCount } from "@/lib/pdf-compress";
import { Loader2 } from "lucide-react";

interface PdfPreviewProps {
  file: File;
  maxWidth?: number;
}

export function PdfPreview({ file, maxWidth = 160 }: PdfPreviewProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [pageCount, setPageCount] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    Promise.all([
      renderPagePreview(file, 1, maxWidth),
      getPDFPageCount(file),
    ]).then(([img, count]) => {
      if (!cancelled) {
        setPreview(img);
        setPageCount(count);
        setLoading(false);
      }
    }).catch(() => {
      if (!cancelled) setLoading(false);
    });

    return () => { cancelled = true; };
  }, [file, maxWidth]);

  if (loading) {
    return (
      <div className="flex items-center justify-center w-[160px] h-[200px] bg-muted rounded-lg">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!preview) return null;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="rounded-lg overflow-hidden border shadow-sm">
        <img src={preview} alt="PDF preview" className="block" style={{ maxWidth }} />
      </div>
      <span className="text-xs text-muted-foreground">{pageCount} page{pageCount !== 1 ? "s" : ""}</span>
    </div>
  );
}
