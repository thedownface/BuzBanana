import Link from "next/link";
import type { Source } from "@/lib/site";

export function Container({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return <div className={`mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-10 ${className}`}>{children}</div>;
}

/** Hairline rule plus a numbered mono label: "01 / THE LEAK" */
export function SectionLabel({ n, children }: { n?: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4 border-t border-fg pt-4">
      <p className="eyebrow !text-fg">
        {n && <span className="text-muted">{n} / </span>}
        {children}
      </p>
    </div>
  );
}

export function SourceNote({ source, className = "" }: { source: Source; className?: string }) {
  return (
    <p className={`text-xs text-muted ${className}`}>
      Source:{" "}
      <a href={source.href} target="_blank" rel="noopener" className="underline decoration-rule underline-offset-2 hover:decoration-fg">
        {source.label}
      </a>
    </p>
  );
}

export function CtaButton({
  href = "/audit",
  children = "Get a free Margin Leak Audit",
  variant = "primary",
  className = "",
}: {
  href?: string;
  children?: React.ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
}) {
  return (
    <Link href={href} className={`btn btn-${variant} ${className}`}>
      {children}
      <span className="arrow" aria-hidden="true">
        →
      </span>
    </Link>
  );
}

/** Page header used on inner pages */
export function PageHero({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <Container className="pb-12 pt-14 sm:pt-20">
      <p className="eyebrow mb-6">{eyebrow}</p>
      <h1 className="display display-lg max-w-[14ch]">{title}</h1>
      {children && <div className="lede mt-8 max-w-2xl text-muted">{children}</div>}
    </Container>
  );
}
