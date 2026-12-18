import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarIcon } from "lucide-react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { formatDate, getAllPosts, getPost } from "@/lib/posts";

interface PostContext {
  params: Promise<{ slug: string }>;
}

const LINK_CLASS =
  "text-olive underline underline-offset-4 decoration-amber hover:text-olive-dark transition-colors";

/**
 * Markdown is rendered without raw HTML (react-markdown escapes it by
 * default), so post content can never inject scripts or markup.
 */
const components: Components = {
  h2: ({ children }) => (
    <h2 className="text-2xl font-semibold text-olive mt-10 mb-4">{children}</h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-xl font-semibold text-olive mt-8 mb-3">{children}</h3>
  ),
  p: ({ children }) => <p className="text-foreground mb-4 leading-relaxed">{children}</p>,
  ul: ({ children }) => <ul className="list-disc pl-6 mb-4 space-y-2">{children}</ul>,
  ol: ({ children }) => <ol className="list-decimal pl-6 mb-4 space-y-2">{children}</ol>,
  li: ({ children }) => <li className="text-foreground">{children}</li>,
  strong: ({ children }) => <strong className="font-semibold text-foreground">{children}</strong>,
  blockquote: ({ children }) => (
    <blockquote className="border-l-4 border-amber pl-4 italic text-muted-foreground my-6">
      {children}
    </blockquote>
  ),
  a: ({ href = "", children }) =>
    href.startsWith("/") ? (
      <Link href={href} className={LINK_CLASS}>
        {children}
      </Link>
    ) : (
      <a href={href} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
        {children}
      </a>
    ),
  code: ({ className, children }) =>
    className ? (
      <code className={`${className} block`}>{children}</code>
    ) : (
      <code className="rounded bg-olive/10 px-1.5 py-0.5 text-[0.9em]">{children}</code>
    ),
  pre: ({ children }) => (
    <pre className="my-6 overflow-x-auto rounded-lg bg-[#2c362a] p-4 text-sm text-[#f5efe6]">
      {children}
    </pre>
  ),
  hr: () => <hr className="my-10 border-border" />,
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata(ctx: PostContext) {
  const { slug } = await ctx.params;
  const post = getPost(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.brief,
    authors: [{ name: post.author }],
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.brief,
      url: `/blog/${slug}`,
      locale: post.lang.replace("-", "_"),
      publishedTime: post.date,
    },
  };
}

export default async function PostPage(ctx: PostContext) {
  const { slug } = await ctx.params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <main className="pt-24 pb-16 px-4 sm:px-6" id="blog-post">
      <article className="max-w-3xl mx-auto" lang={post.lang}>
        <header className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <Avatar className="size-14 shrink-0">
              <AvatarImage src="/me_square.png" alt="Henrique Martins" />
            </Avatar>
            <h1 className="text-3xl md:text-4xl font-bold text-olive">{post.title}</h1>
          </div>

          <div className="flex items-center text-sm text-muted-foreground mb-6">
            <span className="flex items-center">
              <CalendarIcon className="w-4 h-4 mr-1" />
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </span>
            <span className="mx-2">•</span>
            <span>{post.readingTime}</span>
          </div>

          <p className="text-lg text-muted-foreground border-l-4 border-amber pl-4 italic">
            {post.brief}
          </p>
        </header>

        <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
          {post.body}
        </ReactMarkdown>

        <div className="mt-12 pt-6 border-t border-border">
          <Link href="/blog" className="inline-flex items-center text-olive hover:text-olive-dark transition-colors">
            ← Back to all posts
          </Link>
        </div>
      </article>
    </main>
  );
}
