import { CountUp } from "./CountUp";
import { BananaMark } from "./Logo";

const sideNav = [
  { label: "Overview", active: true, badge: "3" },
  { label: "Profit by channel" },
  { label: "Profit by product" },
  { label: "Returns & COD", badge: "!" },
  { label: "Repeat customers" },
];
const reports = ["Weekly summary", "Marketplace payouts", "Board pack"];

const channels = [
  { name: "Website", value: "₹3,42,100", share: "56%", dot: "bg-accent" },
  { name: "Amazon", value: "₹1,71,800", share: "28%", dot: "bg-[#4f8f74]" },
  { name: "Blinkit", value: "₹96,400", share: "16%", dot: "bg-gold" },
];

// 60 thin bars: a month of daily profit, with three channel "zones"
const bars = Array.from({ length: 60 }, (_, i) => {
  const wave = Math.sin(i / 4.2) * 18 + Math.sin(i / 1.7) * 9;
  return Math.max(18, Math.min(96, 58 + wave + (i % 7 === 5 ? 16 : 0)));
});

const days = [
  { day: "Monday, 1 Dec", rows: [["Orders delivered", "412"], ["Returns cost", "−₹14,350"]] },
  { day: "Tuesday, 2 Dec", rows: [["Orders delivered", "468"], ["Returns cost", "−₹11,900"]] },
  { day: "Wednesday, 3 Dec", rows: [["Orders delivered", "391"], ["Returns cost", "−₹16,800"]] },
  { day: "Thursday, 4 Dec", rows: [["Orders delivered", "455"], ["Returns cost", "−₹9,450"]] },
];

/** Hero product shot: a full BuzBanana workspace in glass, built in HTML/CSS. Demo data only. */
export function HeroDashboard() {
  return (
    <figure className="glass relative mx-auto w-full max-w-[1120px] overflow-hidden rounded-[1.75rem] text-fg" aria-label="BuzBanana profit dashboard with demo data">
      <div className="grid md:grid-cols-[230px_1fr]">
        {/* Sidebar */}
        <aside className="hidden border-r border-white/70 bg-white/35 p-4 md:block">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-b from-lemon to-gold shadow-[var(--shadow-soft)]">
              <BananaMark className="h-6 w-6 -rotate-12" />
            </span>
            <div className="leading-tight">
              <p className="text-[0.8rem] font-semibold">BuzBanana</p>
              <p className="text-[0.62rem] text-muted">Profit workspace</p>
            </div>
          </div>
          <div className="mt-5 flex items-center justify-between rounded-xl border border-white/80 bg-white/60 px-3 py-2 text-[0.65rem] text-muted">
            <span>Search</span>
            <span className="font-mono">⌘K</span>
          </div>
          <ul className="mt-5 space-y-0.5 text-[0.74rem]">
            {sideNav.map((n) => (
              <li
                key={n.label}
                className={`flex items-center justify-between rounded-lg px-3 py-2 ${n.active ? "bg-ink text-white shadow-[var(--shadow-soft)]" : "text-fg/75"}`}
              >
                <span>{n.label}</span>
                {n.badge && (
                  <span className={`grid h-4 min-w-4 place-items-center rounded-full px-1 text-[0.55rem] ${n.active ? "bg-gold text-ink" : "bg-loss/15 text-loss"}`}>
                    {n.badge}
                  </span>
                )}
              </li>
            ))}
          </ul>
          <p className="mt-6 px-3 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-muted">Reports</p>
          <ul className="mt-2 space-y-0.5 border-l border-rule-strong pl-3 text-[0.7rem] text-fg/65">
            {reports.map((r) => (
              <li key={r} className="px-2 py-1.5">
                {r}
              </li>
            ))}
          </ul>
        </aside>

        {/* Main */}
        <div className="p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-accent text-[0.7rem] font-semibold text-white">SN</span>
              <div className="leading-tight">
                <p className="text-[0.62rem] text-muted">Demo brand · supplements</p>
                <p className="text-[0.8rem] font-semibold">Profit overview</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-[0.65rem]">
              <span className="rounded-full border border-white/80 bg-white/60 px-3 py-1.5">1–30 Nov 2026 ▾</span>
              <span className="hidden rounded-full border border-white/80 bg-white/60 px-3 py-1.5 sm:inline">Cross-checked ✓</span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Profit after everything · this month
              </p>
              <p className="mt-2 flex flex-wrap items-baseline gap-3">
                <span className="text-[clamp(2rem,4.4vw,3.4rem)] font-medium leading-none tracking-tight text-ink">
                  ₹<CountUp value={610398} format="int" duration={1800} />
                  <span className="sr-only"> rupees</span>
                </span>
                <span className="rounded-full bg-accent-soft px-2 py-0.5 font-mono text-[0.62rem] text-accent">▲ 8.9%</span>
                <span className="rounded-full bg-white/70 px-2 py-0.5 font-mono text-[0.62rem] text-muted">33.2% margin</span>
              </p>
            </div>
            <div className="flex gap-1 rounded-full border border-white/80 bg-white/60 p-1 font-mono text-[0.6rem]">
              {["D", "W", "M", "Q"].map((t) => (
                <span key={t} className={`rounded-full px-2.5 py-1 ${t === "M" ? "bg-ink text-white" : "text-muted"}`}>
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Channel tiles */}
          <div className="mt-6 grid grid-cols-3 gap-2.5">
            {channels.map((c) => (
              <div key={c.name} className="rounded-2xl border border-white/80 bg-white/55 px-3 py-3">
                <p className="flex items-center gap-1.5 text-[0.62rem] text-muted">
                  <span className={`h-1.5 w-1.5 rounded-full ${c.dot}`} />
                  {c.name}
                </p>
                <p className="mt-1 text-[0.95rem] font-semibold sm:text-[1.1rem]">{c.value}</p>
                <p className="font-mono text-[0.58rem] text-muted">{c.share} of profit</p>
              </div>
            ))}
          </div>

          {/* Dense bar chart */}
          <div className="mt-6" aria-hidden="true">
            <div className="flex h-28 items-end gap-[3px]">
              {bars.map((h, i) => (
                <span
                  key={i}
                  className={`bar-grow flex-1 rounded-t-[2px] ${
                    i < 34 ? "bg-accent/70" : i < 51 ? "bg-[#7fb39b]" : "bg-gold"
                  } ${i === 33 || i === 50 ? "!bg-ink" : ""}`}
                  style={{ height: `${h}%`, "--i": i % 20 } as React.CSSProperties}
                />
              ))}
            </div>
            <div className="mt-2 grid grid-cols-[34fr_17fr_9fr] font-mono text-[0.55rem] text-muted">
              <span>Website · 56%</span>
              <span>Amazon · 28%</span>
              <span>Blinkit</span>
            </div>
          </div>

          {/* Daily ledger */}
          <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-white/80 pt-5 sm:grid-cols-4">
            {days.map((d) => (
              <div key={d.day} className="text-[0.66rem]">
                <p className="font-mono text-[0.56rem] uppercase tracking-[0.1em] text-muted">{d.day}</p>
                {d.rows.map(([k, v]) => (
                  <p key={k} className="mt-2 flex justify-between gap-2">
                    <span>{k}</span>
                    <span className={`font-mono ${v.startsWith("−") ? "text-loss" : ""}`}>{v}</span>
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      <figcaption className="sr-only">Demo data for an example brand.</figcaption>
    </figure>
  );
}
