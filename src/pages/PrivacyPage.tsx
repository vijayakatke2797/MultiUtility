import { SEO } from "@/components/SEO";

export default function PrivacyPage() {
  return (
    <div className="p-6 md:p-10 max-w-3xl mx-auto prose-sm">
      <SEO
        title="Privacy Policy — MultiUtility4U"
        description="MultiUtility4U processes all files locally in your browser. We never upload, store, or share your documents. Read our full privacy policy."
        canonical="/privacy"
      />
      <h1 className="text-3xl font-bold text-foreground mb-2">Privacy Policy</h1>
      <p className="text-sm text-muted-foreground mb-8">Last updated: June 15, 2026</p>

      <section className="space-y-6 text-sm leading-relaxed text-foreground">
        <div>
          <h2 className="text-lg font-semibold mb-2">1. Our privacy promise</h2>
          <p>
            MultiUtility4U is built around a simple principle: <strong>your files stay on your device</strong>.
            All PDF and image processing — merge, split, compress, convert, OCR, watermark, protect, unlock —
            runs entirely in your browser using WebAssembly. We do not upload, copy, store, or read your files.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold mb-2">2. What we do NOT collect</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>We do not collect your PDF or image files.</li>
            <li>We do not require accounts, sign-ups, or email addresses.</li>
            <li>We do not sell or share personal data with third parties.</li>
            <li>We do not run server-side processing on your documents.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-semibold mb-2">3. What we do store locally</h2>
          <p>
            We use your browser's <code>localStorage</code> to remember small preferences such as your
            cookie-consent choice and UI settings (e.g. sidebar state). This data never leaves your device
            and you can clear it at any time from your browser settings.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold mb-2">4. Analytics & third parties</h2>
          <p>
            If we use privacy-friendly analytics (such as Plausible or Cloudflare Web Analytics), they record
            only aggregate, anonymous usage data — never personally identifying information. We do not use
            advertising trackers or cross-site tracking cookies.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold mb-2">5. Children's privacy</h2>
          <p>
            MultiUtility4U is a general-purpose utility suitable for all ages. We do not knowingly collect any
            personal information from children under 13.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold mb-2">6. Your rights</h2>
          <p>
            Because we do not collect personal data, there is nothing for us to export or delete on your
            behalf. You remain in full control of your files and browser storage at all times.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold mb-2">7. Contact</h2>
          <p>
            Questions about this policy? Email us at <a className="text-primary underline" href="mailto:hello@multiutility4u.com">hello@multiutility4u.com</a>.
          </p>
        </div>
      </section>
    </div>
  );
}