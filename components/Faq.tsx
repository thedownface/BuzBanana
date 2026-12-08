import { faqs } from "@/lib/site";

export function Faq({ items = faqs }: { items?: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-rule border-y border-rule">
      {items.map((f) => (
        <details key={f.q} className="group py-5">
          <summary className="flex items-start justify-between gap-6 text-lg font-bold sm:text-xl">
            <span>{f.q}</span>
            <span className="faq-plus mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full ring-1 ring-fg transition-transform" aria-hidden="true">
              +
            </span>
          </summary>
          <p className="mt-3 max-w-3xl text-muted sm:text-lg">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
