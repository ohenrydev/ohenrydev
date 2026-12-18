import posts from "@/data/posts.json" with { type: "json" };
import { OG_SIZE, renderOgCard } from "@/lib/og-card";

export const alt = "Blog post on ohenry.dev";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

interface ImageContext {
  params: Promise<{ slug: string }>;
}

export default async function Image({ params }: ImageContext) {
  const { slug } = await params;
  const post = posts.find((post) => post.slug === slug);

  return renderOgCard({
    eyebrow: "ohenry.dev / blog",
    title: post?.name ?? "ohenry.dev blog",
    footer: post ? `Henrique Martins · ${post.date} · ${post.time}` : "Henrique Martins",
  });
}
