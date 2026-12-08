import Link from "next/link";
import { plans } from "@/lib/site";

export function PricingTable({ compact = false }: { compact?: boolean }) {
  return (
    <div className="grid gap-px overflow-hidden rounded-3xl border border-fg bg-fg md:grid-cols-2 xl:grid-cols-4">
      {plans.map((p, i) => (
        <article
          key={p.id}
          id={p.id}
          data-reveal
          style={{ "--d": i } as React.CSSProperties}
          className={`relative flex flex-col p-7 ${p.featured ? "bg-banana text-on-banana" : "bg-bg"}`}
        >
          {p.featured && (
            <span className="absolute right-5 top-5 rotate-3 rounded-full bg-[#111] px-3 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-[#FFD43B]">
              Most brands
            </span>
          )}
          <h3 className="font-display text-2xl font-extrabold">{p.name}</h3>
          <p className="mt-6">
            <span className="num text-4xl font-bold">{p.price}</span>{" "}
            <span className={p.featured ? "opacity-70" : "text-muted"}>{p.unit}</span>
          </p>
          {p.setup && <p className={`mt-1 text-sm ${p.featured ? "opacity-70" : "text-muted"}`}>{p.setup}</p>}
          <p className="mt-5">{p.blurb}</p>
          {!compact && (
            <ul className="mt-6 space-y-2.5 text-[0.95rem]">
              {p.includes.map((it) => (
                <li key={it} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-current" />
                  <span>{it}</span>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-auto pt-8">
            <Link
              href={p.cta.href}
              className={`inline-flex items-center gap-2 font-bold underline decoration-2 underline-offset-4 ${
                p.featured ? "decoration-[#111]" : "decoration-banana"
              }`}
            >
              {p.cta.label} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
