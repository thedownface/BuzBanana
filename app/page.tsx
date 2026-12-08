import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { faqSchema, serviceSchema } from "@/lib/schema";
import { sources, stats } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { Container, CtaButton, SectionLabel, SourceNote } from "@/components/ui";
import { DigestPhone } from "@/components/DigestPhone";
import { CmLadder } from "@/components/CmLadder";
import { Marquee } from "@/components/Marquee";
import { Faq } from "@/components/Faq";
import { PricingTable } from "@/components/PricingTable";
import { Scribble } from "@/components/Scribble";
import { ClosingCta } from "@/components/ClosingCta";

export const metadata = buildMetadata({
  title: "BuzBanana · True profit for Indian D2C brands",
  absoluteTitle: true,
  description:
    "See your real contribution margin per order, SKU and channel after RTO, COD fees, marketplace and quick-commerce deductions and ads. A managed P&L for Indian D2C brands, sent to WhatsApp every Monday.",
  path: "/",
});

const screens = [
  {
    n: "A",
    title: "Daily P&L",
    body: "Yesterday's CM1, CM2 and CM3, month-to-date against target. The first thing you open.",
  },
  {
    n: "B",
    title: "Channel P&L",
    body: "Website, Amazon, Flipkart, Blinkit, Zepto and Instamart side by side, after every fee and deduction.",
  },
  {
    n: "C",
    title: "SKU profitability",
    body: "CM2 by SKU with a plain verdict next to each one: kill, fix or scale.",
  },
  {
    n: "D",
    title: "RTO & COD",
    body: "Returns by pincode, courier, campaign, and first versus repeat order. With the rupee cost.",
  },
  {
    n: "E",
    title: "Cohorts",
    body: "Repeat rate and lifetime value measured in CM2, not revenue, by acquisition month and channel.",
  },
];

const steps = [
  {
    day: "Day 0",
    title: "Connect",
    body: "Read-only access to Shopify, Shiprocket, Razorpay, your ad accounts and marketplaces. Quick-commerce reports get forwarded to a private inbox.",
  },
  {
    day: "Days 1–6",
    title: "Reconcile",
    body: "Twelve months of history pulled in. Nothing goes live until revenue matches Shopify and your gateway settlements within ±2%.",
  },
  {
    day: "Days 7–10",
    title: "Deliver",
    body: "Five dashboards, a walkthrough with you and one operator, and the first Monday digest on WhatsApp.",
  },
];

