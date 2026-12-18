import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, Layers, Tag, User } from "lucide-react";
import { formatPostDate, type WpPost } from "@/lib/wordpress";

const FALLBACK_IMAGE = "/assets/images/blog_bifacial_panels.webp";

export default function PostCard({ post }: { post: WpPost }) {
  const date = formatPostDate(post.date);
  const image = post.image || FALLBACK_IMAGE;

  return (
    <article className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full group">
      <div className="relative aspect-[16/9] w-full bg-gray-100 overflow-hidden">
        <Image
          src={image}
          alt={post.imageAlt || post.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {date.day && (
          <div className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1.5 rounded-lg flex flex-col items-center shadow-md">
            <span className="text-sm font-extrabold leading-none">{date.day}</span>
            <span className="text-[10px] uppercase leading-none mt-0.5">{date.month}</span>
          </div>
        )}
      </div>

      <div className="p-6 flex flex-col flex-grow text-left">
        {post.categories.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {post.categories.slice(0, 2).map((category) => (
              <Link
                key={category.slug}
                href={`/blog/category/${category.slug}/`}
                className="inline-flex items-center gap-1 text-[10px] font-bold bg-primary/8 text-primary border border-primary/15 px-2.5 py-1 rounded-full hover:bg-primary hover:text-white transition-all"
              >
                <Layers size={9} />
                {category.name}
              </Link>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400 mb-3">
          <span className="flex items-center gap-1.5">
            <User size={12} className="text-primary" />
            <span>by {post.author}</span>
          </span>
          <span className="flex items-center gap-1.5">
            <Clock size={12} className="text-primary" />
            <span>{post.readingTime} min read</span>
          </span>
        </div>

        <h2 className="font-extrabold text-dark text-base mb-3 group-hover:text-primary transition-colors line-clamp-2 leading-snug">
          {post.title}
        </h2>

        <p className="text-sm text-gray-500 line-clamp-3 leading-relaxed mb-4 flex-grow">{post.excerpt}</p>

        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-4">
            {post.tags.slice(0, 3).map((tag) => (
              <span key={tag.slug} className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-gray-400">
                <Tag size={8} />
                {tag.name}
              </span>
            ))}
          </div>
        )}

        <Link
          href={`/blog/${post.slug}/`}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:gap-3 transition-all duration-200 mt-auto"
        >
          <span>Read More</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </article>
  );
}
