import Link from "next/link";
import { Container } from "./ui";

export function ClosingCta() {
  return (
    <section className="bg-banana text-on-banana">
      <Container className="py-20 sm:py-28">
        <p className="font-mono text-xs uppercase tracking-[0.08em] opacity-70">Margin Leak Audit · free · 7 days</p>
        <h2 className="display display-lg mt-6 max-w-[15ch]">Find out what you actually made last quarter.</h2>
        <div className="mt-10 flex flex-wrap items-center gap-6">
          <Link
            href="/audit"
            className="btn bg-[#111] text-[#FFD43B] shadow-[4px_4px_0_0_rgba(0,0,0,0.25)] hover:-translate-x-0.5 hover:-translate-y-0.5"
          >
            Claim an audit slot <span aria-hidden="true">→</span>
          </Link>
          <p className="max-w-sm text-sm">
            True CM per delivered order, COD vs prepaid, your 10 worst RTO pincodes and your 5 least profitable SKUs.
          </p>
        </div>
      </Container>
    </section>
  );
}
