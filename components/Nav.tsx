import Link from "next/link";
import { nav } from "@/lib/site";
import { Logo } from "./Logo";

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-10">
        <Link href="/" aria-label="BuzBanana home" className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 text-[0.95rem] font-medium md:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:underline hover:decoration-banana hover:decoration-2 hover:underline-offset-4">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/audit" className="btn btn-primary hidden !py-2.5 !px-4 text-sm sm:inline-flex">
            Free margin audit
          </Link>

          {/* No-JS mobile menu */}
          <details className="relative md:hidden">
            <summary aria-label="Menu" className="grid h-10 w-10 place-items-center rounded-full ring-1 ring-fg">
              <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true">
                <path d="M3 6h14M3 14h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </summary>
            <div className="absolute right-0 top-12 w-60 rounded-2xl border border-rule bg-bg p-2 shadow-xl">
              {nav.map((item) => (
                <Link key={item.href} href={item.href} className="block rounded-xl px-4 py-3 font-medium hover:bg-card">
                  {item.label}
                </Link>
              ))}
              <Link href="/audit" className="mt-1 block rounded-xl bg-banana px-4 py-3 font-bold text-on-banana">
                Free margin audit →
              </Link>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
