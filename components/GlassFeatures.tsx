/**
 * "Clarity" feature row: numbered columns, each over a tall atmospheric card
 * (mesh gradient + film grain) holding a frosted-glass data widget. Demo data.
 */

// Abstract 18×7 dot field; lit dots are return hotspots (east, west and south clusters)
const COLS = 18;
const ROWS = 7;
const hotspots = new Set(["1-12", "1-13", "2-12", "2-13", "2-14", "3-13", "3-4", "4-4", "4-5", "5-8"]);

export function GlassFeatures() {
  return (
    <div className="grid gap-y-14 lg:grid-cols-3 lg:gap-x-5">
      {/* [1] Profit overview */}
      <Column n={1} title="Total profit visibility" body="Every order, every cost, clearly structured in one place. See what you made after returns, couriers, fees and ads, across every channel.">
        <div className="mesh-sand grain h-[25rem] rounded-[1.5rem]" />
        <div className="glass absolute inset-x-6 bottom-0 translate-y-10 rounded-[1.4rem] p-5 text-fg">
          <WidgetHead title="Profit overview" />
          <div className="mt-4 grid grid-cols-3 divide-x divide-rule text-[0.62rem] text-muted">
            <Kpi label="Total profit" value="₹6.1L" />
            <Kpi label="Change" value="+₹56,790" className="pl-3" />
            <Kpi label="Channels" value="5" className="pl-3" />
          </div>
          <div className="mt-4 flex h-16 items-end gap-1" aria-hidden="true">
            {[38, 38, 62, 62, 62, 46, 46, 80, 80, 80, 92, 92].map((h, i) => (
              <span key={i} className="flex-1 rounded-t-[3px] bg-gradient-to-t from-gold/50 to-lemon" style={{ height: `${h}%` }} />
            ))}
          </div>
          <dl className="mt-4 space-y-2 border-t border-rule pt-3 text-[0.78rem]">
            {[
              ["Website", "₹3.42L"],
              ["Amazon", "₹1.72L"],
              ["Blinkit", "₹0.96L"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between">
                <dt>{k}</dt>
                <dd className="font-mono">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Column>

      {/* [2] Margin */}
      <Column n={2} title="Precision margin tracking" body="Watch margin move by day, channel and product. Spot what's eating it, from discounts to ad costs, before it shows up in the bank.">
        <div className="mesh-emerald grain h-[25rem] rounded-[1.5rem]" />
        <div className="glass-ink absolute inset-x-6 bottom-0 translate-y-10 rounded-[1.4rem] p-5">
          <div className="flex items-center justify-between">
            <WidgetHead title="Margin" light />
            <span className="rounded-full border border-white/15 px-2.5 py-1 text-[0.6rem] text-white/70">This month ▾</span>
          </div>
          <p className="mt-6 flex items-start gap-2 font-serif text-[3.6rem] leading-none">
            33.4% <span className="mt-2 text-lg text-lemon">↗</span>
          </p>
          <p className="mt-5 text-[0.9rem] font-semibold">Margin insights</p>
          <p className="mt-1 text-[0.74rem] leading-relaxed text-white/60">
            See exactly what moved your margin this period, and which change is worth the most to fix.
          </p>
          <div className="mt-5 grid grid-cols-3 border-t border-white/10 pt-3 text-[0.6rem] text-white/55">
            {[
              ["Growth", "+12%"],
              ["Returns", "−3.1 pts"],
              ["Ad efficiency", "+8%"],
            ].map(([k, v]) => (
              <div key={k}>
                <p>{k}</p>
                <p className="mt-1 font-mono text-[0.8rem] text-white">{v}</p>
              </div>
            ))}
          </div>
        </div>
      </Column>

      {/* [3] Returns hotspots */}
      <Column n={3} title="Returns & COD intelligence" body="Find the pincodes, couriers and campaigns where cash-on-delivery orders keep coming back, and what each one costs you.">
        <div className="mesh-amber grain h-[25rem] rounded-[1.5rem]" />
        <div className="glass-tint absolute inset-x-6 bottom-0 translate-y-10 rounded-[1.4rem] !bg-[linear-gradient(160deg,rgba(92,58,24,0.62),rgba(46,28,10,0.86))] p-5">
          <WidgetHead title="Return hotspots" light />
          <p className="mt-4 font-serif text-[2.4rem] leading-none">₹2,18,400</p>
          <p className="mt-2 flex items-center gap-2 text-[0.68rem] text-white/80">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff9d4d]" /> Lost to returns this month
          </p>
          <div className="mt-5 grid grid-cols-[repeat(18,minmax(0,1fr))] gap-[4px]" aria-hidden="true">
            {Array.from({ length: ROWS * COLS }, (_, k) => {
              const r = Math.floor(k / COLS);
              const c = k % COLS;
              const hot = hotspots.has(`${r}-${c}`);
              return (
                <span
                  key={k}
                  className={`aspect-square rounded-full ${hot ? "bg-[#ff9d4d] shadow-[0_0_8px_#ff9d4d]" : "bg-white/35"}`}
                />
              );
            })}
          </div>
          <p className="mt-4 font-mono text-[0.6rem] text-white/75">Top clusters · Patna · Gaya · Ranchi</p>
        </div>
      </Column>
    </div>
  );
}

function Column({ n, title, body, children }: { n: number; title: string; body: string; children: React.ReactNode }) {
  return (
    <article data-reveal style={{ "--d": n - 1 } as React.CSSProperties} className="flex flex-col">
      <p className="font-mono text-sm tracking-[0.2em] text-muted">[{n}]</p>
      <h3 className="mt-4 text-xl font-semibold">{title}</h3>
      <p className="mt-3 max-w-sm leading-relaxed text-muted">{body}</p>
      <div className="relative mt-8 mb-10">{children}</div>
    </article>
  );
}

function WidgetHead({ title, light = false }: { title: string; light?: boolean }) {
  return <p className={`text-[1rem] font-medium ${light ? "text-white" : "text-fg"}`}>{title}</p>;
}

function Kpi({ label, value, className = "" }: { label: string; value: string; className?: string }) {
  return (
    <div className={className}>
      <p>{label}</p>
      <p className="mt-1 font-mono text-[0.85rem] text-fg">{value}</p>
    </div>
  );
}
