"use client";

import { useEffect, useRef, useState } from "react";

type Step = { label: string; amount: number; kind: "start" | "cost" | "subtotal"; note?: string };

// One illustrative ₹1,000 COD-heavy supplement order, followed all the way to the bank.
const steps: Step[] = [
  { label: "Order value on Shopify", amount: 1000, kind: "start", note: "What the dashboard celebrates" },
  { label: "Discount code", amount: -80, kind: "cost" },
  { label: "GST (18%, inclusive)", amount: -140, kind: "cost" },
  { label: "Product cost (COGS)", amount: -230, kind: "cost" },
  { label: "CM1", amount: 550, kind: "subtotal" },
  { label: "Shipping & packing", amount: -90, kind: "cost" },
  { label: "COD & gateway fees", amount: -25, kind: "cost" },
  { label: "RTO, spread over every order", amount: -70, kind: "cost", note: "20% of orders come back × ₹350" },
  { label: "CM2", amount: 365, kind: "subtotal" },
  { label: "Meta + Google ads per order", amount: -290, kind: "cost", note: "ROAS 3.4×. Looks healthy." },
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
    setActive(0);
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
        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* Big running number + bar */}
          <div className="lg:col-span-6">
            <p className="eyebrow">{steps[active].label}</p>
            <p
              className={`num mt-2 text-[clamp(4.5rem,15vw,11rem)] font-bold leading-none transition-colors duration-300 ${
                done ? "text-loss" : ""
              }`}
              aria-live="polite"
            >
              ₹{total.toLocaleString("en-IN")}
            </p>
            <div className="mt-6 h-5 w-full overflow-hidden rounded-full bg-card ring-1 ring-rule" aria-hidden="true">
              <div
                className={`h-full rounded-full transition-[width,background-color] duration-500 ease-out ${done ? "bg-loss" : "bg-banana"}`}
                style={{ width: `${(total / 1000) * 100}%` }}
              />
            </div>
            <p className="mt-6 max-w-md text-muted">
              {done ? (
                <>
                  Meta says <strong className="text-fg">3.4× ROAS</strong>. You kept{" "}
                  <strong className="text-fg">₹75 on a ₹1,000 order</strong>. That gap is what BuzBanana shows you every
                  morning, per order, per SKU, per channel.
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
                    s.kind === "subtotal" ? "border-t border-fg font-bold" : "border-t border-rule"
                  } ${shown ? "opacity-100" : "translate-x-2 opacity-15"}`}
                >
                  <span className={s.kind === "subtotal" ? "font-display text-lg font-extrabold" : ""}>{s.label}</span>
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
