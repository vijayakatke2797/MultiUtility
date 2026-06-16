import { useState } from "react";
import { SEO } from "@/components/SEO";
import { ToolCard } from "@/components/ToolCard";
import {
  Combine, Scissors, Hash, Minimize2, RotateCw, Droplets, Lock, Unlock,
  Image, FileText, FileSpreadsheet, Presentation, FileType, Pen, Globe,
  ArrowUpDown, Shield, ScanLine, Eye, Crop, Brain, Languages, Wrench, FileCheck,
  ShieldCheck, Zap, Monitor, QrCode,
} from "lucide-react";

type Category = "all" | "optimize" | "convert" | "edit" | "security" | "organize";

interface Tool {
  title: string;
  description: string;
  icon: any;
  to: string;
  color: string;
  comingSoon?: boolean;
  category: Category;
}

const tools: Tool[] = [
  // --- Working tools ---
  { title: "Merge PDF", description: "Combine multiple PDFs into a single document.", icon: Combine, to: "/merge", color: "--tool-merge", category: "organize" },
  { title: "Split PDF", description: "Separate PDF pages into individual files.", icon: Scissors, to: "/split", color: "--tool-split", category: "organize" },
  { title: "Compress PDF", description: "Reduce file size while optimizing quality.", icon: Minimize2, to: "/compress", color: "--tool-compress", category: "optimize" },
  { title: "JPG to PDF", description: "Convert JPG/PNG images to PDF.", icon: Image, to: "/jpg-to-pdf", color: "--tool-compress", category: "convert" },
  { title: "Watermark", description: "Stamp text watermarks over your PDF.", icon: Droplets, to: "/watermark", color: "--tool-watermark", category: "edit" },
  { title: "Rotate PDF", description: "Rotate pages in any direction.", icon: RotateCw, to: "/rotate", color: "--tool-rotate", category: "edit" },
  { title: "Unlock PDF", description: "Remove PDF password security.", icon: Unlock, to: "/unlock", color: "--tool-unlock", category: "security" },
  { title: "Protect PDF", description: "Encrypt PDFs to prevent unauthorized access.", icon: Lock, to: "/protect", color: "--tool-protect", category: "security" },
  { title: "Organize PDF", description: "Sort, reorder, or delete pages.", icon: ArrowUpDown, to: "/organize", color: "--tool-split", category: "organize" },
  { title: "PDF to Image", description: "Convert PDF pages to JPG or PNG images.", icon: Image, to: "/pdf-to-image", color: "--tool-rotate", category: "convert" },
  { title: "Image Compressor", description: "Reduce image file sizes in your browser.", icon: Minimize2, to: "/image-compressor", color: "--tool-compress", category: "optimize" },
  { title: "QR Code Generator", description: "Generate QR codes for URLs or text.", icon: QrCode, to: "/qr-code", color: "--tool-numbers", category: "convert" },
  { title: "OCR Scanner", description: "Extract text from scanned PDFs and images.", icon: ScanLine, to: "/ocr", color: "--tool-merge", category: "edit" },
  { title: "Page Numbers", description: "Add page numbers automatically.", icon: Hash, to: "/page-numbers", color: "--tool-numbers", category: "edit" },

  // --- Coming Soon ---
  { title: "PDF to Word", description: "Convert PDF files into editable Word documents.", icon: FileText, to: "/coming-soon/pdf-to-word", color: "--tool-merge", comingSoon: true, category: "convert" },
  { title: "PDF to PowerPoint", description: "Turn PDF files into editable presentations.", icon: Presentation, to: "/coming-soon/pdf-to-powerpoint", color: "--tool-rotate", comingSoon: true, category: "convert" },
  { title: "PDF to Excel", description: "Pull data from PDFs into spreadsheets.", icon: FileSpreadsheet, to: "/coming-soon/pdf-to-excel", color: "--tool-numbers", comingSoon: true, category: "convert" },
  { title: "Word to PDF", description: "Convert DOC and DOCX files to PDF.", icon: FileType, to: "/coming-soon/word-to-pdf", color: "--tool-merge", comingSoon: true, category: "convert" },
  { title: "PowerPoint to PDF", description: "Convert presentations to PDF format.", icon: Presentation, to: "/coming-soon/powerpoint-to-pdf", color: "--tool-rotate", comingSoon: true, category: "convert" },
  { title: "Excel to PDF", description: "Convert Excel spreadsheets to PDF.", icon: FileSpreadsheet, to: "/coming-soon/excel-to-pdf", color: "--tool-numbers", comingSoon: true, category: "convert" },
  { title: "Edit PDF", description: "Add text, images, and annotations.", icon: Pen, to: "/coming-soon/edit-pdf", color: "--tool-watermark", comingSoon: true, category: "edit" },
  { title: "Sign PDF", description: "Sign yourself or request electronic signatures.", icon: Pen, to: "/coming-soon/sign-pdf", color: "--tool-protect", comingSoon: true, category: "security" },
  { title: "HTML to PDF", description: "Convert webpages to PDF documents.", icon: Globe, to: "/coming-soon/html-to-pdf", color: "--tool-numbers", comingSoon: true, category: "convert" },
  { title: "PDF to PDF/A", description: "Convert to ISO-standard archival format.", icon: FileCheck, to: "/coming-soon/pdf-to-pdfa", color: "--tool-numbers", comingSoon: true, category: "convert" },
  { title: "Repair PDF", description: "Fix damaged PDFs and recover data.", icon: Wrench, to: "/coming-soon/repair-pdf", color: "--tool-watermark", comingSoon: true, category: "optimize" },
  { title: "Compare PDF", description: "Side-by-side document comparison.", icon: FileText, to: "/coming-soon/compare-pdf", color: "--tool-split", comingSoon: true, category: "edit" },
  { title: "Compare PDF", description: "Side-by-side document comparison.", icon: FileText, to: "/coming-soon/compare-pdf", color: "--tool-split", comingSoon: true, category: "edit" },
  { title: "Redact PDF", description: "Permanently remove sensitive information.", icon: Shield, to: "/coming-soon/redact-pdf", color: "--tool-protect", comingSoon: true, category: "security" },
  { title: "Crop PDF", description: "Crop margins and adjust dimensions.", icon: Crop, to: "/coming-soon/crop-pdf", color: "--tool-rotate", comingSoon: true, category: "edit" },
  { title: "AI Summarizer", description: "Generate concise summaries from documents.", icon: Brain, to: "/coming-soon/ai-summarizer", color: "--tool-compress", comingSoon: true, category: "edit" },
  { title: "Translate PDF", description: "Translate PDF files keeping layout intact.", icon: Languages, to: "/coming-soon/translate-pdf", color: "--tool-merge", comingSoon: true, category: "convert" },
];

