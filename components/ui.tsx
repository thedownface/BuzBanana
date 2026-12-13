import Link from "next/link";
import type { Source } from "@/lib/site";

export function Container({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return <div className={`mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-10 ${className}`}>{children}</div>;
}

/** Section kicker: a ledger-green dot plus a short mono label. */
export function SectionLabel({ n, children }: { n?: string; children: React.ReactNode }) {
  return (
    <p className="kicker">
      {n && <span className="text-muted">{n}</span>}
      {children}
    </p>
  );
}

/** Standard section header: kicker, serif headline, one line of muted copy. */
export function SectionHead({
  kicker,
  title,
  children,
  align = "left",
  className = "",
}: {
  kicker: string;
  title: React.ReactNode;
  children?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      <SectionLabel>{kicker}</SectionLabel>
      <h2 className="display display-md mt-5">{title}</h2>
      {children && <p className={`lede mt-5 text-muted ${center ? "mx-auto" : ""} max-w-2xl`}>{children}</p>}
    </div>
  );
}

export function SourceNote({ source, className = "" }: { source: Source; className?: string }) {
  return (
    <p className={`text-xs text-muted ${className}`}>
      Source:{" "}
      <a href={source.href} target="_blank" rel="noopener" className="underline decoration-rule-strong underline-offset-2 hover:text-accent">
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
  variant?: "primary" | "ghost" | "gold";
  className?: string;
}) {
  const external = href.startsWith("http");
  return (
    <Link href={href} className={`btn btn-${variant} ${className}`} {...(external ? { target: "_blank", rel: "noopener" } : {})}>
      {children}
      <span className="arrow" aria-hidden="true">
        →
      </span>
    </Link>
  );
}

/** Page header used on inner pages: soft gold glow behind a big serif title. */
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
    <section className="aurora aurora-soft">
      <Container className="pb-14 pt-16 sm:pt-24">
        <SectionLabel>{eyebrow}</SectionLabel>
        <h1 className="display display-lg metal mt-6 max-w-[16ch]">{title}</h1>
        {children && <div className="lede mt-8 max-w-2xl text-muted">{children}</div>}
      </Container>
    </section>
  );
}
