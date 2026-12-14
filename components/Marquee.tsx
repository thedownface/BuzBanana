import { BrandIcon, brands } from "./brands";

// Logos only. Brands without an icon file are skipped until one is added in brands.tsx.
// Wordmark logos sit small inside the square icon box, so they get a larger box.
const wordmarks = new Set(["WooCommerce", "Paytm"]);
const order = [
  "Shopify", "Razorpay", "Meta", "Google Ads", "Instamart", "WooCommerce",
  "PhonePe", "Instagram", "Paytm", "WhatsApp", "Gmail", "Google Sheets",
];
const items = order
  .map((n) => brands.find((b) => b.name === n))
  .filter((b): b is { name: string; path: string; color?: string } => Boolean(b?.path));

/** "Works with" strip: brand logos in their official colours, slow scroll, pauses on hover. */
export function Marquee() {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-16 pr-16 sm:gap-20 sm:pr-20" aria-hidden={hidden || undefined}>
      {items.map((b) => (
        <li key={b.name} title={b.name} style={{ color: b.color }} className="opacity-85 transition-[opacity,transform] duration-300 hover:-translate-y-0.5 hover:opacity-100">
          <BrandIcon
            path={b.path}
            className={wordmarks.has(b.name) ? "-my-4 h-16 w-16 sm:h-[4.5rem] sm:w-[4.5rem]" : "h-8 w-8 sm:h-9 sm:w-9"}
          />
          <span className="sr-only">{b.name}</span>
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="Tools and channels BuzBanana works with" className="border-y border-rule bg-card/40 py-10">
      <p className="eyebrow mb-8 text-center">Works with the tools you already use</p>
      <div className="marquee overflow-hidden">
        <div className="marquee-track flex w-max">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </section>
  );
}
