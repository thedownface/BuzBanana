import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { Container } from "@/components/ui";

export const metadata = buildMetadata({
  title: "Privacy policy",
  description: "How BuzBanana collects and uses information on this website and in the Margin Leak Audit.",
  path: "/privacy",
});

const updated = "7 December 2026";

export default function PrivacyPage() {
  return (
    <Container className="py-16 sm:py-24">
      <p className="eyebrow">Last updated {updated}</p>
      <h1 className="display display-md mt-4">Privacy policy</h1>
      <div className="prose-bb mt-10">
        <p>
          This policy covers this website and the information you send through it. Client data processed under a
          contract is governed by that client&apos;s data processing agreement, described on the{" "}
          <Link href="/security">security page</Link>.
        </p>
        <h2>What this site collects</h2>
        <ul>
          <li>
            <strong>The audit form.</strong> Your name, work email, brand, website, revenue and COD ranges, channels,
            and optionally your WhatsApp number and a note. It is used only to reply to you and plan the audit.
          </li>
          <li>
            <strong>Analytics.</strong> Privacy-friendly, cookie-free page analytics (Vercel Web Analytics and Speed
            Insights) that record aggregate page views and performance, not who you are.
          </li>
          <li>
            <strong>The RTO calculator.</strong> Runs entirely in your browser. Nothing you enter is sent anywhere.
          </li>
        </ul>
        <h2>What it doesn&apos;t do</h2>
        <p>No advertising cookies, no tracking pixels, no selling or sharing your details, no newsletter you didn&apos;t ask for.</p>
        <h2>Who processes it</h2>
        <p>
          Hosting by Vercel; form emails delivered through Resend. Both act as processors and only handle the data
          needed to run the site.
        </p>
        <h2>How long it is kept</h2>
        <p>Audit enquiries that don&apos;t become clients are deleted within 12 months. You can ask for deletion at any time.</p>
        <h2>Your rights</h2>
        <p>
          Under India&apos;s Digital Personal Data Protection Act, 2023 you can ask to access, correct or erase your
          data, and withdraw consent. Write to <a href={`mailto:${site.email}`}>{site.email}</a> and you&apos;ll get a
          reply within 7 days.
        </p>
      </div>
    </Container>
  );
}
