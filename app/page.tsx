import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { faqSchema, serviceSchema } from "@/lib/schema";
import { callHref, sources, stats } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { Container, CtaButton, SectionHead, SectionLabel, SourceNote } from "@/components/ui";
import { DashboardPreview } from "@/components/DashboardPreview";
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
    "Your real contribution margin per order, SKU and channel, after RTO, COD fees, marketplace and quick-commerce deductions and ads. Managed profit analytics for D2C brands.",
  path: "/",
});

const steps = [
  {
    title: "Connect",
    body: "View-only access to the tools you already use: your online store, courier, payment gateway and ad accounts. Marketplace and quick-commerce reports can simply be forwarded by email.",
  },
  {
    title: "Check",
    body: "We bring in your sales history and cross-check orders, returns and stock across every channel. If something doesn't add up, we fix it before you see it.",
  },
  {
    title: "Deliver",
    body: "Clear screens, a walkthrough for you and your team, and your first profit update, delivered the way you prefer.",
  },
];

const trust = [
  {
    t: "Your customers stay private",
    b: "Names, phone numbers and emails are scrambled or dropped the moment they arrive. The maths only needs a pincode.",
    icon: "M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z",
  },
  {
    t: "View-only access",
    b: "Every connection is view-only. Nothing can change an order, an ad or a price.",
    icon: "M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12zm10 3a3 3 0 100-6 3 3 0 000 6z",
  },
  {
    t: "Ready for India's data law",
    b: "A proper data agreement that meets the DPDP Act, India's data protection law, signed before we start.",
    icon: "M7 3h7l5 5v13H7V3zm7 0v5h5M10 13h6M10 17h6",
  },
  {
    t: "Deleted when you leave",
    b: "If you leave, your data goes. The dashboards and models built for you are yours to keep.",
    icon: "M4 7h16M9 7V4h6v3m-8 0l1 13h8l1-13",
  },
];

