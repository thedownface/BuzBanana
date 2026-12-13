import Link from "next/link";
import { callHref, callIsExternal, plans } from "@/lib/site";

/** Plan cards without prices: scope only, every plan is quoted after a call. */
export function PricingTable({ compact = false }: { compact?: boolean }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {plans.map((p, i) => (
        <article
          key={p.id}
          id={p.id}
          data-reveal
          style={{ "--d": i } as React.CSSProperties}
          className={`card-lift relative flex flex-col rounded-[1.25rem] p-7 ${
            p.featured ? "gold-band shadow-[var(--shadow-lift)]" : "card"
          }`}
        >
          <p className={`font-mono text-[0.68rem] uppercase tracking-[0.12em] ${p.featured ? "text-[#5a4a00]" : "text-accent"}`}>
            {p.bestFor}
          </p>
          <h3 className="display mt-4 text-[2.1rem]">{p.name}</h3>
          <p className={`mt-3 leading-relaxed ${p.featured ? "text-[#3d3500]" : "text-muted"}`}>{p.blurb}</p>
          {!compact && (
            <ul className="mt-6 space-y-3 border-t border-black/10 pt-6 text-[0.95rem]">
              {p.includes.map((it) => (
                <li key={it} className="flex gap-3">
                  <svg viewBox="0 0 16 16" className={`mt-1 h-4 w-4 shrink-0 ${p.featured ? "text-ink" : "text-accent"}`} aria-hidden="true">
                    <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>{it}</span>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-auto pt-8">
            <p className={`text-sm ${p.featured ? "text-[#5a4a00]" : "text-muted"}`}>Custom quote after a short call</p>
            <Link
              href={callHref}
              {...(callIsExternal ? { target: "_blank", rel: "noopener" } : {})}
              className={`btn mt-3 w-full justify-center !py-3 text-sm ${p.featured ? "btn-primary" : "btn-ghost"}`}
            >
              {p.cta.label} <span className="arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
