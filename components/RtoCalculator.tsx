"use client";

import { useId, useState } from "react";
import { formatINR, formatINRCompact, stats } from "@/lib/site";

type Inputs = {
  orders: number; // shipped orders per month
  aov: number;
  codShare: number; // %
  codRto: number; // %
  prepaidRto: number; // %
  costPerRto: number;
};

const defaults: Inputs = {
  orders: 10000,
  aov: 1200,
  codShare: 60,
  codRto: 30,
  prepaidRto: Math.round(stats.prepaidRto),
  costPerRto: stats.costPerRto,
};

export function compute(i: Inputs) {
  const cod = i.codShare / 100;
  const rtos = i.orders * (cod * (i.codRto / 100) + (1 - cod) * (i.prepaidRto / 100));
  const monthly = rtos * i.costPerRto;
  const blendedRto = (rtos / i.orders) * 100;
  const gmv = i.orders * i.aov;
  const perPointYear = i.orders * 0.01 * i.costPerRto * 12;
  // Shift 10% of all orders from COD to prepaid
  const shift = Math.min(0.1, cod);
  const shiftSaving = i.orders * shift * ((i.codRto - i.prepaidRto) / 100) * i.costPerRto;
  return { rtos, monthly, annual: monthly * 12, blendedRto, pctOfGmv: gmv ? (monthly / gmv) * 100 : 0, perPointYear, shiftSaving };
}

export function RtoCalculator() {
  const [v, setV] = useState<Inputs>(defaults);
  const r = compute(v);
  const set = (k: keyof Inputs) => (n: number) => setV((s) => ({ ...s, [k]: n }));

  return (
    <div className="grid gap-px overflow-hidden rounded-3xl border border-rule bg-rule shadow-[var(--shadow-lift)] lg:grid-cols-12">
      <div className="space-y-7 bg-bg p-6 sm:p-10 lg:col-span-6">
        <Field label="Shipped orders a month" value={v.orders} onChange={set("orders")} min={500} max={200000} step={500} format={(n) => n.toLocaleString("en-IN")} />
        <Field label="Average order value" value={v.aov} onChange={set("aov")} min={200} max={5000} step={50} format={formatINR} />
        <Field label="Share of orders on COD" value={v.codShare} onChange={set("codShare")} min={0} max={100} step={1} format={(n) => `${n}%`} />
        <Field
          label="RTO rate on COD orders"
          hint={`Network average ${stats.codRto}%; health & wellness ${stats.healthCodRto}`}
          value={v.codRto}
          onChange={set("codRto")}
          min={0}
          max={60}
          step={0.5}
          format={(n) => `${n}%`}
        />
        <Field label="RTO rate on prepaid orders" value={v.prepaidRto} onChange={set("prepaidRto")} min={0} max={20} step={0.5} format={(n) => `${n}%`} />
        <Field
          label="Cost of one RTO"
          hint="Forward + return shipping, COD handling, packaging, damage"
          value={v.costPerRto}
          onChange={set("costPerRto")}
          min={100}
          max={800}
          step={10}
          format={formatINR}
        />
        <button type="button" onClick={() => setV(defaults)} className="text-sm text-muted underline underline-offset-2 hover:text-fg">
          Reset to defaults
        </button>
      </div>

      <div className="flex flex-col bg-[#111] p-6 text-[#F3EFE6] sm:p-10 lg:col-span-6" aria-live="polite">
        <p className="font-mono text-xs uppercase tracking-[0.08em] opacity-60">RTO is costing you</p>
        <p className="num mt-3 text-[clamp(3.5rem,9vw,6.5rem)] font-bold leading-none text-banana">{formatINRCompact(r.annual)}</p>
        <p className="mt-2 text-lg opacity-80">a year · {formatINRCompact(r.monthly)} a month</p>

        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-white/20 pt-6">
          <Out label="Orders returned a month" value={Math.round(r.rtos).toLocaleString("en-IN")} />
          <Out label="Blended RTO rate" value={`${r.blendedRto.toFixed(1)}%`} />
          <Out label="As a share of GMV" value={`${r.pctOfGmv.toFixed(1)}%`} />
          <Out label="Each 1-point RTO cut saves" value={`${formatINRCompact(r.perPointYear)}/yr`} />
        </dl>

        <div className="mt-8 rounded-2xl bg-banana p-5 text-on-banana">
          <p className="text-sm">
            Move 10% of your orders from COD to prepaid and you save about{" "}
            <strong className="num">{formatINRCompact(r.shiftSaving)}</strong> a month, before counting the faster cash.
          </p>
        </div>
        <p className="mt-auto pt-8 font-mono text-xs leading-relaxed opacity-60">
          RTOs = orders × (COD% × COD RTO% + prepaid% × prepaid RTO%)
          <br />
          Cost = RTOs × cost per RTO
        </p>
      </div>
    </div>
  );
}

function Field({
  label,
  hint,
  value,
  onChange,
  min,
  max,
  step,
  format,
}: {
  label: string;
  hint?: string;
  value: number;
  onChange: (n: number) => void;
  min: number;
  max: number;
  step: number;
  format: (n: number) => string;
}) {
  const id = useId();
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="font-semibold">
          {label}
        </label>
        <input
          type="number"
          aria-label={`${label} (exact value)`}
          value={value}
          min={min}
          step={step}
          onChange={(e) => {
            const n = Number(e.target.value);
            if (Number.isFinite(n) && n >= 0) onChange(n);
          }}
          className="num w-28 rounded-lg border border-rule bg-transparent px-2 py-1 text-right focus:border-fg"
        />
      </div>
      {hint && <p className="mt-0.5 text-sm text-muted">{hint}</p>}
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={Math.min(max, value)}
        aria-valuetext={format(value)}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3"
      />
    </div>
  );
}

function Out({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-sm opacity-60">{label}</dt>
      <dd className="num mt-1 text-2xl font-bold">{value}</dd>
    </div>
  );
}
