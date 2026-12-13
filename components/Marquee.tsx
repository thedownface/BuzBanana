import { channels } from "@/lib/site";

/** "Works with" strip: quiet, logo-row style, slow scroll. */
export function Marquee() {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {channels.map((c) => (
        <li key={c} className="flex items-center">
          <span className="px-8 text-[clamp(1.1rem,2vw,1.45rem)] font-semibold tracking-tight text-fg/60 transition-colors hover:text-fg">
            {c}
          </span>
          <span className="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="Tools and channels BuzBanana works with" className="py-10">
      <p className="eyebrow mb-6 text-center">Works with the tools you already use</p>
      <div className="marquee overflow-hidden">
        <div className="marquee-track flex w-max">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </section>
  );
}