const categories: { key: Category; label: string }[] = [
  { key: "all", label: "All" },
  { key: "optimize", label: "Optimize PDF" },
  { key: "convert", label: "Convert PDF" },
  { key: "edit", label: "Edit PDF" },
  { key: "security", label: "PDF Security" },
  { key: "organize", label: "Organize PDF" },
];

const COMING_SOON_PREVIEW = 4;

const Index = () => {
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [showAllComingSoon, setShowAllComingSoon] = useState(false);

  const filtered = activeCategory === "all" ? tools : tools.filter(t => t.category === activeCategory);
  const activeTools = filtered.filter(t => !t.comingSoon);
  const comingSoonTools = filtered.filter(t => t.comingSoon);
  const visibleComingSoon = showAllComingSoon ? comingSoonTools : comingSoonTools.slice(0, COMING_SOON_PREVIEW);
  const hasMoreComingSoon = comingSoonTools.length > COMING_SOON_PREVIEW;

  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto">
      <SEO
        title="MultiUtility4U — Free Online PDF Tools"
        description="Free online PDF tools: compress, merge, split, rotate, watermark, protect and unlock PDFs. 100% private — files never leave your browser."
        canonical="/"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "MultiUtility4U",
          url: "https://multiutility4u.com",
          applicationCategory: "UtilityApplication",
          operatingSystem: "Any",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          description: "Free browser-based PDF tools. No uploads, total privacy.",
        }}
      />
      {/* Hero */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
          Every PDF tool you need
        </h1>
        <p className="text-lg text-muted-foreground">
          All tools are 100% free and run entirely in your browser — no uploads to any server.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((cat) => (
          <button
            key={cat.key}
            onClick={() => setActiveCategory(cat.key)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
              activeCategory === cat.key
                ? "bg-foreground text-background border-foreground"
                : "bg-background text-muted-foreground border-border hover:border-foreground/30"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Active Tools */}
      {activeTools.length > 0 && (
        <>
          <h2 className="text-lg font-semibold text-foreground mb-4">Available Now</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-10">
            {activeTools.map((tool) => (
              <ToolCard key={tool.to} {...tool} />
            ))}
          </div>
        </>
      )}

      {/* Coming Soon Tools */}
      {comingSoonTools.length > 0 && (
        <>
          <h2 className="text-lg font-semibold text-muted-foreground mb-4">Coming Soon</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {visibleComingSoon.map((tool) => (
              <ToolCard key={tool.to} {...tool} />
            ))}
          </div>
          {hasMoreComingSoon && (
            <button
              onClick={() => setShowAllComingSoon(prev => !prev)}
              className="mt-4 mb-16 mx-auto flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {showAllComingSoon ? "Show less" : `Show all ${comingSoonTools.length} upcoming tools`}
            </button>
          )}
        </>
      )}

      {/* Why MultiUtility4U */}
      <section className="py-12 border-t">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-10">
          Why MultiUtility4U?
        </h2>
        <div className="grid sm:grid-cols-3 gap-8">
          {[
            { icon: ShieldCheck, title: "100% Private", desc: "Your files never leave your device. All processing happens right in your browser." },
            { icon: Zap, title: "Lightning Fast", desc: "No waiting for uploads or server processing. Instant results powered by WebAssembly." },
            { icon: Monitor, title: "Works Everywhere", desc: "Desktop, tablet, or phone — no software to install. Just open and go." },
          ].map((item) => (
            <div key={item.title} className="text-center p-6">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <item.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="py-12 border-t">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-10">
          How It Works
        </h2>
        <div className="grid sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
          {[
            { step: "1", title: "Choose a tool", desc: "Pick the PDF action you need from our toolkit." },
            { step: "2", title: "Drop your file", desc: "Drag & drop or browse to upload your PDF — it stays on your device." },
            { step: "3", title: "Download result", desc: "Preview the result and download your processed file instantly." },
          ].map((item) => (
            <div key={item.step} className="text-center">
              <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground font-bold text-lg flex items-center justify-center mx-auto mb-4">
                {item.step}
              </div>
              <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats / Trust */}
      <section className="py-12 border-t">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { value: "10+", label: "PDF Tools" },
            { value: "100%", label: "Free Forever" },
            { value: "0", label: "Files Uploaded" },
            { value: "∞", label: "Usage Limit" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl font-bold text-primary">{stat.value}</div>
              <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Index;
