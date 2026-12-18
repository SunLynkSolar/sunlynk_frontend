import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Calendar, Clock, Hash, Layers, User } from "lucide-react";
import BlogHeader from "@/components/blog/BlogHeader";
import BlogSidebar from "@/components/BlogSidebar";
import BlogUnavailable from "@/components/blog/BlogUnavailable";
import { toSidebarPost } from "@/components/blog/BlogListing";
import WpContent from "@/components/blog/WpContent";
import { getPostSeo } from "@/lib/rank-math";
import {
  formatPostDate,
  getPostBySlug,
  getRelatedPosts,
  getSidebarData,
  isWordPressUnavailable,
  staticParamsOrEmpty,
  getAllPostsForSitemap,
} from "@/lib/wordpress";

export const revalidate = 60;

const FALLBACK_IMAGE = "/assets/images/blog_bifacial_panels.webp";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return staticParamsOrEmpty(async () => {
    const posts = await getAllPostsForSitemap();
    return posts.map((post) => ({ slug: post.slug }));
  });
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  try {
    const post = await getPostBySlug(slug);
    if (!post) return { title: "Post not found | SunLynk Solar" };
    const seo = await getPostSeo(post);
    return seo.metadata;
  } catch (error) {
    if (isWordPressUnavailable(error)) {
      return { title: "Blog | SunLynk Solar", description: "This article is temporarily unavailable." };
    }
    throw error;
  }
}

function JsonLd({ data }: { data: unknown[] }) {
  return (
    <>
      {data.map((entry, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(entry).replace(/</g, "\\u003c") }}
        />
      ))}
    </>
  );
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;

  let post;
  try {
    post = await getPostBySlug(slug);
  } catch (error) {
    if (isWordPressUnavailable(error)) return <BlogUnavailable />;
    throw error;
  }
  if (!post) notFound();

  const seo = await getPostSeo(post);
  const date = formatPostDate(post.date);

  let sidebar = { categories: post.categories, tags: post.tags, recentPosts: [] as Awaited<ReturnType<typeof getSidebarData>>["recentPosts"] };
  let related: Awaited<ReturnType<typeof getRelatedPosts>> = [];
  try {
    const [sidebarData, relatedPosts] = await Promise.all([
      getSidebarData(),
      getRelatedPosts(post).catch((error) => {
        if (isWordPressUnavailable(error)) return [];
        throw error;
      }),
    ]);
    sidebar = sidebarData;
    related = relatedPosts;
  } catch (error) {
    if (!isWordPressUnavailable(error)) throw error;
  }

  return (
    <div>
      <JsonLd data={seo.jsonLd} />
      <BlogHeader
        eyebrow="Article"
        title={post.title}
        compact
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/blog/", label: "Blog" },
          { label: post.title },
        ]}
      />

      <section className="py-14 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 flex flex-col gap-6">
              <article className="bg-white border border-gray-100 rounded-2xl p-6 md:p-8 shadow-sm">
                <Link
                  href="/blog/"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-400 hover:text-primary transition-colors mb-6"
                >
                  <ArrowLeft size={13} />
                  Back to Blog
                </Link>

                <div className="mb-6">
                  <div className="relative w-full aspect-[16/9] bg-gray-100 rounded-2xl overflow-hidden shadow-md border border-gray-100">
                    <Image
                      src={post.image || FALLBACK_IMAGE}
                      alt={post.imageAlt || post.title}
                      fill
                      priority
                      sizes="(min-width: 1024px) 720px, 100vw"
                      className="object-cover"
                    />
                    {date.day && (
                      <div className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1.5 rounded-md flex flex-col items-center shadow">
                        <span className="text-sm font-extrabold leading-none">{date.day}</span>
                        <span className="text-[10px] uppercase leading-none mt-0.5">{date.month}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-gray-400 mt-4">
                    <span className="flex items-center gap-1.5">
                      <User size={13} className="text-primary" />
                      by {post.author}
                    </span>
                    {date.label && (
                      <span className="flex items-center gap-1.5">
                        <Calendar size={13} className="text-primary" />
                        {date.label}
                      </span>
                    )}
                    <span className="flex items-center gap-1.5">
                      <Clock size={13} className="text-primary" />
                      {post.readingTime} min read
                    </span>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-extrabold text-dark mt-4 leading-tight">{post.title}</h2>
                </div>

                {post.categories.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-6">
                    {post.categories.map((category) => (
                      <Link
                        key={category.slug}
                        href={`/blog/category/${category.slug}/`}
                        className="inline-flex items-center gap-1 text-xs font-bold bg-primary/8 text-primary border border-primary/15 px-3 py-1.5 rounded-full hover:bg-primary hover:text-white transition-all"
                      >
                        <Layers size={10} />
                        {category.name}
                      </Link>
                    ))}
                  </div>
                )}

                {post.content ? (
                  <WpContent html={post.content} />
                ) : (
                  <p className="text-sm text-gray-500">This article has no content yet.</p>
                )}

                {post.tags.length > 0 && (
                  <div className="border-t border-b border-gray-100 py-5 mt-8 flex flex-wrap gap-2 items-center">
                    <span className="font-bold text-gray-600 text-xs uppercase tracking-wider mr-1">Tags:</span>
                    {post.tags.map((tag) => (
                      <Link
                        key={tag.slug}
                        href={`/blog/tag/${tag.slug}/`}
                        className="inline-flex items-center gap-1 text-xs font-bold bg-primary/8 text-primary border border-primary/15 px-3 py-1.5 rounded-full hover:bg-primary hover:text-white transition-all"
                      >
                        <Hash size={10} />
                        {tag.name}
                      </Link>
                    ))}
                  </div>
                )}
              </article>
            </div>

            <div className="lg:col-span-4">
              <div className="sticky top-24">
                <BlogSidebar
                  recentPosts={sidebar.recentPosts.filter((item) => item.slug !== post.slug).map(toSidebarPost)}
                  categories={sidebar.categories}
                  tags={sidebar.tags}
                  relatedPosts={related.map(toSidebarPost)}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
