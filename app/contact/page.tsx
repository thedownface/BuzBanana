import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { callHref, callIsExternal, site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { Container, SectionLabel } from "@/components/ui";
import { AuditForm } from "@/components/AuditForm";

export const metadata = buildMetadata({
  title: "Book a call: get a custom profit analytics plan",
  description:
    "Talk to BuzBanana about your D2C brand's margins. Tell us where you sell and what you use, and get a plan and quote built around your business.",
  path: "/contact",
});

const covers = [
  ["Where you sell", "Your website, marketplaces, quick-commerce apps, offline. Whatever mix you have."],
  ["What's bothering you", "Returns, ad costs, payouts that don't add up, or simply not knowing what you made."],
  ["What you'd get", "Which screens and updates make sense for you, and how quickly we can get you there."],
  ["A plan and a quote", "Sent to you after the call, built around your brand. No obligation."],
];

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Book a call", path: "/contact" },
        ])}
      />
      <Container className="pb-10 pt-14 sm:pt-20">
        <p className="eyebrow mb-6">Book a call · no obligation</p>
        <h1 className="display display-lg max-w-[14ch]">Let&apos;s talk about your margins.</h1>
        <p className="lede mt-8 max-w-2xl text-muted">
          Every brand sells differently, so every plan is built around yours. Tell us a little about your business and
          we&apos;ll set up a short call, then send you a plan and a quote that fits.
        </p>
        {callIsExternal && (
          <a href={callHref} target="_blank" rel="noopener" className="btn btn-primary mt-10">
            Pick a time on the calendar <span className="arrow" aria-hidden="true">→</span>
          </a>
        )}
      </Container>

      <Container className="py-12">
        <div className="grid gap-16 lg:grid-cols-12">
          <section className="lg:col-span-5">
            <SectionLabel>What we&apos;ll cover</SectionLabel>
            <dl className="mt-6 space-y-6">
              {covers.map(([t, b]) => (
                <div key={t}>
                  <dt className="text-lg font-bold">{t}</dt>
                  <dd className="mt-1 text-muted">{b}</dd>
                </div>
              ))}
            </dl>
            <div className="card mt-10 rounded-3xl p-6">
              <p className="eyebrow">Talk to us directly</p>
              <ul className="mt-4 space-y-3">
                <li>
                  <a href={`mailto:${site.email}`} className="link text-lg text-fg">
                    {site.email}
                  </a>
                </li>
                {site.phones.map((p) => (
                  <li key={p.tel} className="flex flex-wrap items-baseline gap-x-4">
                    <a href={`tel:${p.tel}`} className="link text-lg text-fg">
                      {p.label}
                    </a>
                    <a
                      href={`https://wa.me/${p.tel.replace("+", "")}`}
                      target="_blank"
                      rel="noopener"
                      className="text-sm text-muted transition-colors hover:text-accent"
                    >
                      WhatsApp →
                    </a>
                  </li>
                ))}
              </ul>
              <ul className="mt-5 space-y-1.5 border-t border-rule pt-5 text-sm text-muted">
                {site.team.map((m) => (
                  <li key={m.email}>
                    {m.name} ·{" "}
                    <a href={`mailto:${m.email}`} className="link text-fg">
                      {m.email}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-8 text-muted">
              Want to see your numbers first?{" "}
              <Link href="/audit" className="link text-fg">
                Start with a free margin audit
              </Link>
              .
            </p>
          </section>

          <section className="lg:col-span-6 lg:col-start-7" aria-labelledby="call-form-title">
            <div className="card rounded-3xl p-6 sm:p-10">
              <h2 id="call-form-title" className="font-serif text-3xl">
                Request a call
              </h2>
              <p className="mt-2 text-muted">We reply within one working day.</p>
              <div className="relative mt-8">
                <AuditForm intent="call" />
              </div>
            </div>
          </section>
        </div>
      </Container>
    </>
  );
}
