import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Clock, Hash } from "lucide-react";

export type SidebarPost = {
  slug: string;
  title: string;
  date: string;
  image: string | null;
};

type SidebarTerm = {
  name: string;
  slug: string;
  count?: number;
};

const FALLBACK_IMAGE = "/assets/images/blog_bifacial_panels.webp";

export default function BlogSidebar({
  recentPosts,
  categories,
  tags,
  activeCategory,
  activeTag,
  relatedPosts,
}: {
  recentPosts: SidebarPost[];
  categories: SidebarTerm[];
  tags: SidebarTerm[];
  activeCategory?: string;
  activeTag?: string;
  relatedPosts?: SidebarPost[];
}) {
  return (
    <aside className="flex flex-col gap-6">
      <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
        <h4 className="font-extrabold text-dark text-sm mb-5 uppercase tracking-widest flex items-center gap-2">
          <Clock size={14} className="text-primary" />
          Recent Posts
        </h4>
        <ul className="flex flex-col gap-4">
          {recentPosts.length === 0 && <li className="text-xs text-gray-400 text-center py-4">No recent posts.</li>}
          {recentPosts.map((post) => (
            <li key={post.slug} className="flex gap-3 items-center group">
              <div className="relative w-16 h-12 bg-gray-100 rounded-lg overflow-hidden shrink-0 border border-gray-100">
                <Image
                  src={post.image || FALLBACK_IMAGE}
                  alt={post.title}
                  fill
                  sizes="64px"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="flex-1 text-left min-w-0">
                <span className="text-[10px] text-primary font-bold uppercase tracking-wider block">{post.date}</span>
                <Link
                  href={`/blog/${post.slug}/`}
                  className="text-xs font-bold text-gray-700 hover:text-primary transition-colors line-clamp-2 mt-0.5 block"
                >
                  {post.title}
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
        <h4 className="font-extrabold text-dark text-sm mb-5 uppercase tracking-widest flex items-center gap-2">
          <ChevronRight size={14} className="text-primary" />
          Categories
        </h4>
        <ul className="flex flex-col gap-1">
          {categories.length === 0 && <li className="text-xs text-gray-400 text-center py-4">No categories yet.</li>}
          {categories.map((category) => {
            const active = activeCategory === category.slug;
            return (
              <li key={category.slug}>
                <Link
                  href={`/blog/category/${category.slug}/`}
                  className={`flex justify-between items-center text-xs font-semibold py-2.5 px-3 rounded-lg transition-all group ${
                    active ? "bg-primary text-white" : "text-gray-600 hover:bg-primary/5 hover:text-primary"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <ChevronRight
                      size={12}
                      className={`transition-transform group-hover:translate-x-0.5 ${active ? "text-white" : "text-primary"}`}
                    />
                    {category.name}
                  </span>
                  <span
                    className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                      active ? "bg-white/20 text-white" : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {category.count ?? 0}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {tags.length > 0 && (
        <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
          <h4 className="font-extrabold text-dark text-sm mb-5 uppercase tracking-widest flex items-center gap-2">
            <Hash size={14} className="text-primary" />
            Tags
          </h4>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => {
              const selected = activeTag === tag.slug;
              return (
                <Link
                  key={tag.slug}
                  href={selected ? "/blog/" : `/blog/tag/${tag.slug}/`}
                  className={`inline-flex items-center gap-1 text-[11px] font-bold border px-3 py-1.5 rounded-full transition-all ${
                    selected
                      ? "bg-primary text-white border-primary shadow-sm"
                      : "bg-primary/8 text-primary border-primary/15 hover:bg-primary hover:text-white"
                  }`}
                >
                  <Hash size={9} />
                  {tag.name}
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {relatedPosts && relatedPosts.length > 0 && (
        <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
          <h4 className="font-extrabold text-dark text-sm mb-5 uppercase tracking-widest">Related Posts</h4>
          <ul className="flex flex-col gap-4">
            {relatedPosts.map((post) => (
              <li key={post.slug} className="flex gap-3 items-center group">
                <div className="relative w-16 h-12 bg-gray-100 rounded-lg overflow-hidden shrink-0">
                  <Image
                    src={post.image || FALLBACK_IMAGE}
                    alt={post.title}
                    fill
                    sizes="64px"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="flex-1 text-left min-w-0">
                  <span className="text-[10px] text-primary font-bold uppercase tracking-wider block">{post.date}</span>
                  <Link
                    href={`/blog/${post.slug}/`}
                    className="text-xs font-bold text-gray-700 hover:text-primary transition-colors line-clamp-2 mt-0.5 block"
                  >
                    {post.title}
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-6 shadow-md text-white">
        <h4 className="font-extrabold text-base mb-2">Stay Updated</h4>
        <p className="text-xs text-white/80 mb-4 leading-relaxed">
          Get the latest solar energy insights, tech updates, and industry news from SunLynk.
        </p>
        <Link
          href="/#contact"
          className="inline-block bg-white text-primary font-bold text-xs px-4 py-2.5 rounded-lg hover:bg-white/90 transition-colors"
        >
          Contact Us →
        </Link>
      </div>
    </aside>
  );
}