export default function Home() {
  return (
    <>
      <JsonLd data={serviceSchema()} />
      <JsonLd data={faqSchema()} />

      {/* ---------- Hero ---------- */}
      <section className="aurora relative overflow-hidden">
        <div aria-hidden="true" className="grid-lines absolute inset-0" />
        <Container className="hero-fit relative flex flex-col justify-center py-8 lg:py-10">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="hero-copy flex flex-col justify-center lg:col-span-6">
              <SectionLabel>Profit analytics for growing D2C brands</SectionLabel>
              <h1 className="display hero-title metal mt-[2.6svh]">
                Your ROAS looks great. Your <Scribble><em>margin</em></Scribble> doesn&apos;t.
              </h1>
              <p className="lede mt-[3svh] max-w-xl text-muted">
                BuzBanana shows what you really earn on every order, after returns, courier costs, marketplace fees and
                ads. Across your website, marketplaces and quick-commerce apps, on a live dashboard or a short update by
                email or WhatsApp.
              </p>
              <div className="mt-[4svh] flex flex-wrap items-center gap-3">
                <CtaButton>Get a free margin audit</CtaButton>
                <CtaButton href={callHref} variant="ghost">
                  Book a call
                </CtaButton>
              </div>
              <p className="mt-[2.4svh] flex items-center gap-2 text-sm text-muted">
                <svg viewBox="0 0 16 16" className="h-4 w-4 text-accent" aria-hidden="true">
                  <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Free, view-only access. You keep the report either way.
              </p>
            </div>
            <div className="hero-visual pb-10 lg:col-span-6 lg:pb-0">
              <DashboardPreview />
            </div>
          </div>
        </Container>
      </section>

      <Marquee />

      {/* ---------- The leak ---------- */}
      <Container className="py-20 sm:py-28">
        <SectionHead kicker="The leak" title={<>Your margin gets spent where <em>no single tool</em> looks.</>} align="center">
          Four places profit quietly disappears between the sale and your bank account.
        </SectionHead>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Stat
            big={`${stats.codRto}%`}
            title="of cash-on-delivery orders come back"
            body={`Against ${stats.prepaidRto}% for prepaid. Most dashboards still count them as sales.`}
            source={sources.clickpost}
            d={0}
          />
          <Stat
            big={`₹${stats.costPerRto}`}
            title="lost on every order that comes back"
            body="Shipping both ways, cash-handling fees, packaging, and stock that returns damaged."
            source={sources.clickpost}
            d={1}
          />
          <Stat
            big={stats.qcommTake}
            title="of the shelf price on quick-commerce apps"
            body={`Commission of ${stats.qcommCommission} plus ads, before your product cost.`}
            source={sources.startuptalky}
            d={2}
          />
          <Stat
            big={stats.marketplaceLeak}
            title="of marketplace sales, gone quietly"
            body="Fees and deductions on every payout that nobody checks against what you were owed."
            source={sources.unicommerce}
            d={3}
          />
        </div>
      </Container>

      {/* ---------- The ladder ---------- */}
      <section className="bg-surface pt-20 sm:pt-28">
        <Container>
          <SectionHead kicker="Where ₹1,000 goes" title={<>Follow one order <em>all the way</em> to the bank.</>}>
            Scroll to watch an ordinary order lose its margin, one cost at a time.
          </SectionHead>
        </Container>
        <Container>
          <CmLadder />
        </Container>
      </section>

      {/* ---------- What you get: bento ---------- */}
      <Container className="py-20 sm:py-28">
        <SectionHead kicker="What you get" title={<>Clear screens. <em>One short update.</em></>} align="center">
          Not endless dashboards nobody opens. A few clear screens that answer the questions you actually ask.
        </SectionHead>

        <div className="mt-14 grid gap-4 lg:grid-cols-3 lg:grid-rows-[auto_auto]">
          <Tile title="Daily profit" body="What you actually made yesterday after every cost, and how the month is tracking." d={0}>
            <div className="flex items-end justify-between">
              <p className="display text-5xl">₹1.9L</p>
              <span className="chip text-accent">▲ 12% vs last week</span>
            </div>
          </Tile>

          <Tile title="Profit by channel" body="Your website, marketplaces and quick-commerce apps side by side, after each one takes its cut." d={1}>
            <div className="space-y-2">
              {[
                ["Website", 82, "bg-accent"],
                ["Amazon", 56, "bg-accent/60"],
                ["Blinkit", 28, "bg-gold"],
              ].map(([n, w, c]) => (
                <div key={n as string} className="flex items-center gap-3 text-sm">
                  <span className="w-16 text-muted">{n}</span>
                  <span className="h-2 flex-1 rounded-full bg-surface">
                    <span className={`block h-full rounded-full ${c}`} style={{ width: `${w}%` }} />
                  </span>
                </div>
              ))}
            </div>
          </Tile>

          {/* Tall tile: the update, as a phone */}
          <div
            data-reveal
            style={{ "--d": 2 } as React.CSSProperties}
            className="aurora aurora-soft card relative flex flex-col overflow-hidden p-7 lg:row-span-2"
          >
            <h3 className="text-xl font-semibold">Your profit update</h3>
            <p className="mt-2 text-muted">
              The short version, wherever you&apos;ll see it: email, WhatsApp or your dashboard. Daily or weekly.
            </p>
            <div className="mt-8 flex flex-1 items-end justify-center">
              <div className="w-full max-w-[300px] [zoom:0.86]">
                <DigestPhone />
              </div>
            </div>
          </div>

          <Tile title="Profit by product" body="Every product with a plain verdict: push it, fix its price or costs, or stop selling it." d={3}>
            <div className="flex flex-wrap gap-2">
              <span className="chip !border-accent/30 !bg-accent-soft text-accent">Push · 12</span>
              <span className="chip !border-gold/60 !bg-[#fff7d6] text-[#7a5b00]">Fix · 7</span>
              <span className="chip !border-loss/25 !bg-[#fdecea] text-loss">Stop · 3</span>
            </div>
          </Tile>

          <Tile
            title="Returns & cash on delivery"
            body="Which cities, couriers and campaigns bring orders that come back, and exactly what that costs."
            d={4}
          >
            <div className="flex items-center justify-between rounded-xl border border-rule bg-bg px-4 py-3 text-sm">
              <span>Patna &amp; Gaya pincodes</span>
              <span className="font-mono text-loss">41% returned</span>
            </div>
          </Tile>
        </div>

        <div data-reveal className="card mt-4 flex flex-col gap-6 p-7 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-xl font-semibold">Repeat customers</h3>
            <p className="mt-2 max-w-xl text-muted">
              Who comes back, and how much profit, not just revenue, each month&apos;s new customers bring over time.
            </p>
          </div>
          <div className="flex items-end gap-1.5" aria-hidden="true">
            {[30, 42, 51, 58, 66, 71, 77, 82].map((h, i) => (
              <span
                key={i}
                className="bar-grow w-5 rounded-md bg-gradient-to-t from-accent to-[#3f8a72]"
                style={{ height: `${h * 0.9}px`, "--i": i } as React.CSSProperties}
              />
            ))}
          </div>
        </div>
      </Container>

      {/* ---------- How it works ---------- */}
      <section className="bg-surface py-20 sm:py-28">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead kicker="How it works" title={<>Up and running fast. <em>Every number cross-checked.</em></>} />
            <Link href="/how-it-works" className="link font-semibold">
              The full onboarding plan →
            </Link>
          </div>
          <ol className="relative mt-14 grid gap-4 md:grid-cols-3">
            <span aria-hidden="true" className="absolute left-0 right-0 top-[3.1rem] hidden h-px bg-gradient-to-r from-transparent via-gold to-transparent md:block" />
            {steps.map((s, i) => (
              <li key={s.title} data-reveal style={{ "--d": i } as React.CSSProperties} className="card card-lift relative p-7">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-b from-lemon to-gold font-mono text-sm font-semibold text-ink shadow-[var(--shadow-soft)]">
                  0{i + 1}
                </span>
                <h3 className="display mt-6 text-4xl">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* ---------- Plans ---------- */}
      <section className="aurora aurora-soft py-20 sm:py-28">
        <Container>
          <SectionHead kicker="Plans" title={<>A plan built around <em>how you sell.</em></>} align="center">
            Tell us where you sell and what you need. We&apos;ll send a plan and quote that fits.
          </SectionHead>
          <div className="mt-14">
            <PricingTable compact />
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <CtaButton href={callHref}>Book a call for a custom plan</CtaButton>
            <Link href="/pricing" className="link font-semibold">
              Compare plans in detail
            </Link>
          </div>
        </Container>
      </section>

      {/* ---------- Your data ---------- */}
      <Container className="py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead kicker="Your data" title={<>View-only. Private. <em>Yours.</em></>} />
            <Link href="/security" className="link mt-8 inline-block font-semibold">
              How your data is handled →
            </Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {trust.map((x, i) => (
              <li key={x.t} data-reveal style={{ "--d": i } as React.CSSProperties} className="card p-6">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-soft text-accent">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                    <path d={x.icon} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <h3 className="mt-5 text-lg font-semibold">{x.t}</h3>
                <p className="mt-2 leading-relaxed text-muted">{x.b}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      {/* ---------- FAQ ---------- */}
      <section className="bg-surface py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHead kicker="Fair questions" title={<>Things founders <em>ask first.</em></>} />
            </div>
            <div className="lg:col-span-8">
              <Faq />
            </div>
          </div>
        </Container>
      </section>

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
    <div data-reveal style={{ "--d": d } as React.CSSProperties} className="card card-lift flex flex-col p-6">
      <p className="display text-[clamp(3rem,5vw,4.25rem)] leading-none">{big}</p>
      <h3 className="mt-4 font-semibold">{title}</h3>
      <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{body}</p>
      <SourceNote source={source} className="mt-auto pt-5" />
    </div>
  );
}

function Tile({ title, body, children, d }: { title: string; body: string; children: React.ReactNode; d: number }) {
  return (
    <div data-reveal style={{ "--d": d } as React.CSSProperties} className="card card-lift flex flex-col justify-between gap-8 p-7">
      <div>
        <h3 className="text-xl font-semibold">{title}</h3>
        <p className="mt-2 leading-relaxed text-muted">{body}</p>
      </div>
      {children}
    </div>
  );
}
