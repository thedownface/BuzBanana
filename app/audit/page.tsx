import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Container, SectionLabel } from "@/components/ui";
import { AuditForm } from "@/components/AuditForm";

export const metadata = buildMetadata({
  title: "Free Margin Leak Audit for D2C brands",
  description:
    "A free audit of your D2C margins from read-only data: true CM1, CM2 and CM3 per delivered order, COD vs prepaid, your worst RTO pincodes and your least profitable SKUs.",
  path: "/audit",
});

const youGive = [
  "View-only access to your online store (Shopify, WooCommerce or similar)",
  "A view-only login for your courier or shipping partner",
  "Your ad spend: view access to Meta and Google, or just a download",
  "Optional: what each product costs you. Without it, I'll estimate and flag it.",
];

const youGet = [
  ["What you really make per order", "after product cost, shipping, returns and ads, across your recent orders"],
  ["Cash on delivery vs prepaid", "which one actually makes you money, side by side"],
  ["Your worst areas for returns", "by pincode, and what they cost you"],
  ["Your least profitable products", "after shipping, returns and ads"],
  ["What to fix first", "each with an estimated ₹ impact"],
];

export default function AuditPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Margin Leak Audit", path: "/audit" },
        ])}
      />
      <Container className="pb-10 pt-14 sm:pt-20">
        <p className="eyebrow mb-6">Margin Leak Audit · free · read-only</p>
        <h1 className="display display-lg max-w-[13ch]">See where your margin actually goes.</h1>
        <p className="lede mt-8 max-w-2xl text-muted">
          Give me read-only access for a short while. You get a clear report with your real contribution margin and
          the changes worth the most money. No pitch call unless you want one.
        </p>
      </Container>

      <Container className="py-12">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="space-y-14 lg:col-span-5">
            <section>
              <SectionLabel n="A">You get</SectionLabel>
              <ol className="mt-6 space-y-5">
                {youGet.map(([t, b], i) => (
                  <li key={t} className="grid grid-cols-[2rem_1fr] gap-3">
                    <span className="num text-muted">{i + 1}.</span>
                    <p>
                      <strong>{t}</strong> <span className="text-muted">{b}</span>
                    </p>
                  </li>
                ))}
              </ol>
            </section>

            <section>
              <SectionLabel n="B">You give</SectionLabel>
              <ul className="mt-6 space-y-3 text-muted">
                {youGive.map((g) => (
                  <li key={g} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-fg" />
                    {g}
                  </li>
                ))}
              </ul>
            </section>

            <section className="note rounded-sm p-6">
              <p className="font-serif text-xl">Your data, plainly</p>
              <p className="mt-2 text-sm leading-relaxed">
                Everything is encrypted. Customer names, phone numbers and emails are never stored. If you don&apos;t
                continue, everything is deleted after 30 days. NDA on request.{" "}
                <Link href="/security" className="font-bold underline underline-offset-2">
                  Details
                </Link>
              </p>
            </section>
          </div>

          <section className="lg:col-span-6 lg:col-start-7" aria-labelledby="form-title">
            <div className="card rounded-3xl p-6 sm:p-10">
              <h2 id="form-title" className="font-serif text-3xl">
                Claim a slot
              </h2>
              <p className="mt-2 text-muted">Best fit: growing brands selling online, especially with a good share of cash-on-delivery orders.</p>
              <div className="relative mt-8">
                <AuditForm />
              </div>
            </div>
          </section>
        </div>
      </Container>
    </>
  );
}
