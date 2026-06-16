import { SEO } from "@/components/SEO";

export default function TermsPage() {
  return (
    <div className="p-6 md:p-10 max-w-3xl mx-auto">
      <SEO
        title="Terms of Service — MultiUtility4U"
        description="Terms of service for MultiUtility4U — free browser-based PDF tools provided as-is for personal and commercial use."
        canonical="/terms"
      />
      <h1 className="text-3xl font-bold text-foreground mb-2">Terms of Service</h1>
      <p className="text-sm text-muted-foreground mb-8">Last updated: June 15, 2026</p>
      <section className="space-y-6 text-sm leading-relaxed text-foreground">
        <p>
          By using MultiUtility4U you agree to use the tools for lawful purposes only. The service
          is provided “as is”, without warranty of any kind. We are not liable for any data loss,
          damage, or consequences arising from use of the tools. Because all processing happens
          in your browser, you are solely responsible for the files you process and their backups.
        </p>
        <p>
          You may not use MultiUtility4U to remove security from documents you do not own, or to
          process content that infringes third-party rights.
        </p>
        <p>
          These terms may be updated occasionally. Continued use of the site indicates acceptance
          of the latest version.
        </p>
      </section>
    </div>
  );
}