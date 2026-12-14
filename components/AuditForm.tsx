"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { leadSchema } from "@/lib/lead";
import { site } from "@/lib/site";

const channelOptions = ["Amazon", "Flipkart", "Myntra", "Nykaa", "Blinkit", "Zepto", "Instamart", "Offline / retail"];

const field =
  "mt-2 w-full rounded-xl border border-rule bg-bg px-4 py-3 text-base outline-none transition focus:border-fg focus:ring-2 focus:ring-banana";

type State = { status: "idle" | "ok" | "error"; message?: string; fieldErrors?: Record<string, string> };

export function AuditForm({ intent = "audit" }: { intent?: "audit" | "call" }) {
  const [state, setState] = useState<State>({ status: "idle" });
  const [pending, setPending] = useState(false);
  // When the form became interactive. Submits faster than 3s are treated as bots.
  const startedAt = useRef(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);

    // Bot traps: a hidden field humans never fill, and a minimum time on the page.
    if (fd.get("botcheck") || Date.now() - startedAt.current < 3000) {
      setState({ status: "ok" });
      return;
    }

    const parsed = leadSchema.safeParse({
      name: fd.get("name"),
      email: fd.get("email"),
      brand: fd.get("brand"),
      website: fd.get("website") ?? "",
      phone: fd.get("phone") ?? "",
      revenue: fd.get("revenue"),
      cod: fd.get("cod"),
      channels: fd.getAll("channels").map(String),
      note: fd.get("note") ?? "",
    });
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) fieldErrors[String(issue.path[0])] ??= issue.message;
      setState({ status: "error", message: "A couple of fields need another look.", fieldErrors });
      return;
    }

    const d = parsed.data;
    const kind = intent === "call" ? "Call request" : "Audit request";
    setPending(true);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: site.web3formsKey,
          subject: `${kind}: ${d.brand} (₹${d.revenue} Cr, COD ${d.cod}%)`,
          from_name: "BuzBanana website",
          "Request type": kind,
          name: d.name,
          email: d.email, // Web3Forms uses this as the reply-to address
          Brand: d.brand,
          Website: d.website || "-",
          WhatsApp: d.phone || "-",
          "Annual revenue (₹ Cr)": d.revenue,
          "COD share (%)": d.cod,
          Channels: d.channels.join(", ") || "-",
          Note: d.note || "-",
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { success?: boolean };
      if (!res.ok || !json.success) throw new Error(`Web3Forms ${res.status}`);
      setState({ status: "ok" });
    } catch (err) {
      console.error("[form] send failed", err);
      setState({
        status: "error",
        message: `Something broke on our side. Please email ${site.email} or call ${site.phones[0].label} instead.`,
      });
    } finally {
      setPending(false);
    }
  }

  if (state.status === "ok") {
    return (
      <div className="rounded-3xl bg-banana p-8 text-on-banana sm:p-10" role="status">
        <p className="display text-5xl">Got it.</p>
        <p className="mt-4 text-lg">
          {intent === "call"
            ? "We'll reply within one working day with a few times for a call. Bring your questions; no slides, no pressure."
            : "We'll reply within one working day with a short access checklist. Nothing gets connected until you say so."}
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
    <form onSubmit={onSubmit} className="space-y-6" noValidate>
      {/* bot trap: hidden from people, filled in by bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Leave this empty
          <input type="checkbox" name="botcheck" tabIndex={-1} />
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
        Anything we should know? <span className="font-normal text-muted">(optional)</span>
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
