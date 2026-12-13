import { faqs } from "@/lib/site";

export function Faq({ items = faqs }: { items?: { q: string; a: string }[] }) {
  return (
    <div className="space-y-3">
      {items.map((f) => (
        <details key={f.q} className="card group px-6 py-5 open:shadow-[var(--shadow-lift)]">
          <summary className="flex items-start justify-between gap-6 text-lg font-semibold">
            <span>{f.q}</span>
            <span
              className="faq-plus mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-rule-strong text-base transition-all"
              aria-hidden="true"
            >
              +
            </span>
          </summary>
          <p className="mt-3 max-w-3xl leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
