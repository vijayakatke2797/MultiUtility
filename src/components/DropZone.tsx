import { useCallback, useState, useRef } from "react";
import { Upload } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DropZoneProps {
  onFiles: (files: File[]) => void;
  multiple?: boolean;
  accept?: string;
  label?: string;
}

export function DropZone({ onFiles, multiple = true, accept = ".pdf", label = "Drop your PDF files here" }: DropZoneProps) {
  const [active, setActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrag = useCallback((e: React.DragEvent, isActive: boolean) => {
    e.preventDefault();
    e.stopPropagation();
    setActive(isActive);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setActive(false);
      const files = Array.from(e.dataTransfer.files).filter((f) => {
        if (accept === ".pdf") return f.name.toLowerCase().endsWith(".pdf");
        if (accept) return accept.split(",").some((t) => f.type.match(t.trim()));
        return true;
      });
      if (files.length) onFiles(files);
    },
    [onFiles]
  );

  const handleInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = Array.from(e.target.files || []);
      if (files.length) onFiles(files);
      e.target.value = "";
    },
    [onFiles]
  );

  return (
    <div
      className={`dropzone ${active ? "active" : ""}`}
      onDragEnter={(e) => handleDrag(e, true)}
      onDragOver={(e) => handleDrag(e, true)}
      onDragLeave={(e) => handleDrag(e, false)}
      onDrop={handleDrop}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        className="hidden"
        onChange={handleInput}
      />
      <Upload className="mx-auto h-12 w-12 text-primary/60 mb-4" />
      <p className="text-lg font-medium text-foreground mb-1">{label}</p>
      <p className="text-sm text-muted-foreground mb-4">or click to browse</p>
      <Button
        variant="default"
        size="lg"
        onClick={() => inputRef.current?.click()}
      >
        Select PDF files
      </Button>
    </div>
  );
}
