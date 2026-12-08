import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Container, PageHero, SectionLabel } from "@/components/ui";
import { ClosingCta } from "@/components/ClosingCta";

export const metadata = buildMetadata({
  title: "How it works: from data access to a reconciled D2C P&L in 10 days",
  description:
    "How BuzBanana connects Shopify, Shiprocket, Razorpay, Meta, Google, Amazon, Flipkart and quick-commerce reports into a contribution margin P&L reconciled within ±2%, in ten working days.",
  path: "/how-it-works",
});

const timeline = [
  {
    day: "Day 0",
    title: "Kickoff and access",
    body: "A 30-minute call and one checklist: a Shopify custom-app token, Meta and Google view access, a Shiprocket API user, a read-only Razorpay key, Amazon and Flipkart authorisation, your COGS sheet, and forwarding for quick-commerce reports.",
  },
  {
    day: "Days 1–3",
    title: "Backfill",
    body: "Twelve months of orders, refunds, shipments, settlements and ad spend are pulled in and modelled into the margin ladder.",
  },
  {
    day: "Days 4–6",
    title: "Reconciliation gate",
    body: "Revenue has to match Shopify and your gateway settlements within ±2%, and RTO has to match Shiprocket. If it doesn't, nothing ships until it does.",
  },
  {
    day: "Days 7–8",
    title: "Dashboards and walkthrough",
    body: "The five screens go live. A 45-minute walkthrough with you and the person who'll use them day to day.",
  },
  {
    day: "Days 9–10",
    title: "First digest",
    body: "The first Monday WhatsApp message. We agree the three numbers you'll watch every week.",
  },
];

const sourcesTable = [
  ["Shopify", "Admin API, bulk backfill", "Orders, refunds, discounts, line items"],
  ["Shiprocket", "API user, panel exports", "Shipments, RTO, NDR, COD remittance"],
  ["Razorpay / Cashfree", "Settlement recon API", "Per-transaction fees, tax, UTR"],
  ["Meta & Google Ads", "Your own access, read-only", "Spend by campaign, ad set and day"],
  ["Amazon", "SP-API", "Orders, settlement reports, fees"],
  ["Flipkart", "Seller API, report exports", "Orders, returns, settlement deductions"],
  ["Blinkit · Zepto · Instamart", "Forwarded POs, sales reports, payment advices", "Sell-through, payouts, ad deductions, penalties"],
  ["Unicommerce", "Export jobs", "Inventory and multi-channel orders"],
  ["Tally", "On request (CFO Pack)", "Ledger sync for the monthly close"],
];

const metrics = [
  "Booked vs delivered net revenue, after discounts, GST, cancellations, RTO and returns",
  "CM1, CM2 and CM3 per order, per SKU and per channel, per day",
  "MER and blended CAC",
  "POAS: contribution profit from ad-attributed orders divided by ad spend",
  "COD vs prepaid: RTO rate, CM2 per order and repeat rate",
  "RTO by pincode, courier and city tier",
  "Cohort repeat rate and CM2 lifetime value",
  "Payment-gateway fee reconciliation",
  "Marketplace settlements against expected fees",
  "Inventory days by SKU",
];

export default function HowItWorks() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "How it works", path: "/how-it-works" },
        ])}
      />
      <PageHero eyebrow="How it works" title="Ten days from access to a number you trust.">
        BuzBanana is a managed service. Your data lands in your own warehouse, gets reconciled against what actually
        hit your bank, and comes back as five screens and one Monday message.
      </PageHero>

      <Container className="py-12">
        <SectionLabel n="01">The first ten days</SectionLabel>
        <ol className="mt-10">
          {timeline.map((t, i) => (
            <li
              key={t.title}
              data-reveal
              style={{ "--d": i } as React.CSSProperties}
              className="grid gap-4 border-t border-rule py-8 md:grid-cols-12"
            >
              <p className="num text-muted md:col-span-2">{t.day}</p>
              <h2 className="font-display text-3xl font-extrabold tracking-tight md:col-span-4">{t.title}</h2>
              <p className="text-muted md:col-span-6">{t.body}</p>
            </li>
          ))}
        </ol>
      </Container>

      <Container className="py-16">
        <SectionLabel n="02">Where the data comes from</SectionLabel>
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="display display-md">Approvals are the slow part. Not code.</h2>
            <p className="mt-6 text-muted">
              Quick-commerce apps have no public seller API, so their reports come in as files: you forward them, the
              parsers do the rest. That settlement logic, consignment against wholesale, ad deductions netted from
              payouts and fill-rate penalties, is the tedious part nobody else wants to do.
            </p>
          </div>
          <div className="overflow-x-auto lg:col-span-8">
            <table className="w-full min-w-[560px] text-left">
              <thead>
                <tr className="eyebrow">
                  <th className="pb-3 font-normal">Source</th>
                  <th className="pb-3 font-normal">How</th>
                  <th className="pb-3 font-normal">What it gives</th>
                </tr>
              </thead>
              <tbody>
                {sourcesTable.map(([s, how, what]) => (
                  <tr key={s} className="border-t border-rule align-top">
                    <td className="py-4 pr-4 font-bold">{s}</td>
                    <td className="py-4 pr-4 text-muted">{how}</td>
                    <td className="py-4 text-muted">{what}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Container>

      <Container className="py-16">
        <SectionLabel n="03">What gets measured</SectionLabel>
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <h2 className="display display-md lg:col-span-4">Margin, not vanity.</h2>
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
            {metrics.map((m) => (
              <li key={m} className="border-t border-rule py-4">
                {m}
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <Container className="py-16">
        <SectionLabel n="04">After onboarding</SectionLabel>
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          {[
            ["Monday digest", "Five numbers and one thing to do, in rupees, on WhatsApp at 7 am."],
            ["Monthly decisions log", "Every action taken from the data and what it was worth. If the log is empty, you should question the fee."],
            ["Monthly review", "Thirty minutes on what moved, what broke, and what to look at next."],
          ].map(([t, b]) => (
            <div key={t}>
              <h3 className="font-display text-2xl font-extrabold">{t}</h3>
              <p className="mt-2 text-muted">{b}</p>
            </div>
          ))}
        </div>
      </Container>

      <ClosingCta />
    </>
  );
}
