# BuzBanana: buzbanana.com

Marketing site for BuzBanana, a managed RTO-adjusted contribution margin P&L for Indian D2C brands.
Next.js (App Router) · Tailwind v4 · MDX notes · Web3Forms · Vercel.

## Run it

```bash
npm install
cp .env.example .env.local   # optional: override the Web3Forms key
npm run dev                  # http://localhost:3000
npm run build && npm start   # production check
```

Without `RESEND_API_KEY` in dev, audit submissions are logged to the terminal instead of emailed.

## Where things live

| What | Where |
| --- | --- |
| Prices, stats + sources, FAQs, channels, contact | `lib/site.ts`, one place for every number on the site |
| Per-page SEO (title, description, canonical, OG) | `lib/seo.ts` → `buildMetadata()` |
| JSON-LD (Organization, ProfessionalService, FAQ, Article…) | `lib/schema.ts` |
| Notes / blog posts | `content/blog/*.mdx` (frontmatter: title, description, date, keywords) |
| Audit form → email | `components/AuditForm.tsx` + `app/audit/actions.ts` |
| RTO calculator | `components/RtoCalculator.tsx` |
| Design tokens (colours, type, buttons, motion) | `app/globals.css` |
| Fonts | Zodiak (headlines, logo) + Switzer (text), Fontshare, ITF Free Font License, in `app/fonts/`; JetBrains Mono via `next/font/google` |

To add a post, drop a new `.mdx` file into `content/blog/`. It is picked up by the blog index, the sitemap and the OG image generator automatically. Inside a post you can use `<Callout>…</Callout>` and `<Big label="…">₹4.2L</Big>`.

## Launch checklist

1. **Before going public:** clear the employment-contract / outside-work question (see research plan, week 1).
2. Vercel → import the repo → add env vars from `.env.example` → add the `buzbanana.com` domain (redirect `www` → apex).
3. Forms → audit and call requests go through Web3Forms (key in `lib/site.ts`, or `NEXT_PUBLIC_WEB3FORMS_KEY`). They arrive at the inbox the key was created with.
4. Google Search Console → add a **Domain** property (DNS TXT) → submit `https://buzbanana.com/sitemap.xml` → URL Inspection → "Request indexing" for `/`, `/audit`, `/rto-calculator` and each post.
5. Bing Webmaster Tools → import from Search Console.
6. Google Business Profile → service-area business, Bengaluru, category "Business management consultant" / "Software company", website link.
7. Link the site from your LinkedIn profile, the first teardown posts and community bios; each real link speeds up discovery.
8. Validate: [Rich Results Test](https://search.google.com/test/rich-results), [Schema validator](https://validator.schema.org), PageSpeed Insights on mobile.

## Still to fill in

- `site.social` in `lib/site.ts` (LinkedIn / Instagram / X URLs; empty ones are hidden).
- `sources.*.href` in `lib/site.ts`: point each to the exact report page once you have the URL.
- `site.bookingUrl` in `lib/site.ts`: paste a Calendly / Cal.com link and every "Book a call" button uses it (until then they go to `/contact`).
- Plans have no public prices; add them back in `lib/site.ts` / `components/PricingTable.tsx` once you have client references.
