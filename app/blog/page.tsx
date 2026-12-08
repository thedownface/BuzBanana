import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { formatDate, getAllPosts } from "@/lib/blog";
import { JsonLd } from "@/components/JsonLd";
import { Container, PageHero } from "@/components/ui";

export const metadata = buildMetadata({
  title: "Notes on D2C margins, RTO and quick commerce",
  description:
    "Plain-rupee notes for Indian D2C founders: contribution margin, COD RTO cost, quick-commerce fees, MER, POAS and CAC.",
  path: "/blog",
});

export default function BlogIndex() {
  const posts = getAllPosts();
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Notes", path: "/blog" },
        ])}
      />
      <PageHero eyebrow="Notes" title="Margin maths, in rupees.">
        Working notes on what actually decides whether an Indian D2C brand makes money. No fluff, sources linked,
        numbers you can check.
      </PageHero>

      <Container className="pb-16">
        <ol className="border-b border-rule">
          {posts.map((p, i) => (
            <li key={p.slug} data-reveal style={{ "--d": i } as React.CSSProperties} className="border-t border-rule">
              <Link href={`/blog/${p.slug}`} className="group grid gap-3 py-8 md:grid-cols-12 md:gap-6">
                <p className="num text-sm text-muted md:col-span-2">{formatDate(p.date)}</p>
                <div className="md:col-span-8">
                  <h2 className="font-display text-[clamp(1.6rem,3vw,2.5rem)] font-extrabold leading-[1.02] tracking-tight decoration-banana decoration-4 underline-offset-[6px] group-hover:underline">
                    {p.title}
                  </h2>
                  <p className="mt-3 max-w-2xl text-muted">{p.description}</p>
                </div>
                <p className="text-sm text-muted md:col-span-2 md:text-right">{p.readingMinutes} min read</p>
              </Link>
            </li>
          ))}
        </ol>
      </Container>
    </>
  );
}
