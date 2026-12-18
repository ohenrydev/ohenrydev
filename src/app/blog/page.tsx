import Link from "next/link";
import { ArrowRightIcon, CalendarIcon } from "lucide-react";
import { formatDate, getAllPosts } from "@/lib/posts";

export const metadata = {
  title: "Blog - Henrique Martins",
  description: "Notes on engineering leadership, platforms, AI in practice, careers and staying healthy while doing it.",
};

export default function Blog() {
  const posts = getAllPosts();
  return <main className="pt-24 pb-16 px-4 sm:px-6" id="blog">
  <div className="max-w-4xl mx-auto">
    <header className="mb-12">
      <h1 className="text-3xl md:text-4xl font-bold text-olive mb-4">Blog</h1>
      <p className="text-muted-foreground max-w-2xl">
        Notes on engineering leadership, platforms, AI in practice, careers
        and staying healthy while doing it.
      </p>
    </header>

    <div className="space-y-6">
      {posts.map((post) => (
        <div
          key={post.slug}
          className="border border-border rounded-lg overflow-hidden hover:border-olive/30 transition-all hover:shadow-sm hover:-translate-y-1 duration-300"
        >
          <div className="p-6">
            <h2 className="text-xl font-medium text-olive mb-2">
              <Link
                href={`/blog/${post.slug}`}
                className="hover:text-olive-dark transition-colors"
              >
                {post.title}
              </Link>
            </h2>

            <div className="flex items-center text-xs text-muted-foreground mb-3">
              <span className="flex items-center">
                <CalendarIcon className="w-3 h-3 mr-1" />
                <time dateTime={post.date}>{formatDate(post.date)}</time>
              </span>
              <span className="mx-2">•</span>
              <span>{post.readingTime}</span>
            </div>

            <p className="text-muted-foreground text-sm mb-4">
              {post.brief}
            </p>

            <Link
              href={`/blog/${post.slug}`}
              className="inline-flex items-center text-sm font-medium text-amber hover:text-amber-dark transition-colors"
            >
              Read More <ArrowRightIcon className="w-3.5 h-3.5 ml-1" />
            </Link>
          </div>
        </div>
      ))}
    </div>
  </div>
</main>;
}
