import { useState } from "react";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Download, QrCode } from "lucide-react";
import qrcode from "qrcode-generator";

export default function QrCodePage() {
  const [text, setText] = useState("");
  const [svgData, setSvgData] = useState("");

  const generate = () => {
    if (!text.trim()) return;
    const qr = qrcode(0, "M");
    qr.addData(text);
    qr.make();
    setSvgData(qr.createSvgTag({ cellSize: 8, margin: 4 }));
  };

  const downloadPng = () => {
    const qr = qrcode(0, "M");
    qr.addData(text);
    qr.make();
    const size = 1024;
    const modules = qr.getModuleCount();
    const cellSize = Math.floor(size / (modules + 8));
    const margin = Math.floor((size - cellSize * modules) / 2);

    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = "#000000";

    for (let r = 0; r < modules; r++) {
      for (let c = 0; c < modules; c++) {
        if (qr.isDark(r, c)) {
          ctx.fillRect(margin + c * cellSize, margin + r * cellSize, cellSize, cellSize);
        }
      }
    }

    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = "qrcode.png";
    a.click();
  };

  return (
    <div className="p-6 md:p-10 max-w-2xl mx-auto">
      <SEO title="QR Code Generator — Create QR Codes Free" description="Generate QR codes for URLs, text and data online for free with MultiUtility4U. Create scannable QR codes instantly. No sign-up." canonical="/qr-code" />
      <h1 className="text-3xl font-bold text-foreground mb-2">QR Code Generator — Create QR Codes for URLs &amp; Text Free</h1>
      <p className="text-muted-foreground mb-6">Generate QR codes for URLs, links, text and data with MultiUtility4U. Free QR code maker, no sign-up required.</p>

      <div className="space-y-4">
        <Input placeholder="Enter URL or text..." value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && generate()} />
        <Button size="lg" onClick={generate} disabled={!text.trim()}>
          <QrCode className="mr-2 h-4 w-4" /> Generate QR Code
        </Button>

        {svgData && (
          <div className="mt-6 space-y-4">
            <div className="flex justify-center p-8 bg-white rounded-xl border" dangerouslySetInnerHTML={{ __html: svgData }} />
            <div className="flex justify-center">
              <Button onClick={downloadPng}><Download className="mr-2 h-4 w-4" /> Download PNG (1024×1024)</Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
