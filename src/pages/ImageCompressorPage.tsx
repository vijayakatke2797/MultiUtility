import { useState, useCallback } from "react";
import { SEO } from "@/components/SEO";
import { DropZone } from "@/components/DropZone";
import { Button } from "@/components/ui/button";
import { Loader2, Download, Minimize2 } from "lucide-react";
import { toast } from "sonner";

type Level = "high" | "medium" | "low";

const QUALITY: Record<Level, number> = { high: 0.3, medium: 0.6, low: 0.85 };
const SCALE: Record<Level, number> = { high: 0.5, medium: 0.75, low: 1 };

export default function ImageCompressorPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [level, setLevel] = useState<Level>("medium");
  const [results, setResults] = useState<{ blob: Blob; name: string; originalSize: number }[]>([]);

  const handleFiles = useCallback((f: File[]) => {
    setFiles(f);
    setResults([]);
  }, []);

  const compressImage = (file: File): Promise<Blob> => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const s = SCALE[level];
        const canvas = document.createElement("canvas");
        canvas.width = img.width * s;
        canvas.height = img.height * s;
        const ctx = canvas.getContext("2d")!;
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        canvas.toBlob(
          (blob) => (blob ? resolve(blob) : reject(new Error("Compression failed"))),
          "image/jpeg",
          QUALITY[level]
        );
      };
      img.onerror = reject;
      img.src = URL.createObjectURL(file);
    });
  };

  const handleProcess = async () => {
    if (!files.length) return;
    setLoading(true);
    try {
      const res = await Promise.all(
        files.map(async (f) => ({
          blob: await compressImage(f),
          name: f.name.replace(/\.[^.]+$/, ".jpg"),
          originalSize: f.size,
        }))
      );
      setResults(res);
      toast.success(`Compressed ${res.length} image(s)`);
    } catch {
      toast.error("Failed to compress images");
    } finally {
      setLoading(false);
    }
  };

  const download = (r: { blob: Blob; name: string }) => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(r.blob);
    a.download = r.name;
    a.click();
  };

  const fmt = (n: number) => (n < 1024 * 1024 ? `${(n / 1024).toFixed(0)} KB` : `${(n / 1024 / 1024).toFixed(1)} MB`);

  return (
    <div className="p-6 md:p-10 max-w-4xl mx-auto">
      <SEO title="Image Compressor — Reduce Image File Size Free" description="Compress JPG, PNG images online for free with MultiUtility4U. Reduce file size without losing quality. 100% browser-based." canonical="/image-compressor" />
      <h1 className="text-3xl font-bold text-foreground mb-2">Image Compressor — Reduce JPG/PNG File Size Online Free</h1>
      <p className="text-muted-foreground mb-6">Compress, shrink and reduce JPG, PNG image file sizes with MultiUtility4U. Free image compression in your browser.</p>

      {!results.length ? (
        <>
          <DropZone onFiles={handleFiles} accept="image/jpeg,image/png,image/webp" label="Drop your images here" />
          {files.length > 0 && (
            <div className="mt-6 space-y-4">
              <p className="text-sm text-muted-foreground">{files.length} image(s) selected — {fmt(files.reduce((s, f) => s + f.size, 0))} total</p>
              <div className="flex items-center gap-4">
                <label className="text-sm font-medium text-foreground">Compression:</label>
                {(["low", "medium", "high"] as Level[]).map((l) => (
                  <button key={l} onClick={() => setLevel(l)} className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors capitalize ${level === l ? "bg-foreground text-background border-foreground" : "bg-background text-muted-foreground border-border hover:border-foreground/30"}`}>
                    {l}
                  </button>
                ))}
              </div>
              <Button size="lg" onClick={handleProcess} disabled={loading}>
                {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Compressing...</> : <><Minimize2 className="mr-2 h-4 w-4" /> Compress Images</>}
              </Button>
            </div>
          )}
        </>
      ) : (
        <div className="space-y-4">
          {results.map((r, i) => {
            const pct = ((1 - r.blob.size / r.originalSize) * 100).toFixed(0);
            return (
              <div key={i} className="flex items-center justify-between border rounded-lg p-4 bg-muted/30">
                <div>
                  <p className="font-medium text-foreground">{r.name}</p>
                  <p className="text-sm text-muted-foreground">{fmt(r.originalSize)} → {fmt(r.blob.size)} ({pct}% smaller)</p>
                </div>
                <Button size="sm" onClick={() => download(r)}><Download className="mr-2 h-4 w-4" /> Download</Button>
              </div>
            );
          })}
          <Button variant="outline" onClick={() => { setResults([]); setFiles([]); }}>Compress More</Button>
        </div>
      )}
    </div>
  );
}
