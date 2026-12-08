import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { Container, PageHero, SectionLabel } from "@/components/ui";

export const metadata = buildMetadata({
  title: "Security and DPDP: how BuzBanana handles your data",
  description:
    "Read-only access, customer PII hashed at ingestion, encryption, audit logs kept for a year, a DPDP-ready data processing agreement and deletion within 30 days of exit.",
  path: "/security",
});

const practices = [
  {
    t: "Read-only, everywhere",
    b: "Every connection uses read-only scopes. Nothing BuzBanana runs can edit an order, change a price, pause an ad or move money.",
  },
  {
    t: "No customer PII kept",
    b: "Names, phone numbers and email addresses are hashed or dropped as data arrives. The margin and RTO maths only needs pincode, city and a hashed customer ID.",
  },
  {
    t: "Encrypted, isolated",
    b: "Each brand gets its own database schema and its own credentials. Data is encrypted in transit and at rest; API tokens are stored encrypted and rotated automatically.",
  },
  {
    t: "Logged",
    b: "Database access is audit-logged, and logs are kept for twelve months, in line with what the DPDP Rules expect of processors.",
  },
  {
    t: "Backed up and tested",
    b: "Backups run daily and restores are tested, so a bad day doesn't become a lost month.",
  },
  {
    t: "Aggregates only to AI",
    b: "The optional ask-your-P&L assistant only sees aggregated tables, never order-level rows. Any AI provider is listed as a sub-processor in your DPA.",
  },
  {
    t: "India hosting on request",
    b: "If your policy says data stays in India, it can be hosted in a Mumbai or Bengaluru region. The extra cost is passed through at cost.",
  },
  {
    t: "Deleted on exit",
    b: "Leave, and your data is deleted within 30 days. The dashboards and models built for you are yours to keep.",
  },
];

export default function SecurityPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Security", path: "/security" },
        ])}
      />
      <PageHero eyebrow="Security & DPDP" title="Your numbers. Not your customers.">
        Under India&apos;s DPDP Act your brand is the data fiduciary and BuzBanana is the processor. Processors have to
        earn that trust in writing, so here is exactly what happens to your data.
      </PageHero>

      <Container className="py-12">
        <div className="grid gap-px overflow-hidden rounded-3xl border border-rule bg-rule sm:grid-cols-2">
          {practices.map((p, i) => (
            <div key={p.t} data-reveal style={{ "--d": i % 4 } as React.CSSProperties} className="bg-bg p-7 sm:p-9">
              <p className="num text-sm text-muted">{String(i + 1).padStart(2, "0")}</p>
              <h2 className="font-display mt-3 text-2xl font-extrabold">{p.t}</h2>
              <p className="mt-3 text-muted">{p.b}</p>
            </div>
          ))}
        </div>
      </Container>

      <Container className="py-16">
        <SectionLabel>On paper</SectionLabel>
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <h2 className="display display-md lg:col-span-5">Every client signs the same three documents.</h2>
          <ul className="space-y-6 lg:col-span-7">
            <li>
              <h3 className="text-lg font-bold">Master services agreement</h3>
              <p className="mt-1 text-muted">Payment terms, confidentiality, liability cap, 30-day termination after the minimum term.</p>
            </li>
            <li>
              <h3 className="text-lg font-bold">Data processing agreement</h3>
              <p className="mt-1 text-muted">
                Purposes, sub-processors, security measures, breach notice to you within 24–48 hours so you can meet the
                Data Protection Board&apos;s 72-hour window, deletion within 30 days, and your right to audit.
              </p>
            </li>
            <li>
              <h3 className="text-lg font-bold">Statement of work</h3>
              <p className="mt-1 text-muted">You own your data, your dashboards and the models built on them, once paid.</p>
            </li>
          </ul>
        </div>
        <p className="mt-12 text-muted">
          Security question not answered here? Email{" "}
          <a className="link text-fg" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          . An NDA is available before any access is shared.
        </p>
      </Container>
    </>
  );
}