export default function Home() {
  return (
    <>
      <JsonLd data={serviceSchema()} />
      <JsonLd data={faqSchema()} />

      {/* ---------- Hero ---------- */}
      <Container className="hero-fit flex flex-col justify-center py-6 lg:py-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="hero-copy flex flex-col justify-center lg:col-span-7">
            <p className="eyebrow mb-[2.2svh]">For Indian D2C brands doing ₹10–100 Cr</p>
            <h1 className="display hero-title">
              Your ROAS looks great. Your <Scribble>margin</Scribble> doesn&apos;t.
            </h1>
            <p className="lede mt-[3svh] max-w-xl text-muted">
              BuzBanana joins Shopify, Shiprocket, Razorpay, your ads, Amazon, Flipkart and Blinkit into one
              contribution margin P&amp;L, adjusted for RTO. Per order, per SKU, per channel. Every Monday it lands on
              your WhatsApp.
            </p>
            <div className="mt-[4svh] flex flex-wrap items-center gap-x-5 gap-y-3">
              <CtaButton />
              <Link href="/rto-calculator" className="link font-semibold">
                Or work out your RTO cost first
              </Link>
            </div>
            <p className="mt-[2.2svh] text-sm text-muted">Free, 7 days, read-only access. You keep the report either way.</p>
          </div>
          <div className="hero-phone lg:col-span-5">
            <DigestPhone />
          </div>
        </div>
      </Container>

      {/* ---------- 01 The leak ---------- */}
      <Container className="py-16">
        <SectionLabel n="01">The leak</SectionLabel>
        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          <h2 className="display display-md lg:col-span-5">
            Your margin gets spent in places no single tool looks.
          </h2>
          <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:col-span-7">
            <Stat
              big={`${stats.codRto}%`}
              title="of COD orders come back"
              body={`Against ${stats.prepaidRto}% for prepaid. Most dashboards still count them as revenue.`}
              source={sources.clickpost}
              d={0}
            />
            <Stat
              big={`₹${stats.costPerRto}`}
              title="lost on every RTO"
              body="Two-way shipping, COD handling, packaging and stock that comes back damaged."
              source={sources.clickpost}
              d={1}
            />
            <Stat
              big={stats.qcommTake}
              title="of quick-commerce selling price"
              body={`Commission of ${stats.qcommCommission} plus ads, before your product cost. Paid out on settlements you have to untangle.`}
              source={sources.startuptalky}
              d={2}
            />
            <Stat
              big={stats.marketplaceLeak}
              title="of marketplace revenue, gone quietly"
              body="Commission, closing, shipping and return deductions that never get checked against what you were owed."
              source={sources.unicommerce}
              d={3}
            />
          </div>
        </div>
      </Container>

      {/* ---------- 02 The ladder ---------- */}
      <Container className="pt-16">
        <SectionLabel n="02">Where ₹1,000 goes</SectionLabel>
        <h2 className="display display-md mt-10 max-w-[18ch]">Follow one order all the way to the bank.</h2>
      </Container>
      <Container>
        <CmLadder />
      </Container>

      {/* ---------- 03 What you get ---------- */}
      <Container className="py-16">
        <SectionLabel n="03">What you get</SectionLabel>
        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="display display-md">Five screens. One message.</h2>
            <p className="mt-6 text-lg text-muted">
              Not twenty dashboards nobody opens. Five screens that answer the questions you actually ask, plus a
              Monday message with five numbers and one thing to do, in rupees.
            </p>
            <div className="note mt-10 w-fit max-w-xs rotate-[2deg] rounded-sm p-5">
              <p className="font-display text-xl font-extrabold leading-tight">The WhatsApp digest is the part founders actually read.</p>
              <p className="mt-2 text-sm">So it gets the most care.</p>
            </div>
          </div>
          <ol className="lg:col-span-7 lg:col-start-6">
            {screens.map((s, i) => (
              <li
                key={s.n}
                data-reveal
                style={{ "--d": i } as React.CSSProperties}
                className="group grid grid-cols-[3rem_1fr] gap-4 border-t border-rule py-7 last:border-b"
              >
                <span className="num pt-1 text-sm text-muted">{s.n}</span>
                <div>
                  <h3 className="font-display text-3xl font-extrabold tracking-tight transition-colors group-hover:text-muted">
                    {s.title}
                  </h3>
                  <p className="mt-2 max-w-lg text-muted">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>

      <Marquee />

      {/* ---------- 04 How it works ---------- */}
      <Container className="py-20">
        <SectionLabel n="04">How it works</SectionLabel>
        <div className="mt-10 flex flex-wrap items-end justify-between gap-6">
          <h2 className="display display-md max-w-[16ch]">Live in ten working days. Reconciled before you see it.</h2>
          <Link href="/how-it-works" className="link font-semibold">
            The full onboarding plan
          </Link>
        </div>
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.title} data-reveal style={{ "--d": i } as React.CSSProperties}>
              <p className="num text-sm text-muted">{s.day}</p>
              <h3 className="display mt-3 text-[clamp(2.5rem,5vw,4rem)]">{s.title}</h3>
              <p className="mt-4 text-muted">{s.body}</p>
            </div>
          ))}
        </div>
      </Container>

      {/* ---------- 05 Pricing ---------- */}
      <Container className="py-16">
        <SectionLabel n="05">Pricing</SectionLabel>
        <div className="mt-10 flex flex-wrap items-end justify-between gap-6">
          <h2 className="display display-md max-w-[18ch]">Less than one analyst. Plus the pipelines.</h2>
          <Link href="/pricing" className="link font-semibold">
            Compare plans in detail
          </Link>
        </div>
        <div className="mt-12">
          <PricingTable compact />
        </div>
        <p className="mt-4 text-sm text-muted">
          Prices in INR, excluding GST. Monthly in advance. No pricing by GMV or order count, ever.
        </p>
      </Container>

      {/* ---------- 06 Your data ---------- */}
      <Container className="py-16">
        <SectionLabel n="06">Your data</SectionLabel>
        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          <h2 className="display display-md lg:col-span-5">Read-only. Hashed. Deleted when you leave.</h2>
          <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-7">
            {[
              ["No customer PII stored", "Names, phones and emails are hashed or dropped on arrival. The maths only needs pincode and a hashed ID."],
              ["Read-only access", "Every connection is read-only. Nothing can change an order, an ad or a price."],
              ["DPDP-ready contracts", "A data processing agreement with the security clauses the DPDP Rules expect, from client one."],
              ["Deleted in 30 days", "If you leave, your data goes. The dashboards and models built for you are yours to keep."],
            ].map(([t, b], i) => (
              <li key={t} data-reveal style={{ "--d": i } as React.CSSProperties}>
                <h3 className="text-lg font-bold">{t}</h3>
                <p className="mt-2 text-muted">{b}</p>
              </li>
            ))}
          </ul>
        </div>
        <Link href="/security" className="link mt-10 inline-block font-semibold">
          How your data is handled
        </Link>
      </Container>

      {/* ---------- FAQ ---------- */}
      <Container className="py-16">
        <SectionLabel n="07">Fair questions</SectionLabel>
        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          <h2 className="display display-md lg:col-span-4">Things founders ask first.</h2>
          <div className="lg:col-span-8">
            <Faq />
          </div>
        </div>
      </Container>

      <ClosingCta />
    </>
  );
}

function Stat({
  big,
  title,
  body,
  source,
  d,
}: {
  big: string;
  title: string;
  body: string;
  source: { label: string; href: string };
  d: number;
}) {
  return (
    <div data-reveal style={{ "--d": d } as React.CSSProperties} className="border-t border-rule pt-5">
      <p className="num text-[clamp(3rem,6vw,4.5rem)] font-bold leading-none">{big}</p>
      <h3 className="mt-3 text-lg font-bold">{title}</h3>
      <p className="mt-2 text-muted">{body}</p>
      <SourceNote source={source} className="mt-3" />
    </div>
  );
}
