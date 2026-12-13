"use client";

import { useEffect, useRef, useState } from "react";

type Step = { label: string; amount: number; kind: "start" | "cost" | "subtotal"; note?: string };

// One illustrative ₹1,000 COD-heavy supplement order, followed all the way to the bank.
const steps: Step[] = [
  { label: "Order value on Shopify", amount: 1000, kind: "start", note: "What the dashboard celebrates" },
  { label: "Discount code", amount: -80, kind: "cost" },
  { label: "GST (18%, inclusive)", amount: -140, kind: "cost" },
  { label: "Product cost", amount: -230, kind: "cost" },
  { label: "CM1: after product cost", amount: 550, kind: "subtotal" },
  { label: "Shipping & packing", amount: -90, kind: "cost" },
  { label: "Cash-on-delivery & payment fees", amount: -25, kind: "cost" },
  { label: "Orders that come back, shared across all", amount: -70, kind: "cost", note: "1 in 5 orders comes back undelivered, at ₹350 each" },
  { label: "CM2: after delivery & returns", amount: 365, kind: "subtotal" },
  { label: "Ad spend per order", amount: -290, kind: "cost", note: "Ads show a 3.4× return. Looks healthy." },
  { label: "CM3: what you kept", amount: 75, kind: "subtotal" },
];

// Running total after each step
const totals = steps.reduce<number[]>((acc, s, i) => {
  if (s.kind === "start" || s.kind === "subtotal") acc.push(s.amount);
  else acc.push((acc[i - 1] ?? 0) + s.amount);
  return acc;
}, []);

export function CmLadder() {
  const wrap = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(steps.length - 1); // SSR / no-JS / reduced motion: final state

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const travel = r.height - window.innerHeight;
        const p = travel > 0 ? Math.min(1, Math.max(0, -r.top / travel)) : 1;
        setActive(Math.min(steps.length - 1, Math.floor(p * steps.length * 1.04)));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const total = totals[active];
  const done = active === steps.length - 1;

  return (
    <div ref={wrap} className="relative h-[260vh] max-md:h-[220vh]">
      <div className="sticky top-16 flex min-h-[calc(100dvh-4rem)] flex-col justify-center py-8">
        <div className="card grid items-start gap-10 p-6 sm:p-10 lg:grid-cols-12">
          {/* Big running number + bar */}
          <div className="lg:col-span-6">
            <p className="eyebrow">
              {steps[active].kind === "cost" ? `Left after ${steps[active].label.toLowerCase()}` : steps[active].label}
            </p>
            <p
              className={`num mt-3 text-[clamp(3.8rem,11vw,8.5rem)] font-medium leading-none tracking-tight transition-colors duration-300 ${
                done ? "text-loss" : "text-ink"
              }`}
              aria-live="polite"
            >
              ₹{total.toLocaleString("en-IN")}
            </p>
            <div className="mt-8 h-3 w-full overflow-hidden rounded-full bg-surface ring-1 ring-rule" aria-hidden="true">
              <div
                className={`h-full rounded-full transition-[width,background] duration-700 ease-out ${
                  done ? "bg-loss" : "bg-gradient-to-r from-lemon to-gold"
                }`}
                style={{ width: `${(total / 1000) * 100}%` }}
              />
            </div>
            <p className="mt-6 max-w-md text-muted">
              {done ? (
                <>
                  Your ads report a <strong className="text-fg">3.4× return</strong>. You kept{" "}
                  <strong className="text-fg">₹75 on a ₹1,000 order</strong>. That gap is what BuzBanana shows you every
                  morning, for every order, product and channel.
                </>
              ) : (
                steps[active].note ?? "Keep scrolling. The order isn't done costing you yet."
              )}
            </p>
          </div>

          {/* The ladder itself */}
          <ol className="lg:col-span-5 lg:col-start-8">
            {steps.map((s, i) => {
              const shown = i <= active;
              return (
                <li
                  key={s.label}
                  className={`flex items-baseline justify-between gap-4 py-2 transition-all duration-500 ${
                    s.kind === "subtotal" ? "border-t border-rule-strong font-semibold text-accent" : "border-t border-rule"
                  } ${shown ? "opacity-100" : "translate-x-2 opacity-15"}`}
                >
                  <span className={s.kind === "subtotal" ? "font-serif text-xl" : "text-[0.95rem]"}>{s.label}</span>
                  <span className={`num ${s.kind === "cost" ? "text-loss" : ""}`}>
                    {s.kind === "cost" ? "−" : ""}₹{Math.abs(s.amount).toLocaleString("en-IN")}
                  </span>
                </li>
              );
            })}
            <li className="pt-3 text-xs text-muted">Illustrative order. Your audit uses your real numbers.</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
