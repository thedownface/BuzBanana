import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Container, PageHero, SectionLabel } from "@/components/ui";
import { ClosingCta } from "@/components/ClosingCta";

export const metadata = buildMetadata({
  title: "How it works: real profit per order, no new tools",
  description:
    "How BuzBanana uses the tools you already use, from store and courier to marketplaces and ads, to show your real profit per order. Every number cross-checked.",
  path: "/how-it-works",
});

const timeline = [
  {
    day: "Step 1",
    title: "A quick call",
    you: "Tell us where you sell and which tools you use.",
    body: "We send one short checklist of view-only logins: your online store, your courier, your payment gateway, your ad accounts and any marketplaces. It takes your team very little time, and it's done once.",
  },
  {
    day: "Step 2",
    title: "We gather your history",
    you: "Nothing. No exports, no spreadsheets.",
    body: "We bring in whatever history you have: orders, returns, courier bills, payouts and ad spend, lined up order by order. Only a few weeks of sales? That's enough to start. Haven't launched yet? We set everything up before your first order, so your numbers are right from day one.",
  },
  {
    day: "Step 3",
    title: "We cross-check every number",
    you: "Nothing, unless we have a question.",
    body: "Orders, returns, stock and payouts have to line up with what your store, courier and marketplaces actually show. If something doesn't add up, say 40 units sold but only 32 left the warehouse, we find out why before you see a single chart.",
  },
  {
    day: "Step 4",
    title: "We walk you through it",
    you: "A short session, with whoever runs your ops or finance.",
    body: "We show you where you're making money, where you're quietly losing it, and what to do about it first.",
  },
  {
    day: "Step 5",
    title: "Your first profit update",
    you: "Tell us how and when you want your numbers.",
    body: "Your numbers reach you the way you already like to work: a live dashboard you can open any time, a summary by email or WhatsApp, or a ready-made report for your team meeting. Every number can be traced back to the orders behind it, so you can check anything yourself.",
  },
];

const worksWith = [
  {
    title: "Where you sell",
    examples: "Your own website (Shopify, WooCommerce or custom-built), Amazon, Flipkart, Myntra, Nykaa, and quick-commerce apps like Blinkit, Zepto and Instamart.",
  },
  {
    title: "How orders reach customers",
    examples: "Your courier or shipping partner, like Shiprocket, Delhivery or an in-house team. This is where returned and undelivered orders show up.",
  },
  {
    title: "How you get paid",
    examples: "Your payment gateway (Razorpay, Cashfree, PayU and others), cash-on-delivery remittances, and marketplace payouts.",
  },
  {
    title: "Where you spend on growth",
    examples: "Meta and Google ads, ads inside marketplaces and quick-commerce apps, influencer and agency invoices.",
  },
  {
    title: "What your products cost",
    examples: "A simple sheet with what each product costs you to make or buy. If your accountant uses Tally, we can tie into that too.",
  },
];

const questions = [
  "What did we actually make last week, after every cost?",
  "Which products make money, and which ones only look like they do?",
  "Is Amazon, quick commerce or our own website really our most profitable channel?",
  "How much are cash-on-delivery returns costing us, and in which cities?",
  "Are our ads bringing in profit, or just orders?",
  "Did the marketplaces and quick-commerce apps pay us everything they owe?",
  "Do customers come back, and how much is a repeat customer really worth?",
  "How many days of stock do we have left, product by product?",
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
      <PageHero eyebrow="How it works" title="From scattered data to a profit number you can trust.">
        You don&apos;t change any tools or hire anyone. BuzBanana works with what you already use, cross-checks your
        sales, returns and stock, and tells you what you really made, on a dashboard, by email or on WhatsApp.
      </PageHero>

      <Container className="py-12">
        <SectionLabel n="01">Getting started</SectionLabel>
        <ol className="mt-10">
          {timeline.map((t, i) => (
            <li
              key={t.title}
              data-reveal
              style={{ "--d": i } as React.CSSProperties}
              className="grid gap-4 border-t border-rule py-8 md:grid-cols-12"
            >
              <p className="num text-muted md:col-span-2">{t.day}</p>
              <h2 className="font-serif text-3xl md:col-span-4">{t.title}</h2>
              <div className="md:col-span-6">
                <p className="text-lg text-muted">{t.body}</p>
                <p className="mt-3 text-sm">
                  <span className="mr-2 rounded-full bg-banana px-2.5 py-0.5 font-bold text-on-banana">Your part</span>
                  {t.you}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>

      <Container className="py-16">
        <SectionLabel n="02">Works with what you already use</SectionLabel>
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="display display-md">No new software. No switching.</h2>
            <p className="mt-6 text-lg text-muted">
              The names below are only examples. If a tool lets you download a report, it works. Some apps, like Blinkit,
              only send reports by email; your team just forwards them and we do the rest.
            </p>
          </div>
          <ul className="lg:col-span-8">
            {worksWith.map((w, i) => (
              <li
                key={w.title}
                data-reveal
                style={{ "--d": i } as React.CSSProperties}
                className="grid gap-2 border-t border-rule py-6 sm:grid-cols-[14rem_1fr] sm:gap-8"
              >
                <h3 className="text-lg font-bold">{w.title}</h3>
                <p className="text-muted">{w.examples}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <Container className="py-16">
        <SectionLabel n="03">What you&apos;ll finally know</SectionLabel>
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <h2 className="display display-md lg:col-span-4">Questions you can answer in a minute.</h2>
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
            {questions.map((q) => (
              <li key={q} className="border-t border-rule py-4 text-lg">
                {q}
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <Container className="py-16">
        <SectionLabel n="04">Once you&apos;re live</SectionLabel>
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          {[
            ["Your regular update", "Your real profit, sales, returns, ad spend and margin by channel and product, with a clear next step. By email, WhatsApp or a live dashboard, daily or weekly, whichever suits you."],
            ["Every month", "A short note of what you changed because of the numbers, and what each change was worth. If that page is empty, question the fee."],
            ["A monthly chat", "A short conversation on what moved, what needs fixing, and what to look at next."],
          ].map(([t, b]) => (
            <div key={t}>
              <h3 className="font-serif text-2xl">{t}</h3>
              <p className="mt-2 text-muted">{b}</p>
            </div>
          ))}
        </div>
      </Container>

      <ClosingCta />
    </>
  );
}
