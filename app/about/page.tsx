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
              way. Cash-on-delivery orders keep coming back. Ads look profitable in one tab and the bank balance says
              otherwise in another.
            </p>
            <p>
              Most founders can tell you yesterday&apos;s revenue. Very few can tell you
              yesterday&apos;s contribution margin per delivered order, by channel, without a day in a spreadsheet.
              That&apos;s the gap BuzBanana fills.
            </p>
            <p>
              I&apos;m {site.founder.name}, a data engineer in {site.city}. I bring together the numbers
              from your store, courier, payment gateway, ads, marketplaces and quick-commerce apps, make sure sales,
              returns and stock all agree, and turn the result into a few clear screens and a regular update, sent wherever you&apos;ll read it.
            </p>
            <p>
              It&apos;s deliberately a service, not another self-serve app. The hard part of D2C profit isn&apos;t a
              chart; it&apos;s the reconciliation logic: consignment against wholesale settlements, ad deductions
              netted out of payouts, fill-rate penalties, COD money that arrives late. Someone has to own
              that, and keep owning it when a platform changes its report format.
            </p>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="note rounded-sm p-7">
              <p className="font-serif text-2xl leading-tight">Why &quot;BuzBanana&quot;?</p>
              <p className="mt-3">
                Because a finance tool doesn&apos;t have to sound like one. And because you should be able to remember
                who sends you those updates.
              </p>
            </div>
          </aside>
        </div>
      </Container>

      <Container className="py-20">
        <SectionLabel>What I believe</SectionLabel>
        <ul className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-3">
          {[
            ["If it doesn't add up, it doesn't ship", "Sales, returns and stock have to agree with each other before you see a single number."],
            ["Money, not ratios", "Every insight comes with what it's worth. If the decisions log is empty, the fee isn't earned."],
            ["Your data stays yours", "View-only access, no customer names or phone numbers stored, everything handed over or deleted when you leave."],
          ].map(([t, b], i) => (
            <li key={t} data-reveal style={{ "--d": i } as React.CSSProperties}>
              <h2 className="font-serif text-2xl leading-tight">{t}</h2>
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
