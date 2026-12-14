// Single source of truth for brand facts, plans and the statistics quoted on the site.
// Change a value here and the home page, plans page, calculator defaults and schema all follow.

export const site = {
  name: "BuzBanana",
  url: "https://buzbanana.com",
  tagline: "True profit for Indian D2C brands",
  description:
    "BuzBanana joins your Shopify, Shiprocket, Razorpay, Meta, Google, Amazon, Flipkart and quick-commerce data into one RTO-adjusted contribution margin P&L. Updated daily, as a live dashboard or a summary by email or WhatsApp.",
  locale: "en_IN",
  city: "Bengaluru",
  region: "Karnataka",
  country: "IN",
  email: "info@buzbanana.com",
  // Shown on the contact page and footer. `tel` is the dialable form.
  phones: [
    { label: "+91 91132 50660", tel: "+919113250660" },
    { label: "+91 95711 15950", tel: "+919571115950" },
  ],
  team: [
    { name: "Faizan Khan", email: "faizan.khan@buzbanana.com" },
    { name: "Chankit Singh", email: "chankit.singh@buzbanana.com" },
  ],
  founder: {
    name: "Faizan",
    role: "Founder. Data engineer.",
  },
  // Web3Forms access key: audit and call requests are emailed to the inbox this key belongs to.
  // It is meant to be public (it only allows sending to that inbox).
  web3formsKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "d86c7a95-d3d1-4193-b8db-e76c0d4af1f4",
  // Paste a Calendly / Cal.com / Google Calendar booking link here. While it's empty,
  // every "Book a call" button goes to the /contact form instead.
  bookingUrl: "",
  // Fill these in when the profiles exist. Empty strings are skipped everywhere.
  social: {
    linkedin: "",
    instagram: "",
    x: "",
  },
} as const;

export const nav = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/pricing", label: "Plans" },
  { href: "/rto-calculator", label: "RTO calculator" },
  { href: "/blog", label: "Notes" },
] as const;

export type Source = { label: string; href: string };

export const sources = {
  clickpost: {
    label: "ClickPost, FY2026 D2C network data",
    href: "https://www.clickpost.ai/",
  },
  startuptalky: {
    label: "StartupTalky, agency and industry estimates",
    href: "https://startuptalky.com/",
  },
  unicommerce: {
    label: "Unicommerce, vendor estimate",
    href: "https://unicommerce.com/",
  },
  echai: {
    label: "eChai, D2C contribution margin ladder",
    href: "https://echai.ventures/",
  },
} satisfies Record<string, Source>;

export const stats = {
  codRto: 37.51,
  prepaidRto: 5.28,
  costPerRto: 350,
  perPointPer100Cr: 2920000, // ₹ per RTO percentage point per year on ₹100 Cr GMV
  healthCodRto: "18–29%",
  fashionCodRto: "21–32%",
  firstOrderRto: 29,
  repeatOrderRto: 22,
  qcommTake: "30–35%",
  qcommCommission: "15–25%",
  marketplaceLeak: "2–3%",
} as const;

export type Plan = {
  id: string;
  name: string;
  bestFor: string;
  blurb: string;
  includes: string[];
  cta: { label: string; href: string };
  featured?: boolean;
};

export const plans: Plan[] = [
  {
    id: "pilot",
    name: "Pilot",
    bestFor: "Try it on your own data",
    blurb:
      "A short, fixed engagement: your website, courier, payment gateway and ads joined into one P&L, so you can judge it on your own numbers.",
    includes: [
      "Daily profit, returns and product screens",
      "Profit update by email or WhatsApp, daily or weekly",
      "Sales, returns and stock cross-checked before you see anything",
      "Clear success criteria agreed up front",
    ],
    cta: { label: "Get a custom plan", href: "/contact" },
  },
  {
    id: "pulse",
    name: "Profit Pulse",
    bestFor: "Mostly selling on your own site",
    blurb: "For brands that sell mostly on their own site and want the real number every morning.",
    includes: [
      "Your website, courier, payment gateway, and Meta and Google ads",
      "All core dashboards",
      "Profit update by email or WhatsApp, daily or weekly",
      "Monthly review call",
    ],
    cta: { label: "Get a custom plan", href: "/contact" },
  },
  {
    id: "omni",
    name: "Omnichannel P&L",
    bestFor: "Website + marketplaces + quick commerce",
    blurb: "For brands on marketplaces and quick commerce who want every channel on one page.",
    includes: [
      "Everything in Profit Pulse",
      "Amazon and Flipkart payouts checked against what you're owed",
      "Quick-commerce apps like Blinkit, Zepto or Instamart",
      "Repeat-customer profit, by channel",
      "Weekly call",
    ],
    cta: { label: "Get a custom plan", href: "/contact" },
    featured: true,
  },
  {
    id: "cfo",
    name: "CFO Pack",
    bestFor: "Fundraise, board or acquisition ahead",
    blurb: "For brands heading into a fundraise, board meeting or acquisition conversation.",
    includes: [
      "Everything in Omnichannel P&L",
      "Every marketplace and quick-commerce payout checked",
      "Ties into your accounts (e.g. Tally)",
      "Ask questions about your numbers in plain English",
      "India-hosted option",
      "Board-ready monthly pack",
    ],
    cta: { label: "Get a custom plan", href: "/contact" },
  },
];

