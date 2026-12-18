import { formatDate, getAllPosts, getPost } from "@/lib/posts";
import { OG_SIZE, renderOgCard } from "@/lib/og-card";

export const alt = "Blog post on ohenry.dev";
export const size = OG_SIZE;
export const contentType = "image/png";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

interface ImageContext {
  params: Promise<{ slug: string }>;
}

export default async function Image({ params }: ImageContext) {
  const { slug } = await params;
  const post = getPost(slug);

  return renderOgCard({
    eyebrow: "ohenry.dev / blog",
    title: post?.title ?? "ohenry.dev blog",
    footer: post ? `Henrique Martins · ${formatDate(post.date)} · ${post.readingTime}` : "Henrique Martins",
  });
}
