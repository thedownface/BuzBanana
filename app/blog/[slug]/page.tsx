import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { buildMetadata } from "@/lib/seo";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";
import { formatDate, getAllPosts, getPost } from "@/lib/blog";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { Container } from "@/components/ui";
import { ClosingCta } from "@/components/ClosingCta";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const m = post.meta;
  return {
    ...buildMetadata({
      title: m.title,
      description: m.description,
      path: `/blog/${m.slug}`,
      type: "article",
      // Long headlines skip the " · BuzBanana" suffix so Google doesn't truncate them.
      absoluteTitle: m.title.length > 55,
      publishedTime: m.date,
      modifiedTime: m.updated ?? m.date,
    }),
    keywords: m.keywords,
  };
}

const components = {
  a: ({ href = "", ...rest }: React.AnchorHTMLAttributes<HTMLAnchorElement>) =>
    href.startsWith("/") ? (
      <Link href={href} {...rest} />
    ) : (
      <a href={href} target="_blank" rel="noopener" {...rest} />
    ),
  Callout: ({ children }: { children: React.ReactNode }) => (
    <aside className="note my-8 rounded-sm p-5 not-italic [&>p]:m-0">{children}</aside>
  ),
  Big: ({ children, label }: { children: React.ReactNode; label?: string }) => (
    <div className="my-10 border-y border-rule py-6">
      <p className="num text-[clamp(3rem,8vw,5.5rem)] font-bold leading-none">{children}</p>
      {label && <p className="mt-2 text-base text-muted">{label}</p>}
    </div>
  ),
};

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const { meta, content } = post;
  const others = getAllPosts().filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <JsonLd data={articleSchema(meta)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Notes", path: "/blog" },
          { name: meta.title, path: `/blog/${meta.slug}` },
        ])}
      />
      <article>
        <Container className="pb-10 pt-14 sm:pt-20">
          <nav aria-label="Breadcrumb" className="eyebrow">
            <Link href="/blog" className="hover:text-fg">
              Notes
            </Link>{" "}
            / {formatDate(meta.date)} · {meta.readingMinutes} min read
          </nav>
          <h1 className="display mt-6 max-w-[20ch] text-[clamp(2.4rem,6vw,5rem)]">{meta.title}</h1>
          <p className="lede mt-6 max-w-2xl text-muted">{meta.description}</p>
          <p className="mt-6 text-sm text-muted">
            By{" "}
            <Link href="/about" className="link text-fg">
              {site.founder.name}
            </Link>
            , {site.name}
          </p>
        </Container>
        <Container className="pb-20">
          <div className="prose-bb border-t border-fg pt-10">
            <MDXRemote source={content} components={components} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />
          </div>
        </Container>
      </article>

      {others.length > 0 && (
        <Container className="pb-20">
          <p className="eyebrow border-t border-fg pt-4 !text-fg">Keep reading</p>
          <ul className="mt-6 grid gap-8 md:grid-cols-3">
            {others.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`} className="group block">
                  <h2 className="font-serif text-2xl leading-tight decoration-banana decoration-4 underline-offset-4 group-hover:underline">
                    {p.title}
                  </h2>
                  <p className="mt-2 text-sm text-muted">{p.readingMinutes} min read</p>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      )}
      <ClosingCta />
    </>
  );
}
