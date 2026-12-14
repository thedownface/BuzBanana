import Link from "next/link";
import { site } from "@/lib/site";
import { BananaMark } from "./Logo";

const cols = [
  {
    title: "Product",
    links: [
      { href: "/how-it-works", label: "How it works" },
      { href: "/pricing", label: "Plans" },
      { href: "/contact", label: "Book a call" },
      { href: "/audit", label: "Free margin audit" },
      { href: "/security", label: "Security & DPDP" },
    ],
  },
  {
    title: "Free tools",
    links: [
      { href: "/rto-calculator", label: "COD RTO calculator" },
      { href: "/blog/contribution-margin-cm1-cm2-cm3", label: "CM1 / CM2 / CM3 explained" },
      { href: "/blog/quick-commerce-fees-blinkit-zepto-instamart", label: "Quick-commerce fee maths" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/blog", label: "Notes" },
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
    ],
  },
];

export function Footer() {
  const social = Object.entries(site.social).filter(([, url]) => url);
  return (
    <footer className="mt-16 border-t border-rule bg-surface">
      <div className="mx-auto max-w-[1240px] px-4 pt-16 sm:px-6 lg:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="display text-[2.4rem] leading-[1.05]">
              Know what you actually made yesterday.
            </p>
            <a href={`mailto:${site.email}`} className="link mt-4 inline-block text-lg">
              {site.email}
            </a>
            <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-muted">
              {site.phones.map((p) => (
                <a key={p.tel} href={`tel:${p.tel}`} className="transition-colors hover:text-accent">
                  {p.label}
                </a>
              ))}
            </p>
            {social.length > 0 && (
              <div className="mt-3 flex gap-4 text-sm">
                {social.map(([name, url]) => (
                  <a key={name} href={url} rel="me noopener" target="_blank" className="link capitalize">
                    {name}
                  </a>
                ))}
              </div>
            )}
          </div>
          {cols.map((col) => (
            <nav key={col.title} aria-label={col.title} className="md:col-span-2 md:last:col-span-3">
              <p className="eyebrow mb-4">{col.title}</p>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-muted transition-colors hover:text-accent">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-20 flex items-end justify-between gap-4 overflow-hidden">
          <p aria-hidden="true" className="display metal select-none text-[18vw] leading-[0.8] tracking-[-0.04em] lg:text-[13.4rem]">
            BuzBanana
          </p>
          <BananaMark className="mb-[2vw] hidden h-24 w-24 shrink-0 rotate-12 sm:block" />
        </div>
        <div className="flex flex-col gap-2 border-t border-rule py-6 text-sm text-muted sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. Made in {site.city}.</p>
          <p>Custom plans for every brand. <Link href="/contact" className="underline underline-offset-2 hover:text-accent">Book a call</Link>.</p>
        </div>
      </div>
    </footer>
  );
}
