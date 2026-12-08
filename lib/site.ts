// Single source of truth for brand facts, prices and the statistics quoted on the site.
// Change a number here and the home page, pricing page, calculator defaults and schema all follow.

export const site = {
  name: "BuzBanana",
  url: "https://buzbanana.com",
  tagline: "True profit for Indian D2C brands",
  description:
    "BuzBanana joins your Shopify, Shiprocket, Razorpay, Meta, Google, Amazon, Flipkart and quick-commerce data into one RTO-adjusted contribution margin P&L. Updated daily, sent to your WhatsApp every Monday.",
  locale: "en_IN",
  city: "Bengaluru",
  region: "Karnataka",
  country: "IN",
  email: "hello@buzbanana.com",
  founder: {
    name: "Faizan",
    role: "Founder. Data engineer.",
  },
  // Fill these in when the profiles exist. Empty strings are skipped everywhere.
  social: {
    linkedin: "",
    instagram: "",
    x: "",
  },
} as const;

export const nav = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/pricing", label: "Pricing" },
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
  price: string;
  unit: string;
  setup?: string;
  priceValue: number; // lowest monthly (or one-off) INR value, for schema.org
  blurb: string;
  includes: string[];
  cta: { label: string; href: string };
  featured?: boolean;
};

export const plans: Plan[] = [
  {
    id: "pilot",
    name: "Paid pilot",
    price: "₹40k–60k",
    unit: "one-off, 3–4 weeks",
    priceValue: 40000,
    blurb:
      "Your website, courier, payment gateway and ads joined into one P&L. Credited against month one if you continue.",
    includes: [
      "Daily P&L, RTO & COD and SKU screens",
      "Monday WhatsApp digest",
      "Reconciled to Shopify and gateway settlements within ±2%",
      "50% upfront, 50% on sign-off",
    ],
    cta: { label: "Start with a free audit", href: "/audit" },
  },
  {
    id: "pulse",
    name: "Profit Pulse",
    price: "₹30,000",
    unit: "/month",
    setup: "+ ₹25,000 one-time setup",
    priceValue: 30000,
    blurb: "For brands that sell mostly on their own site and want the real number every morning.",
    includes: [
      "Shopify, Shiprocket, Razorpay, Meta and Google Ads",
      "All five dashboards",
      "Monday WhatsApp digest",
      "30-minute monthly review",
    ],
    cta: { label: "Book an audit", href: "/audit" },
  },
  {
    id: "omni",
    name: "Omnichannel P&L",
    price: "₹60,000",
    unit: "/month",
    setup: "+ ₹50,000 one-time setup",
    priceValue: 60000,
    blurb: "For brands on marketplaces and quick commerce who want every channel on one page.",
    includes: [
      "Everything in Profit Pulse",
      "Amazon and Flipkart settlement reconciliation",
      "1–2 quick-commerce feeds (Blinkit, Zepto, Instamart)",
      "Cohorts and CM2 LTV by channel",
      "Weekly call",
    ],
    cta: { label: "Book an audit", href: "/audit" },
    featured: true,
  },
  {
    id: "cfo",
    name: "CFO Pack",
    price: "₹1.2L",
    unit: "/month",
    priceValue: 120000,
    blurb: "For brands heading into a fundraise, board meeting or acquisition conversation.",
    includes: [
      "Everything in Omnichannel P&L",
      "Full marketplace and quick-commerce reconciliation",
      "Tally sync",
      "Ask-your-P&L assistant over your own data",
      "India-hosted option",
      "Board-ready monthly pack",
    ],
    cta: { label: "Talk it through", href: "/audit" },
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
    q: "Shopify reports and a spreadsheet work fine for us. Why pay for this?",
    a: "Shopify can't join ad spend, RTO, courier charges and marketplace fees per order and per SKU. The free audit puts your Shopify revenue next to your delivered CM2. The gap between the two is usually the surprise.",
  },
  {
    q: "What happens to our customer data?",
    a: "Access is read-only. Names, phone numbers and emails are hashed or dropped the moment they arrive; the margin maths only needs pincode, city and a hashed customer ID. You get a DPA with DPDP security clauses, an NDA on request, and everything is deleted within 30 days if you leave.",
  },
  {
    q: "Isn't this expensive?",
    a: "It costs less than one analyst, and you also get the data engineering an analyst usually can't do. If the audit doesn't show recoverable margin worth at least five times the monthly fee, don't buy it.",
  },
  {
    q: "We're about to hire an analyst.",
    a: "Good. They'll use this instead of spending their first three months building pipelines. If you'd rather bring it all in-house later, there's a handover package: the dbt models and dashboards built for you are yours.",
  },
  {
    q: "We already use Triple Whale or Polar.",
    a: "Keep it for attribution. BuzBanana covers what those tools don't see: COD and RTO, Indian marketplace settlements and quick-commerce payouts.",
  },
  {
    q: "How do you get Blinkit, Zepto and Instamart data when they have no API?",
    a: "You forward the purchase orders, sales reports and payment advices to a private inbox, or drop them in a shared folder. Per-platform parsers read them, map platform SKUs to yours and net off ad deductions and penalties.",
  },
  {
    q: "How long until we see our numbers?",
    a: "About ten working days. Twelve months of history is backfilled in the first three days, then nothing goes live until revenue reconciles to Shopify and your gateway settlements within ±2%.",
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
