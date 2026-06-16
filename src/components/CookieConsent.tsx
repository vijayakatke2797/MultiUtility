import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Cookie } from "lucide-react";

const KEY = "multiutility4u-cookie-consent";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) setVisible(true);
    } catch {
      // storage unavailable — leave hidden
    }
  }, []);

  const persist = (value: "accepted" | "rejected") => {
    try {
      localStorage.setItem(KEY, value);
    } catch {
      /* ignore */
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie consent"
      className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:bottom-6 md:max-w-md z-50 rounded-lg border bg-card shadow-xl p-4"
    >
      <div className="flex gap-3">
        <div className="shrink-0 w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
          <Cookie className="h-5 w-5 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold text-foreground mb-1">We value your privacy</h3>
          <p className="text-xs text-muted-foreground leading-relaxed mb-3">
            MultiUtility4U runs entirely in your browser — your files never leave your device.
            We only use a small amount of local storage to remember your preferences.
            See our{" "}
            <Link to="/cookies" className="text-primary underline">Cookie Policy</Link> and{" "}
            <Link to="/privacy" className="text-primary underline">Privacy Policy</Link>.
          </p>
          <div className="flex flex-wrap gap-2">
            <Button size="sm" onClick={() => persist("accepted")}>Accept</Button>
            <Button size="sm" variant="outline" onClick={() => persist("rejected")}>
              Reject non-essential
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}