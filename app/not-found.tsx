import Link from "next/link";
import { Container } from "@/components/ui";
import { BananaMark } from "@/components/Logo";

export default function NotFound() {
  return (
    <Container className="py-24 sm:py-32">
      <BananaMark className="h-20 w-20 rotate-[160deg]" />
      <p className="eyebrow mt-8">404 · return to origin</p>
      <h1 className="display display-lg mt-4 max-w-[14ch]">This page went RTO.</h1>
      <p className="lede mt-6 max-w-xl text-muted">
        Wrong address, nobody home. It happens to 37% of COD orders, so we&apos;re not judging.
      </p>
      <div className="mt-10 flex flex-wrap gap-4">
        <Link href="/" className="btn btn-primary">
          Back to the homepage <span aria-hidden="true">→</span>
        </Link>
        <Link href="/rto-calculator" className="btn btn-ghost">
          Try the RTO calculator
        </Link>
      </div>
    </Container>
  );
}
