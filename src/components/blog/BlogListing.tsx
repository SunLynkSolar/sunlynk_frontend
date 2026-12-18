import Link from "next/link";
import { Tag } from "lucide-react";
import BlogHeader from "@/components/blog/BlogHeader";
import BlogSidebar, { type SidebarPost } from "@/components/BlogSidebar";
import Pagination from "@/components/blog/Pagination";
import PostCard from "@/components/blog/PostCard";
import { formatPostDate, type WpPost, type WpTerm } from "@/lib/wordpress";

export function toSidebarPost(post: WpPost): SidebarPost {
  return {
    slug: post.slug,
    title: post.title,
    date: formatPostDate(post.date).label,
    image: post.image,
  };
}

export default function BlogListing({
  eyebrow,
  title,
  crumbs,
  posts,
  total,
  page,
  totalPages,
  basePath,
  countLabel,
  emptyMessage,
  activeCategory,
  activeTag,
  categories,
  tags,
  recentPosts,
  tagName,
}: {
  eyebrow: string;
  title: string;
  crumbs: { href?: string; label: string }[];
  posts: WpPost[];
  total: number;
  page: number;
  totalPages: number;
  basePath: string;
  countLabel: string;
  emptyMessage: string;
  activeCategory?: string;
  activeTag?: string;
  categories: WpTerm[];
  tags: WpTerm[];
  recentPosts: SidebarPost[];
  tagName?: string;
}) {
  return (
    <div>
      <BlogHeader eyebrow={eyebrow} title={title} crumbs={crumbs} />

      <div className="bg-white border-b border-gray-100 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-3 flex flex-wrap gap-2 items-center">
          <Link
            href="/blog/"
            className={`text-xs font-bold px-4 py-2 rounded-full border transition-all ${
              !activeCategory && !activeTag
                ? "bg-primary text-white border-primary"
                : "bg-white text-gray-600 border-gray-200 hover:border-primary hover:text-primary"
            }`}
          >
            All Posts
          </Link>
          {categories.map((category) => {
            const active = activeCategory === category.slug;
            return (
              <Link
                key={category.slug}
                href={`/blog/category/${category.slug}/`}
                className={`text-xs font-bold px-4 py-2 rounded-full border transition-all ${
                  active
                    ? "bg-primary text-white border-primary"
                    : "bg-white text-gray-600 border-gray-200 hover:border-primary hover:text-primary"
                }`}
              >
                {category.name}
              </Link>
            );
          })}
        </div>
      </div>

      <section className="py-14 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8">
              {tagName && (
                <div className="mb-6 bg-primary/5 border border-primary/20 rounded-xl p-4 flex justify-between items-center text-left gap-3">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Tag size={16} className="text-primary" />
                    <span>
                      Showing posts tagged with: <strong className="text-primary font-bold">#{tagName}</strong>
                    </span>
                  </div>
                  <Link
                    href="/blog/"
                    className="text-xs font-bold text-gray-400 hover:text-primary transition-colors border border-gray-200 rounded-lg px-2.5 py-1 bg-white hover:border-primary shrink-0"
                  >
                    Clear Filter
                  </Link>
                </div>
              )}

              <div className="flex justify-between items-center mb-6">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{countLabel}</span>
              </div>

              {posts.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-24 text-center bg-white border border-gray-100 rounded-2xl shadow-sm">
                  <p className="text-sm text-gray-400">{emptyMessage}</p>
                  <Link href="/blog/" className="mt-4 text-sm font-bold text-primary hover:underline">
                    ← View all posts
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {posts.map((post) => (
                    <PostCard key={post.slug} post={post} />
                  ))}
                </div>
              )}

              <Pagination page={page} totalPages={totalPages} basePath={basePath} />
              {total > posts.length && totalPages > 1 && (
                <p className="sr-only">{total} posts</p>
              )}
            </div>

            <div className="lg:col-span-4">
              <div className="sticky top-24">
                <BlogSidebar
                  recentPosts={recentPosts}
                  categories={categories}
                  tags={tags}
                  activeCategory={activeCategory}
                  activeTag={activeTag}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
