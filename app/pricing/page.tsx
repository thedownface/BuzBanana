import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";
import { callHref, callIsExternal } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { Container, PageHero, SectionLabel } from "@/components/ui";
import { PricingTable } from "@/components/PricingTable";
import { Faq } from "@/components/Faq";

export const metadata = buildMetadata({
  title: "Plans: profit analytics built around your D2C brand",
  description:
    "BuzBanana plans for D2C brands: Pilot, Profit Pulse, Omnichannel P&L and CFO Pack, each shaped around where you sell. Book a call for a custom quote.",
  path: "/pricing",
});

const shapedBy = [
  ["Where you sell", "Just your website, or marketplaces, quick-commerce apps and offline too."],
  ["What you already use", "Your store, courier, payment gateway and ad accounts, whatever they are."],
  ["How deep you want to go", "A clear daily profit number, or full payout checks and board-ready reports."],
  ["How you like your numbers", "A live dashboard, email or WhatsApp updates, daily or weekly."],
  ["Who needs to see them", "Just you, or your ops, finance and marketing teams as well."],
  ["What's coming up", "A fundraise, a new channel, a launch, or simply a tighter month ahead."],
];

const planFaqs = [
  {
    q: "Why isn't there a price list?",
    a: "Because brands are too different for one. A website-only brand and one selling on five marketplaces need very different setups. A short call lets us quote for what you actually need, not an average.",
  },
  {
    q: "Can we start small?",
    a: "Yes. The free margin audit costs nothing, and the pilot is a short, fixed engagement with success criteria agreed up front. You decide on anything longer only after you've seen it work on your own data.",
  },
  {
    q: "Will it cost more as we grow?",
    a: "Plans are priced on the work involved, not on your sales or order volume. A great festive season shouldn't put up your bill.",
  },
  {
    q: "Why not just buy a self-serve profit app?",
    a: "Most are built for US brands, charge more as your orders grow, and don't handle cash on delivery, returns or Indian marketplace and quick-commerce payouts. BuzBanana is set up and looked after for you.",
  },
];

export default function PlansPage() {
  return (
    <>
      <JsonLd data={serviceSchema()} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Plans", path: "/pricing" },
        ])}
      />
      <PageHero eyebrow="Plans · custom quotes" title="Built around your brand, not a price list.">
        Every brand sells differently, so every plan is shaped around yours. Pick the closest fit below, then book a
        short call and we&apos;ll send you a plan and quote that matches what you actually need.
      </PageHero>

      <Container className="pb-4">
        <div className="flex flex-wrap items-center gap-5">
          <Link href={callHref} {...(callIsExternal ? { target: "_blank", rel: "noopener" } : {})} className="btn btn-primary">
            Book a call <span className="arrow" aria-hidden="true">→</span>
          </Link>
          <Link href="/audit" className="link font-semibold">
            Or start with a free margin audit
          </Link>
        </div>
      </Container>

      <Container className="py-12">
        <h2 className="sr-only">Plan options</h2>
        <PricingTable />
      </Container>

      <Container className="py-20">
        <SectionLabel>What shapes your plan</SectionLabel>
        <dl className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {shapedBy.map(([t, b], i) => (
            <div key={t} data-reveal style={{ "--d": i } as React.CSSProperties}>
              <dt className="font-serif text-2xl leading-tight">{t}</dt>
              <dd className="mt-2 text-muted">{b}</dd>
            </div>
          ))}
        </dl>
      </Container>

      <Container className="pb-20">
        <SectionLabel>Questions about plans</SectionLabel>
        <div className="mt-8">
          <Faq items={planFaqs} />
        </div>
      </Container>

      <section className="bg-banana text-on-banana">
        <Container className="py-20 sm:py-28">
          <p className="font-mono text-xs uppercase tracking-[0.08em] opacity-70">Custom plan · no obligation</p>
          <h2 className="display display-lg mt-6 max-w-[15ch]">Tell us how you sell. We&apos;ll shape the plan.</h2>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Link
              href={callHref}
              {...(callIsExternal ? { target: "_blank", rel: "noopener" } : {})}
              className="btn bg-[#111] text-[#FFD43B] shadow-[4px_4px_0_0_rgba(0,0,0,0.25)] hover:-translate-x-0.5 hover:-translate-y-0.5"
            >
              Book a call <span aria-hidden="true">→</span>
            </Link>
            <p className="max-w-sm text-sm">A short, no-pressure conversation. You get a plan and a quote afterwards.</p>
          </div>
        </Container>
      </section>
    </>
  );
}
