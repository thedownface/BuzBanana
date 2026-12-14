import { z } from "zod";

export const leadSchema = z.object({
  name: z.string().trim().min(2, "Your name, please").max(80),
  email: z.string().trim().email("That email doesn't look right").max(120),
  brand: z.string().trim().min(2, "Which brand?").max(80),
  website: z.string().trim().max(200).optional().default(""),
  phone: z.string().trim().max(20).optional().default(""),
  revenue: z.enum(["<10", "10-25", "25-50", "50-100", "100+"], { message: "Pick a range" }),
  cod: z.enum(["<20", "20-40", "40-60", "60+", "unsure"], { message: "Pick a range" }),
  channels: z.array(z.string().max(30)).max(12).default([]),
  note: z.string().trim().max(1500).optional().default(""),
});

export type Lead = z.infer<typeof leadSchema>;
