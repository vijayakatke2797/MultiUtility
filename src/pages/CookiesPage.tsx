import { SEO } from "@/components/SEO";

export default function CookiesPage() {
  return (
    <div className="p-6 md:p-10 max-w-3xl mx-auto">
      <SEO
        title="Cookie Policy — MultiUtility4U"
        description="How MultiUtility4U uses cookies and local storage. We use only essential storage to remember your preferences — no advertising or tracking cookies."
        canonical="/cookies"
      />
      <h1 className="text-3xl font-bold text-foreground mb-2">Cookie Policy</h1>
      <p className="text-sm text-muted-foreground mb-8">Last updated: June 15, 2026</p>

      <section className="space-y-6 text-sm leading-relaxed text-foreground">
        <div>
          <h2 className="text-lg font-semibold mb-2">What we use</h2>
          <p>
            MultiUtility4U uses a minimal set of <strong>essential local storage entries</strong>. We do not
            set advertising cookies, tracking pixels, or cross-site identifiers.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold mb-3">Storage we set</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 pr-4 font-semibold">Name</th>
                  <th className="text-left py-2 pr-4 font-semibold">Purpose</th>
                  <th className="text-left py-2 font-semibold">Duration</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="py-2 pr-4 font-mono text-xs">multiutility4u-cookie-consent</td>
                  <td className="py-2 pr-4">Remembers your cookie consent choice.</td>
                  <td className="py-2">Persistent (until cleared)</td>
                </tr>
                <tr className="border-b">
                  <td className="py-2 pr-4 font-mono text-xs">sidebar:state</td>
                  <td className="py-2 pr-4">Remembers whether the sidebar is collapsed.</td>
                  <td className="py-2">7 days</td>
                </tr>
                <tr className="border-b">
                  <td className="py-2 pr-4 font-mono text-xs">theme</td>
                  <td className="py-2 pr-4">Remembers light/dark theme preference (if set).</td>
                  <td className="py-2">Persistent (until cleared)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h2 className="text-lg font-semibold mb-2">Managing cookies</h2>
          <p>
            You can clear all MultiUtility4U storage at any time from your browser's site settings:
            “Cookies and site data” in Chrome/Edge, or “Manage Data” in Firefox/Safari. Clearing
            it will reset your preferences — your files are never affected because they are not
            stored by us.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold mb-2">Third-party cookies</h2>
          <p>
            We do not embed third-party trackers, ad networks, or social-media pixels on MultiUtility4U.
          </p>
        </div>
      </section>
    </div>
  );
}