export const channels = [
  "Shopify",
  "Shiprocket",
  "Razorpay",
  "Cashfree",
  "Meta Ads",
  "Google Ads",
  "Amazon",
  "Flipkart",
  "Blinkit",
  "Zepto",
  "Instamart",
  "Myntra",
  "Nykaa",
  "Unicommerce",
  "Tally",
] as const;

export const faqs: { q: string; a: string }[] = [
  {
    q: "Our store reports and a spreadsheet work fine. Why pay for this?",
    a: "Your store's reports can't see courier bills, returned orders, ad spend and marketplace fees together, per order and per product. The free audit puts the sales number you see today next to what you actually kept. The gap is usually the surprise.",
  },
  {
    q: "What happens to our customer data?",
    a: "Access is read-only. Names, phone numbers and emails are hashed or dropped the moment they arrive; the margin maths only needs pincode, city and a hashed customer ID. You get a DPA with DPDP security clauses, an NDA on request, and everything is deleted within 30 days if you leave.",
  },
  {
    q: "Isn't this expensive?",
    a: "It costs less than one analyst, and you also get the data setup an analyst usually can't build. If the audit doesn't show recoverable margin well above the monthly fee, don't buy it.",
  },
  {
    q: "We're about to hire an analyst.",
    a: "Good. They'll use this instead of spending their first months collecting data. If you'd rather bring it all in-house later, everything built for you is handed over and yours to keep.",
  },
  {
    q: "We don't use Shopify or Shiprocket. Will this work for us?",
    a: "Yes. Those are just common examples. If your store, courier, payment gateway or marketplace lets you download a report, we can work with it. Tell us what you use on the audit form.",
  },
  {
    q: "We already have an analytics tool.",
    a: "Keep it. Most are built for US brands and focus on which ad got the sale. BuzBanana covers what they don't see: cash on delivery, returned orders, Indian marketplace payouts and quick-commerce deductions.",
  },
  {
    q: "How do you get numbers from Blinkit, Zepto and Instamart?",
    a: "These apps don't connect directly to outside tools. Your team simply forwards the reports and payment statements they already get by email, and we take it from there, including the ad charges and penalties they deduct.",
  },
  {
    q: "How long until we see our numbers?",
    a: "Usually within a couple of weeks. We bring in your history first, then we cross-check sales, returns and stock so nothing goes live until it all adds up.",
  },
  {
    q: "We're new, or haven't launched yet. Is this too early for us?",
    a: "No. A few weeks of sales is enough to start, and the numbers get sharper every week. If you haven't launched, we set everything up before your first order, so you know your real profit per order from day one instead of finding out months later.",
  },
];

export function formatINR(value: number): string {
  return "₹" + Math.round(value).toLocaleString("en-IN");
}

// ₹12.4L, ₹3.21 Cr, ₹8,400
export function formatINRCompact(value: number): string {
  const v = Math.abs(value);
  const sign = value < 0 ? "−" : "";
  if (v >= 1e7) return `${sign}₹${(v / 1e7).toFixed(v >= 1e8 ? 1 : 2)} Cr`;
  if (v >= 1e5) return `${sign}₹${(v / 1e5).toFixed(1)}L`;
  return sign + formatINR(v);
}

/** Where every "Book a call" button points: the booking link if set, otherwise the contact form. */
export const callHref: string = site.bookingUrl || "/contact";
export const callIsExternal = callHref.startsWith("http");
