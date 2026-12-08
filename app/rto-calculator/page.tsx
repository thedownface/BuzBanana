import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, calculatorSchema } from "@/lib/schema";
import { sources, stats } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { Container, PageHero, SectionLabel, SourceNote } from "@/components/ui";
import { RtoCalculator } from "@/components/RtoCalculator";
import { ClosingCta } from "@/components/ClosingCta";
import { Faq } from "@/components/Faq";

export const metadata = buildMetadata({
  title: "COD RTO cost calculator for Indian D2C brands",
  description:
    "Free calculator: work out what return-to-origin (RTO) on cash-on-delivery orders costs your D2C brand per month and per year, and what each 1-point cut in RTO is worth.",
  path: "/rto-calculator",
});

const rtoFaqs = [
  {
    q: "What is RTO in ecommerce?",
    a: "RTO, or return to origin, is an order that ships but never gets delivered and comes back to your warehouse. The customer refused it, wasn't reachable, or gave a bad address. In India it happens mostly on cash-on-delivery orders.",
  },
  {
    q: "What is a normal COD RTO rate in India?",
    a: `ClickPost's FY2026 D2C network data puts COD RTO at ${stats.codRto}% against ${stats.prepaidRto}% for prepaid orders. By category it runs ${stats.fashionCodRto} in fashion and ${stats.healthCodRto} in health and wellness.`,
  },
  {
    q: "How much does one RTO cost?",
    a: `A loaded cost of around ₹${stats.costPerRto} is a common working figure: forward shipping, return shipping, COD handling, packaging and some stock that comes back unsellable. Your number depends on your courier rates and product weight.`,
  },
  {
    q: "How do I reduce COD RTO?",
    a: "Find the pincodes, couriers and campaigns where it concentrates, then act there: turn off COD in the worst pincodes, add a small COD fee, confirm COD orders on WhatsApp before shipping, and nudge first-time buyers to prepaid. Repeat customers return far less, so cohort data matters.",
  },
];

export default function RtoCalculatorPage() {
  return (
    <>
      <JsonLd data={calculatorSchema()} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "RTO calculator", path: "/rto-calculator" },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: rtoFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />

      <PageHero eyebrow="Free tool · COD RTO cost calculator" title="What is RTO really costing you?">
        Move the sliders to match your brand. The defaults are a ₹14 Cr-a-year brand with 60% COD. Nothing you type
        here leaves your browser.
      </PageHero>

      <Container className="pb-8">
        <RtoCalculator />
        <SourceNote source={sources.clickpost} className="mt-4" />
      </Container>

      <Container className="py-20">
        <SectionLabel>How to read this</SectionLabel>
        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          <h2 className="display display-md lg:col-span-5">The number most P&amp;Ls hide inside &quot;shipping&quot;.</h2>
          <div className="space-y-5 text-lg text-muted lg:col-span-7">
            <p>
              On a ₹100 Cr GMV brand, every single percentage point of RTO is worth roughly{" "}
              <strong className="text-fg">₹29 lakh a year</strong> at ₹{stats.costPerRto} per return. Most brands only
              see it as a slightly bigger courier bill.
            </p>
            <p>
              RTO also isn&apos;t evenly spread. First orders come back about {stats.firstOrderRto}% of the time on
              COD; by a customer&apos;s sixth to tenth order it falls to about {stats.repeatOrderRto}%. A handful of
              pincodes and one or two campaigns usually account for most of the damage.
            </p>
            <p>
              The calculator gives you the size of the problem. The{" "}
              <Link href="/audit" className="link text-fg">
                free Margin Leak Audit
              </Link>{" "}
              tells you where it is: your ten worst pincodes, the couriers and campaigns behind them, and what fixing
              them is worth. For the full method, read{" "}
              <Link href="/blog/what-cod-rto-really-costs" className="link text-fg">
                what COD RTO really costs a D2C brand
              </Link>
              .
            </p>
          </div>
        </div>
      </Container>

      <Container className="pb-20">
        <SectionLabel>RTO questions</SectionLabel>
        <div className="mt-8">
          <Faq items={rtoFaqs} />
        </div>
      </Container>

      <ClosingCta />
    </>
  );
}
