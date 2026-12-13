"use client";

import { useActionState, useEffect, useRef } from "react";
import { submitAudit, type AuditState } from "@/app/audit/actions";

const channelOptions = ["Amazon", "Flipkart", "Myntra", "Nykaa", "Blinkit", "Zepto", "Instamart", "Offline / retail"];

const field =
  "mt-2 w-full rounded-xl border border-rule bg-bg px-4 py-3 text-base outline-none transition focus:border-fg focus:ring-2 focus:ring-banana";

export function AuditForm({ intent = "audit" }: { intent?: "audit" | "call" }) {
  const [state, action, pending] = useActionState<AuditState, FormData>(submitAudit, { status: "idle" });
  // Records when the form became interactive (bot check). A ref avoids a re-render.
  const startedAt = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (startedAt.current) startedAt.current.value = String(Date.now());
  }, []);

  if (state.status === "ok") {
    return (
      <div className="rounded-3xl bg-banana p-8 text-on-banana sm:p-10" role="status">
        <p className="display text-5xl">Got it.</p>
        <p className="mt-4 text-lg">
          {intent === "call"
            ? "I'll reply within one working day with a few times for a call. Bring your questions; no slides, no pressure."
            : "I'll reply within one working day with a short access checklist. Nothing gets connected until you say so."}
        </p>
      </div>
    );
  }

  const err = (k: string) =>
    state.fieldErrors?.[k] ? (
      <p id={`${k}-err`} className="mt-1.5 text-sm text-loss">
        {state.fieldErrors[k]}
      </p>
    ) : null;

  return (
    <form action={action} className="space-y-6" noValidate>
      {/* bot traps */}
      <input ref={startedAt} type="hidden" name="t" defaultValue="0" />
      <input type="hidden" name="intent" value={intent} />
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Company URL
          <input type="text" name="company_url" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block font-semibold">
          Your name
          <input name="name" autoComplete="name" required className={field} aria-describedby="name-err" />
          {err("name")}
        </label>
        <label className="block font-semibold">
          Work email
          <input name="email" type="email" autoComplete="email" required className={field} aria-describedby="email-err" />
          {err("email")}
        </label>
        <label className="block font-semibold">
          Brand
          <input name="brand" autoComplete="organization" required className={field} aria-describedby="brand-err" />
          {err("brand")}
        </label>
        <label className="block font-semibold">
          Website <span className="font-normal text-muted">(optional)</span>
          <input name="website" type="url" inputMode="url" placeholder="https://" className={field} />
        </label>
        <label className="block font-semibold">
          Annual revenue
          <select name="revenue" required defaultValue="" className={field} aria-describedby="revenue-err">
            <option value="" disabled>
              Pick a range
            </option>
            <option value="<10">Under ₹10 Cr</option>
            <option value="10-25">₹10–25 Cr</option>
            <option value="25-50">₹25–50 Cr</option>
            <option value="50-100">₹50–100 Cr</option>
            <option value="100+">₹100 Cr+</option>
          </select>
          {err("revenue")}
        </label>
        <label className="block font-semibold">
          Share of cash-on-delivery orders
          <select name="cod" required defaultValue="" className={field} aria-describedby="cod-err">
            <option value="" disabled>
              Pick a range
            </option>
            <option value="<20">Under 20%</option>
            <option value="20-40">20–40%</option>
            <option value="40-60">40–60%</option>
            <option value="60+">Over 60%</option>
            <option value="unsure">Not sure</option>
          </select>
          {err("cod")}
        </label>
      </div>

      <fieldset>
        <legend className="font-semibold">
          Where else do you sell? <span className="font-normal text-muted">(besides your website)</span>
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {channelOptions.map((c) => (
            <label key={c} className="cursor-pointer">
              <input type="checkbox" name="channels" value={c} className="peer sr-only" />
              <span className="inline-block rounded-full px-4 py-2 text-sm ring-1 ring-rule transition peer-checked:bg-fg peer-checked:text-bg peer-checked:ring-fg peer-focus-visible:ring-2 peer-focus-visible:ring-banana">
                {c}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="block font-semibold">
        WhatsApp number <span className="font-normal text-muted">(optional, for the sample digest)</span>
        <input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91" className={field} />
      </label>

      <label className="block font-semibold">
        Anything I should know? <span className="font-normal text-muted">(optional)</span>
        <textarea name="note" rows={3} className={field} placeholder="e.g. our Blinkit payouts never match the POs" />
      </label>

      {state.status === "error" && state.message && (
        <p className="rounded-xl bg-loss/10 px-4 py-3 text-loss" role="alert">
          {state.message}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-5 pt-2">
        <button type="submit" disabled={pending} className="btn btn-primary disabled:opacity-60">
          {pending ? "Sending…" : intent === "call" ? "Request a call" : "Request my audit"}
          <span className="arrow" aria-hidden="true">
            →
          </span>
        </button>
        <p className="text-sm text-muted">{intent === "call" ? "A short, no-pressure chat. No newsletter, no spam." : "Audit slots are limited. No newsletter, no spam."}</p>
      </div>
    </form>
  );
}
