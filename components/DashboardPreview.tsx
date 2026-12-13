import { CountUp } from "./CountUp";
import { BananaMark } from "./Logo";

const kpis = [
  { label: "Sales delivered", value: 1840000, fmt: "lakh" as const, delta: "+8.2%", good: true },
  { label: "Profit after delivery", value: 610000, fmt: "lakh" as const, delta: "33% margin", good: true },
  { label: "Profit after ads", value: 190000, fmt: "lakh" as const, delta: "+₹21k", good: true },
  { label: "COD orders returned", value: 24.1, fmt: "pct" as const, delta: "+2.3 pts", good: false },
];

// Daily profit after delivery (₹k) for the week, and ad spend share
const days = [
  { d: "Mon", v: 72 },
  { d: "Tue", v: 88 },
  { d: "Wed", v: 64 },
  { d: "Thu", v: 95 },
  { d: "Fri", v: 110 },
  { d: "Sat", v: 124 },
  { d: "Sun", v: 57 },
];
const max = 130;

const channels = [
  { name: "Website", margin: 38, tone: "bg-accent" },
  { name: "Amazon", margin: 22, tone: "bg-accent/70" },
  { name: "Blinkit", margin: 9, tone: "bg-gold" },
  { name: "Flipkart", margin: -4, tone: "bg-loss" },
];

/** Hero product shot: a believable BuzBanana dashboard, built in HTML/CSS (no images, crisp at any size). */
export function DashboardPreview() {
  return (
    <figure className="relative mx-auto w-full max-w-[580px]" aria-label="Example BuzBanana profit dashboard with demo data">
      <div className="card overflow-hidden rounded-[1.4rem] shadow-[var(--shadow-lift)]">
        {/* window bar */}
        <div className="flex items-center justify-between border-b border-rule bg-surface/70 px-4 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#e5e2d8]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#e5e2d8]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#e5e2d8]" />
          </div>
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.12em] text-muted">Profit overview · this week</p>
          <span className="chip !py-0.5 !text-[0.62rem] text-accent">● Live</span>
        </div>

        <div className="space-y-4 p-4 sm:p-5">
          {/* KPI tiles */}
          <dl className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {kpis.map((k) => (
              <div key={k.label} className="rounded-xl border border-rule bg-bg px-3 py-2.5">
                <dt className="text-[0.62rem] leading-tight text-muted">{k.label}</dt>
                <dd className="mt-1 text-[1.05rem] font-semibold text-ink">
                  <CountUp value={k.value} format={k.fmt} />
                </dd>
                <dd className={`mt-0.5 font-mono text-[0.6rem] ${k.good ? "text-accent" : "text-loss"}`}>{k.delta}</dd>
              </div>
            ))}
          </dl>

          <div className="grid gap-3 sm:grid-cols-5">
            {/* chart */}
            <div className="rounded-xl border border-rule bg-bg p-3 sm:col-span-3">
              <div className="flex items-baseline justify-between">
                <p className="text-[0.7rem] font-semibold">Daily profit after delivery</p>
                <p className="font-mono text-[0.6rem] text-muted">₹ thousands</p>
              </div>
              <div className="mt-3 flex h-28 items-end gap-2" aria-hidden="true">
                {days.map((x, i) => (
                  <div key={x.d} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                    <div
                      className={`bar-grow w-full rounded-md ${x.d === "Sat" ? "bg-gradient-to-t from-gold to-lemon" : "bg-gradient-to-t from-[#e9e3cf] to-[#f6f1dd]"}`}
                      style={{ height: `${(x.v / max) * 100}%`, "--i": i } as React.CSSProperties}
                    />
                    <span className="font-mono text-[0.55rem] text-muted">{x.d}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* channels */}
            <div className="rounded-xl border border-rule bg-bg p-3 sm:col-span-2">
              <p className="text-[0.7rem] font-semibold">Margin by channel</p>
              <ul className="mt-3 space-y-2.5">
                {channels.map((c) => (
                  <li key={c.name}>
                    <div className="flex justify-between text-[0.66rem]">
                      <span>{c.name}</span>
                      <span className={`font-mono ${c.margin < 0 ? "text-loss" : "text-ink"}`}>{c.margin}%</span>
                    </div>
                    <div className="mt-1 h-1.5 rounded-full bg-surface">
                      <div className={`h-full rounded-full ${c.tone}`} style={{ width: `${Math.max(6, Math.abs(c.margin) * 2.2)}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* floating: the short update */}
      <div className="bubble-in absolute -bottom-20 -left-4 w-[270px] sm:-left-12">
        <div className="float card rounded-2xl p-3.5 shadow-[var(--shadow-lift)]">
          <div className="flex items-center gap-2">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-b from-lemon to-gold">
              <BananaMark className="h-5 w-5 -rotate-12" />
            </span>
            <div className="leading-tight">
              <p className="text-[0.72rem] font-semibold">Your profit update</p>
              <p className="text-[0.6rem] text-muted">Email · WhatsApp · Dashboard</p>
            </div>
          </div>
          <p className="mt-2.5 text-[0.72rem] leading-snug">
            Blinkit underpaid you <span className="font-mono font-semibold text-loss">₹38,200</span> this week. Turn off
            COD on 14 high-return pincodes to save about <span className="font-mono font-semibold text-accent">₹46k</span>.
          </p>
        </div>
      </div>

      {/* floating: trust chip */}
      <div className="float absolute -right-3 -top-4 sm:-right-6" style={{ animationDelay: "1.5s" }}>
        <span className="chip shadow-[var(--shadow-soft)]">
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 text-accent" aria-hidden="true">
            <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Every number cross-checked
        </span>
      </div>

      <figcaption className="sr-only">Demo data for an example ₹30 Cr brand.</figcaption>
    </figure>
  );
}
