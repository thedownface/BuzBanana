import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { faqSchema, serviceSchema } from "@/lib/schema";
import { callHref, sources, stats } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { Container, CtaButton, SectionHead, SectionLabel, SourceNote } from "@/components/ui";
import { HeroDashboard } from "@/components/HeroDashboard";
import { GlassFeatures } from "@/components/GlassFeatures";
import { CmLadder } from "@/components/CmLadder";
import { Marquee } from "@/components/Marquee";
import { Faq } from "@/components/Faq";
import { PricingTable } from "@/components/PricingTable";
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
      <section className="relative overflow-hidden">
        <div aria-hidden="true" className="aurora absolute inset-0" />
        <div aria-hidden="true" className="grid-lines absolute inset-0" />
        {/* Framing light: emerald + gold shapes either side of the product, like landscape around a window */}
        <div aria-hidden="true" className="pointer-events-none absolute -left-[14vw] top-[52svh] h-[70svh] w-[44vw] rounded-[45%] bg-gradient-to-tr from-accent/45 via-[#7fb39b]/30 to-lemon/40 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-[12vw] top-[48svh] h-[70svh] w-[42vw] rounded-[45%] bg-gradient-to-tl from-gold/70 via-lemon/50 to-transparent blur-3xl" />

        <Container className="relative pt-[7svh] text-center">
          <div className="flex justify-center">
            <SectionLabel>Profit analytics for growing D2C brands</SectionLabel>
          </div>
          <h1 className="display hero-headline mx-auto mt-[2.6svh] max-w-[16ch]">
            <span className="fade-line block">Your ROAS looks great.</span>
            <span className="metal block">
              Your margin doesn&apos;t.
            </span>
          </h1>
          <p className="lede mx-auto mt-[2.8svh] max-w-2xl text-muted">
            BuzBanana shows what you really earn on every order, after returns, courier costs, marketplace fees and
            ads, across every channel you sell on.
          </p>
          <div className="mt-[3.6svh] flex flex-wrap items-center justify-center gap-3">
            <CtaButton>Get a free margin audit</CtaButton>
            <CtaButton href={callHref} variant="ghost">
              Book a call
            </CtaButton>
          </div>
        </Container>

        <div className="relative z-10 mt-[6svh] px-4 pb-16 sm:px-6 lg:px-10">
          <div className="relative mx-auto max-w-[1120px]">
            <HeroDashboard />
          </div>
        </div>

      </section>

      <Marquee />

      {/* ---------- What you get ---------- */}
      <section id="what-you-get" className="scroll-mt-20">
        <Container className="py-20 sm:py-28">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionLabel>What you get</SectionLabel>
              <h2 className="display display-md mt-5">
                Clarity and control over every part of your margin.
              </h2>
            </div>
            <p className="lede text-muted lg:col-span-4 lg:col-start-9">
              Not endless dashboards nobody opens. A few clear views of your real profit, plus a short update wherever
              you&apos;ll actually see it.
            </p>
          </div>
          <div className="mt-16">
            <GlassFeatures />
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <MiniCard title="Profit by product" body="Every product with a plain verdict: push it, fix it, or stop selling it.">
              <div className="flex flex-wrap gap-2">
                <span className="chip !border-accent/30 !bg-accent-soft text-accent">Push · 12</span>
                <span className="chip !border-gold/60 !bg-[#fff7d6] text-[#7a5b00]">Fix · 7</span>
                <span className="chip !border-loss/25 !bg-[#fdecea] text-loss">Stop · 3</span>
              </div>
            </MiniCard>
            <MiniCard title="Repeat customers" body="How much profit, not just revenue, each month's new customers bring over time.">
              <div className="flex h-10 items-end gap-1.5" aria-hidden="true">
                {[30, 42, 51, 58, 66, 71, 77, 82].map((h, i) => (
                  <span key={i} className="flex-1 rounded-sm bg-gradient-to-t from-accent to-[#4f8f74]" style={{ height: `${h}%` }} />
                ))}
              </div>
            </MiniCard>
            <MiniCard title="Your profit update" body="The short version, daily or weekly, on the channel you already check.">
              <div className="flex flex-wrap gap-2">
                <span className="chip">Email</span>
                <span className="chip">WhatsApp</span>
                <span className="chip">Live dashboard</span>
              </div>
            </MiniCard>
          </div>
        </Container>
      </section>

      {/* ---------- The leak ---------- */}
      <Container className="py-20 sm:py-28">
        <SectionHead kicker="The leak" title="Your margin leaks in places no single tool checks." align="center">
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
          <SectionHead kicker="Where ₹1,000 goes" title="Follow one order all the way to the bank.">
            Scroll to watch an ordinary order lose its margin, one cost at a time.
          </SectionHead>
        </Container>
        <Container>
          <CmLadder />
        </Container>
      </section>

      {/* ---------- How it works ---------- */}
      <section className="bg-surface py-20 sm:py-28">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead kicker="How it works" title="Up and running fast, with every number cross-checked." />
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
          <SectionHead kicker="Plans" title="A plan built around how you sell." align="center">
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
            <SectionHead kicker="Your data" title="Your data stays yours." />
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
              <SectionHead kicker="Fair questions" title="Questions founders ask first." />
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
      <p className="display whitespace-nowrap text-[clamp(2.5rem,3.9vw,3.6rem)] leading-none">{big}</p>
      <h3 className="mt-4 font-semibold">{title}</h3>
      <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{body}</p>
      <SourceNote source={source} className="mt-auto pt-5" />
    </div>
  );
}

function MiniCard({ title, body, children }: { title: string; body: string; children: React.ReactNode }) {
  return (
    <div data-reveal className="card card-lift flex flex-col justify-between gap-6 p-6">
      <div>
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="mt-2 leading-relaxed text-muted">{body}</p>
      </div>
      {children}
    </div>
  );
}
