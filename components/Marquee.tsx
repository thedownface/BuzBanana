import { channels } from "@/lib/site";

export function Marquee() {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {channels.map((c) => (
        <li key={c} className="flex items-center">
          <span className="font-display px-6 text-[clamp(2rem,5vw,3.75rem)] font-extrabold tracking-tight">{c}</span>
          <span className="text-2xl text-muted" aria-hidden="true">
            ✳
          </span>
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="Data sources BuzBanana connects" className="marquee overflow-hidden border-y border-rule py-6">
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}
