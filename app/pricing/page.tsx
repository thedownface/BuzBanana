import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Container, PageHero, SectionLabel } from "@/components/ui";
import { PricingTable } from "@/components/PricingTable";
import { Faq } from "@/components/Faq";
import { ClosingCta } from "@/components/ClosingCta";

export const metadata = buildMetadata({
  title: "Pricing: managed D2C profit analytics in INR",
  description:
    "BuzBanana plans start at ₹30,000 a month. A paid 3–4 week pilot, Profit Pulse, Omnichannel P&L and CFO Pack. Priced in rupees, never by GMV or order count.",
  path: "/pricing",
});

const rules = [
  ["Billed monthly, in advance", "Quarterly prepay gets 10% off."],
  ["Three-month minimum after the pilot", "Enough time for the numbers to change a decision."],
  ["Setup fees cover onboarding", "Backfill, reconciliation and the walkthrough. Paid once."],
  ["Never priced on GMV or orders", "Your bill doesn't go up because you had a good Diwali."],
  ["Pilot fee credited", "If you continue after the pilot, it comes off month one."],
  ["Five-times rule", "If the audit doesn't show recoverable margin worth five times the fee, don't buy."],
];

const pricingFaqs = [
  {
    q: "Why not just buy a US profit tool?",
    a: "Most are priced in dollars, jump with order volume and don't know what COD, RTO, Flipkart settlements or Blinkit payment advices are. They're built for a different market.",
  },
  {
    q: "What does an analyst cost in comparison?",
    a: "A junior ecommerce analyst in India costs roughly ₹35,000 a month before tools, and usually can't build the data pipelines. BuzBanana is the pipelines, the models and the reporting, maintained.",
  },
  {
    q: "Can we start smaller?",
    a: "Yes. The free audit costs nothing, and the paid pilot is a fixed 3–4 week engagement with written success criteria. You decide on a retainer only after you've seen it work on your own data.",
  },
  {
    q: "Do prices include GST?",
    a: "No. Add 18% GST. You'll get a proper GST invoice, so if you're registered you can claim the input credit.",
  },
];

export default function PricingPage() {
  return (
    <>
      <JsonLd data={serviceSchema()} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Pricing", path: "/pricing" },
        ])}
      />
      <PageHero eyebrow="Pricing · INR · excl. GST" title="Priced like a person, not a percentage.">
        Start with a free audit. Then a short paid pilot on your own data. Only then a monthly plan, and only if the
        numbers earned it.
      </PageHero>

      <Container className="py-8">
        <PricingTable />
      </Container>

      <Container className="py-20">
        <SectionLabel>House rules</SectionLabel>
        <dl className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {rules.map(([t, b], i) => (
            <div key={t} data-reveal style={{ "--d": i } as React.CSSProperties}>
              <dt className="font-display text-2xl font-extrabold leading-tight">{t}</dt>
              <dd className="mt-2 text-muted">{b}</dd>
            </div>
          ))}
        </dl>
      </Container>

      <Container className="pb-20">
        <SectionLabel>Pricing questions</SectionLabel>
        <div className="mt-8">
          <Faq items={pricingFaqs} />
        </div>
      </Container>

      <ClosingCta />
    </>
  );
}
