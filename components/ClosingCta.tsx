import Link from "next/link";
import { callHref, callIsExternal } from "@/lib/site";
import { Container } from "./ui";

export function ClosingCta() {
  return (
    <section className="px-4 pb-10 pt-16 sm:px-6 lg:px-10">
      <div className="gold-band relative mx-auto max-w-[1240px] overflow-hidden rounded-[2rem] shadow-[var(--shadow-lift)]">
        <div aria-hidden="true" className="grid-lines absolute inset-0 opacity-60" />
        <Container className="relative py-20 text-center sm:py-28">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#5a4a00]">Margin Leak Audit · free</p>
          <h2 className="display display-lg mx-auto mt-6 max-w-[16ch]">
            Find out what you <em>actually</em> made last quarter.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-[#3d3500]">
            What you really make per order, cash on delivery vs prepaid, where returns hurt most, and your least profitable
            products.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link href="/audit" className="btn btn-primary">
              Claim a free audit <span className="arrow" aria-hidden="true">→</span>
            </Link>
            <Link
              href={callHref}
              {...(callIsExternal ? { target: "_blank", rel: "noopener" } : {})}
              className="btn btn-ghost"
            >
              Book a call
            </Link>
          </div>
        </Container>
      </div>
    </section>
  );
}
