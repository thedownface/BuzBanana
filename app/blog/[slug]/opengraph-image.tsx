import { ogImage, ogSize } from "@/lib/og";
import { getAllPosts, getPost } from "@/lib/blog";

export const alt = "BuzBanana notes";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  return ogImage({ title: post?.meta.title ?? "Notes", kicker: "Notes" });
}
