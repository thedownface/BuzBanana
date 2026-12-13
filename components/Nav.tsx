"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { callHref, callIsExternal, nav, site } from "@/lib/site";
import { Logo } from "./Logo";

const isActive = (pathname: string, href: string) => pathname === href || pathname.startsWith(href + "/");

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [lastPath, setLastPath] = useState(pathname);

  // Close the menu whenever the route changes (adjusting state during render, no effect needed).
  if (pathname !== lastPath) {
    setLastPath(pathname);
    if (open) setOpen(false);
  }

  // Shrink + frost the bar once the page scrolls.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the mobile menu is open: lock page scroll, close on Escape, return focus to the button.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const button = menuButton.current;
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      button?.focus();
    };
  }, [open]);

  const external = callIsExternal ? { target: "_blank", rel: "noopener" } : {};

  return (
    <header className="sticky top-0 z-50">
      <div
        className={`transition-all duration-500 ${
          scrolled || open ? "border-b border-rule bg-bg/80 backdrop-blur-xl backdrop-saturate-150" : "border-b border-transparent"
        }`}
      >
        <div
          className={`mx-auto flex max-w-[1240px] items-center justify-between gap-6 px-4 transition-[height] duration-500 sm:px-6 lg:px-10 ${
            scrolled ? "h-16" : "h-[4.5rem]"
          }`}
        >
          <Link href="/" aria-label={`${site.name} home`} className="shrink-0" onClick={() => setOpen(false)}>
            <Logo />
          </Link>

          {/* Desktop: centred glass pill with an active indicator */}
          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-0.5 rounded-full border border-rule bg-card/70 p-1 shadow-[var(--shadow-soft)] backdrop-blur">
              {nav.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`relative block rounded-full px-4 py-2 text-[0.9rem] font-medium transition-colors ${
                        active ? "bg-ink text-white" : "text-muted hover:bg-surface hover:text-fg"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link href={callHref} {...external} className="hidden rounded-full px-4 py-2.5 text-[0.9rem] font-medium text-fg transition-colors hover:text-accent lg:inline-block">
              Book a call
            </Link>
            <Link href="/audit" className="btn btn-primary hidden !px-5 !py-2.5 text-[0.9rem] sm:inline-flex">
              Free margin audit
            </Link>

            {/* Mobile: hamburger that morphs into a close (✕) */}
            <button
              ref={menuButton}
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
              className="relative grid h-11 w-11 place-items-center rounded-full border border-rule-strong bg-card shadow-[var(--shadow-soft)] md:hidden"
            >
              <span
                aria-hidden="true"
                className={`absolute h-[1.5px] w-[18px] rounded bg-ink transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[4px]"}`}
              />
              <span
                aria-hidden="true"
                className={`absolute h-[1.5px] w-[18px] rounded bg-ink transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[4px]"}`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu sheet */}
      <div
        id="mobile-menu"
        hidden={!open}
        className={`fixed inset-x-0 bottom-0 z-40 overflow-y-auto bg-bg md:hidden ${scrolled ? "top-16" : "top-[4.5rem]"}`}
      >
        <div aria-hidden="true" className="aurora aurora-soft pointer-events-none absolute inset-0" />
        <nav aria-label="Mobile" className="relative flex min-h-full flex-col px-5 pb-10 pt-6">
          <p className="kicker">Menu</p>
          <ul className="mt-6 divide-y divide-rule border-y border-rule">
            {[{ href: "/", label: "Home" }, ...nav, { href: "/about", label: "About" }].map((item, i) => {
              const active = item.href === "/" ? pathname === "/" : isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className="flex items-center justify-between py-4"
                  >
                    <span className={`display text-[2rem] ${active ? "text-accent" : ""}`}>{item.label}</span>
                    <span className="font-mono text-xs text-muted">0{i + 1}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-8 grid gap-3">
            <Link href="/audit" onClick={() => setOpen(false)} className="btn btn-primary justify-center">
              Free margin audit <span className="arrow" aria-hidden="true">→</span>
            </Link>
            <Link href={callHref} {...external} onClick={() => setOpen(false)} className="btn btn-ghost justify-center">
              Book a call
            </Link>
          </div>
          <p className="mt-auto pt-10 text-sm text-muted">
            Questions?{" "}
            <a href={`mailto:${site.email}`} className="link text-fg">
              {site.email}
            </a>
          </p>
        </nav>
      </div>
    </header>
  );
}
