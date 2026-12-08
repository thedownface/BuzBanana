import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { Container } from "@/components/ui";

export const metadata = buildMetadata({
  title: "Terms of use",
  description: "Terms for using the BuzBanana website, free tools and the Margin Leak Audit.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <Container className="py-16 sm:py-24">
      <p className="eyebrow">Last updated 7 December 2026</p>
      <h1 className="display display-md mt-4">Terms of use</h1>
      <div className="prose-bb mt-10">
        <h2>The website and free tools</h2>
        <p>
          The calculator, articles and benchmarks on this site are for general information. Industry figures are
          attributed to their sources and may not match your business. They aren&apos;t financial, tax or legal advice.
        </p>
        <h2>The free Margin Leak Audit</h2>
        <p>
          The audit is offered free of charge, at {site.name}&apos;s discretion, with read-only access you grant and can
          revoke at any time. Its findings are estimates based on the data provided. If you don&apos;t become a client,
          your data is deleted within 30 days.
        </p>
        <h2>Paid work</h2>
        <p>
          Pilots and monthly plans are governed by a signed master services agreement, statement of work and data
          processing agreement. Where those documents differ from this page, they win.
        </p>
        <h2>Prices</h2>
        <p>Prices on this site are in Indian rupees and exclude 18% GST. They may change; signed agreements keep their price for their term.</p>
        <h2>Trademarks</h2>
        <p>
          Platform names such as Shopify, Amazon, Flipkart, Blinkit, Zepto, Instamart, Meta and Google belong to their
          owners and are mentioned only to describe the data sources BuzBanana connects. No endorsement is implied.
        </p>
        <h2>Contact</h2>
        <p>
          <a href={`mailto:${site.email}`}>{site.email}</a>, {site.city}, India.
        </p>
      </div>
    </Container>
  );
}
