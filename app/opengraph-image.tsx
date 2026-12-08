import { ogImage, ogSize } from "@/lib/og";

export const alt = "BuzBanana: your ROAS looks great, your margin doesn't.";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ title: "Your ROAS looks great. Your margin doesn't.", kicker: "D2C profit, reconciled" });
}
