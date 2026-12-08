import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { Container, CtaButton, SectionLabel } from "@/components/ui";

export const metadata = buildMetadata({
  title: "About BuzBanana",
  description:
    "BuzBanana is a Bengaluru-based managed analytics service that gives Indian D2C founders one trusted profit number, reconciled across every channel they sell on.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <Container className="pb-16 pt-14 sm:pt-20">
        <p className="eyebrow mb-6">About · {site.city}</p>
        <h1 className="display display-lg max-w-[15ch]">Plenty of dashboards. No number you can trust.</h1>
      </Container>

      <Container>
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="space-y-6 text-lg leading-relaxed lg:col-span-7">
            <p>
              Indian D2C brands sell on their own site, two marketplaces, three quick-commerce apps and sometimes a few
              shelves. Each one reports in its own format, settles on its own schedule and takes its cut in its own
              way. COD orders come back a third of the time. Ads look profitable in one tab and the bank balance says
              otherwise in another.
            </p>
            <p>
              Most founders can tell you yesterday&apos;s revenue. Very few can tell you
              yesterday&apos;s contribution margin per delivered order, by channel, without a day in a spreadsheet.
              That&apos;s the gap BuzBanana fills.
            </p>
            <p>
              I&apos;m {site.founder.name}, a data engineer in {site.city}. I build the pipelines that join your
              Shopify, courier, payment gateway, ads, marketplace and quick-commerce data, reconcile them against what
              actually reached your bank, and turn the result into five screens and one Monday WhatsApp message.
            </p>
            <p>
              It&apos;s deliberately a service, not another self-serve app. The hard part of D2C profit isn&apos;t a
              chart; it&apos;s the reconciliation logic: consignment against wholesale settlements, ad deductions
              netted out of payouts, fill-rate penalties, COD remittances that arrive ten days late. Someone has to own
              that, and keep owning it when a platform changes its report format.
            </p>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="note rotate-[1.5deg] rounded-sm p-7">
              <p className="font-display text-2xl font-extrabold leading-tight">Why &quot;BuzBanana&quot;?</p>
              <p className="mt-3">
                Because a finance tool doesn&apos;t have to sound like one. And because you should be able to remember
                who sends you that Monday message.
              </p>
            </div>
          </aside>
        </div>
      </Container>

      <Container className="py-20">
        <SectionLabel>What I believe</SectionLabel>
        <ul className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-3">
          {[
            ["Reconciled or it doesn't ship", "If revenue doesn't match Shopify and the bank within ±2%, you don't see the dashboard yet."],
            ["Rupees, not ratios", "Every insight comes with what it's worth. If the decisions log is empty, the fee isn't earned."],
            ["Your data stays yours", "Read-only access, no customer PII stored, everything handed over or deleted when you leave."],
          ].map(([t, b], i) => (
            <li key={t} data-reveal style={{ "--d": i } as React.CSSProperties}>
              <h2 className="font-display text-2xl font-extrabold leading-tight">{t}</h2>
              <p className="mt-3 text-muted">{b}</p>
            </li>
          ))}
        </ul>
        <div className="mt-16">
          <CtaButton />
        </div>
      </Container>
    </>
  );
}
