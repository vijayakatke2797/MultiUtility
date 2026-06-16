import { Link } from "react-router-dom";
import { FileText } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-card mt-auto">
      <div className="max-w-6xl mx-auto px-6 py-12 md:px-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <img src="/brand_logo.png" alt="MultiUtility4U" className="w-8 h-8 object-contain" />
              <span className="font-bold text-foreground text-lg">MultiUtility4U</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Free online PDF tools that run 100% in your browser. No uploads, no servers, total privacy.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-3 text-sm">Popular Tools</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/merge" className="hover:text-primary transition-colors">Merge PDF</Link></li>
              <li><Link to="/compress" className="hover:text-primary transition-colors">Compress PDF</Link></li>
              <li><Link to="/split" className="hover:text-primary transition-colors">Split PDF</Link></li>
              <li><Link to="/rotate" className="hover:text-primary transition-colors">Rotate PDF</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-3 text-sm">Convert</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/jpg-to-pdf" className="hover:text-primary transition-colors">JPG to PDF</Link></li>
              <li><Link to="/watermark" className="hover:text-primary transition-colors">Watermark PDF</Link></li>
              <li><Link to="/page-numbers" className="hover:text-primary transition-colors">Page Numbers</Link></li>
              <li><Link to="/organize" className="hover:text-primary transition-colors">Organize PDF</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-3 text-sm">Security</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/protect" className="hover:text-primary transition-colors">Protect PDF</Link></li>
              <li><Link to="/unlock" className="hover:text-primary transition-colors">Unlock PDF</Link></li>
              <li><Link to="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link to="/cookies" className="hover:text-primary transition-colors">Cookie Policy</Link></li>
              <li><Link to="/terms" className="hover:text-primary transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} MultiUtility4U. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Build by <a href="https://vijayalaxmikatke.com" target="_blank" rel="noopener noreferrer" className="text-secondary-foreground font-semibold hover:text-primary hover:underline transition-all">Trivion Digital</a>
          </p>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <Link to="/privacy" className="hover:text-primary transition-colors">Privacy</Link>
            <Link to="/cookies" className="hover:text-primary transition-colors">Cookies</Link>
            <Link to="/terms" className="hover:text-primary transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
