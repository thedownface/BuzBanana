"use server";

import { z } from "zod";
import { Resend } from "resend";

export type AuditState = { status: "idle" | "ok" | "error"; message?: string; fieldErrors?: Record<string, string> };

const schema = z.object({
  name: z.string().trim().min(2, "Your name, please").max(80),
  email: z.string().trim().email("That email doesn't look right").max(120),
  brand: z.string().trim().min(2, "Which brand?").max(80),
  website: z.string().trim().max(200).optional().default(""),
  phone: z.string().trim().max(20).optional().default(""),
  revenue: z.enum(["<10", "10-25", "25-50", "50-100", "100+"]),
  cod: z.enum(["<20", "20-40", "40-60", "60+", "unsure"]),
  channels: z.array(z.string().max(30)).max(12).default([]),
  note: z.string().trim().max(1500).optional().default(""),
});

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function submitAudit(_prev: AuditState, formData: FormData): Promise<AuditState> {
  // Bot traps: a hidden field humans never fill, and a minimum time on the page.
  const honeypot = String(formData.get("company_url") ?? "");
  const startedAt = Number(formData.get("t") ?? 0);
  // startedAt is 0 when JS never ran (no-JS submit), so only the honeypot applies then.
  if (honeypot || (startedAt > 0 && Date.now() - startedAt < 3000)) {
    return { status: "ok" }; // pretend success; don't teach bots anything
  }

  const parsed = schema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    brand: formData.get("brand"),
    website: formData.get("website") ?? "",
    phone: formData.get("phone") ?? "",
    revenue: formData.get("revenue"),
    cod: formData.get("cod"),
    channels: formData.getAll("channels").map(String),
    note: formData.get("note") ?? "",
  });

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0]);
      fieldErrors[key] ??= issue.message;
    }
    return { status: "error", message: "A couple of fields need another look.", fieldErrors };
  }

  const d = parsed.data;
  const isCall = formData.get("intent") === "call";
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.AUDIT_TO_EMAIL;
  const from = process.env.AUDIT_FROM_EMAIL ?? "BuzBanana <audit@buzbanana.com>";

  if (!apiKey || !to) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("[audit] RESEND_API_KEY / AUDIT_TO_EMAIL not set. Submission:", d);
      return { status: "ok" };
    }
    return { status: "error", message: "The form isn't connected yet. Email hello@buzbanana.com and I'll reply the same day." };
  }

  const rows: [string, string][] = [
    ["Name", d.name],
    ["Email", d.email],
    ["Brand", d.brand],
    ["Website", d.website || "-"],
    ["WhatsApp", d.phone || "-"],
    ["Annual revenue (₹ Cr)", d.revenue],
    ["COD share (%)", d.cod],
    ["Channels", d.channels.join(", ") || "-"],
    ["Note", d.note || "-"],
  ];

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: d.email,
      subject: `${isCall ? "Call request" : "Audit request"}: ${d.brand} (₹${d.revenue} Cr, COD ${d.cod}%)`,
      text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
      html: `<table cellpadding="6" style="font-family:system-ui;font-size:14px">${rows
        .map(([k, v]) => `<tr><td style="color:#666">${escape(k)}</td><td><b>${escape(v)}</b></td></tr>`)
        .join("")}</table>`,
    });
    if (error) throw new Error(error.message);
  } catch (err) {
    console.error("[audit] send failed", err);
    return { status: "error", message: "Something broke on my side. Please email hello@buzbanana.com instead." };
  }

  return { status: "ok" };
}
