import type { Metadata } from "next";
import { notFound, unstable_rethrow } from "next/navigation";
import BlogListing, { toSidebarPost } from "@/components/blog/BlogListing";
import BlogUnavailable from "@/components/blog/BlogUnavailable";
import { PUBLIC_ORIGIN } from "@/lib/cms-urls";
import {
  getCategoryBySlug,
  getPosts,
  getSidebarData,
  getTagBySlug,
  isWordPressUnavailable,
  POSTS_PER_PAGE,
  type WpTerm,
} from "@/lib/wordpress";

const BLOG_TITLE = "Blog — Solar Energy Insights & Subsidies | SunLynk Solar";
const BLOG_DESCRIPTION =
  "Expert articles on solar panels, solar subsidies, battery storage, and renewable energy from SunLynk Solar.";

export type ListingArgs = {
  page: number;
  categorySlug?: string;
  tagSlug?: string;
};

type LoadedListing = {
  page: number;
  total: number;
  totalPages: number;
  category: WpTerm | null;
  tag: WpTerm | null;
  basePath: string;
  canonical: string;
};

function basePathFor(args: ListingArgs, category?: WpTerm | null, tag?: WpTerm | null): string {
  if (category) return `/blog/category/${category.slug}`;
  if (tag) return `/blog/tag/${tag.slug}`;
  if (args.categorySlug) return `/blog/category/${args.categorySlug}`;
  if (args.tagSlug) return `/blog/tag/${args.tagSlug}`;
  return "/blog";
}

function canonicalFor(basePath: string, page: number): string {
  const path = page <= 1 ? `${basePath}/` : `${basePath}/page/${page}/`;
  return `${PUBLIC_ORIGIN}${path}`;
}

async function resolveTerms(args: ListingArgs): Promise<{ category: WpTerm | null; tag: WpTerm | null }> {
  const category = args.categorySlug ? await getCategoryBySlug(args.categorySlug) : null;
  if (args.categorySlug && !category) notFound();
  const tag = args.tagSlug ? await getTagBySlug(args.tagSlug) : null;
  if (args.tagSlug && !tag) notFound();
  return { category, tag };
}

async function loadListing(args: ListingArgs): Promise<LoadedListing | "down"> {
  try {
    const { category, tag } = await resolveTerms(args);
    const list = await getPosts({
      page: args.page,
      perPage: POSTS_PER_PAGE,
      categories: category ? String(category.id) : undefined,
      tags: tag ? String(tag.id) : undefined,
    });
    if (args.page > 1 && (list.totalPages === 0 || args.page > list.totalPages)) notFound();
    const basePath = basePathFor(args, category, tag);
    return {
      page: args.page,
      total: list.total,
      totalPages: list.totalPages,
      category,
      tag,
      basePath,
      canonical: canonicalFor(basePath, args.page),
    };
  } catch (error) {
    unstable_rethrow(error);
    if (isWordPressUnavailable(error)) return "down";
    throw error;
  }
}

export async function listingMetadata(args: ListingArgs): Promise<Metadata> {
  const loaded = await loadListing(args);
  const fallbackPath = basePathFor(args);
  if (loaded === "down") {
    return {
      title: "Blog | SunLynk Solar",
      description: "Articles are temporarily unavailable.",
      alternates: { canonical: canonicalFor(fallbackPath, args.page) },
    };
  }

  let title = BLOG_TITLE;
  let description = BLOG_DESCRIPTION;
  if (loaded.category) {
    title = `${loaded.category.name} — Blog | SunLynk Solar`;
    description = loaded.category.description || `Browse SunLynk Solar articles in ${loaded.category.name}.`;
  } else if (loaded.tag) {
    title = `${loaded.tag.name} — Blog | SunLynk Solar`;
    description = loaded.tag.description || `Articles tagged ${loaded.tag.name} from SunLynk Solar.`;
  }
  if (args.page > 1) title = `${title.replace(/ \| SunLynk Solar$/, "")} — Page ${args.page} | SunLynk Solar`;

  return {
    title,
    description,
    alternates: { canonical: loaded.canonical },
    robots: { index: true, follow: true },
    openGraph: {
      title,
      description,
      url: loaded.canonical,
      type: "website",
      siteName: "SunLynk Solar",
      images: [{ url: `${PUBLIC_ORIGIN}/new_assets/hero_banner.webp` }],
    },
  };
}

export async function BlogIndexPage(args: ListingArgs) {
  try {
    const { category, tag } = await resolveTerms(args);
    const [list, sidebar] = await Promise.all([
      getPosts({
        page: args.page,
        perPage: POSTS_PER_PAGE,
        categories: category ? String(category.id) : undefined,
        tags: tag ? String(tag.id) : undefined,
      }),
      getSidebarData(),
    ]);
    if (args.page > 1 && (list.totalPages === 0 || args.page > list.totalPages)) notFound();
    const basePath = basePathFor(args, category, tag);
    const noun = list.total === 1 ? "post" : "posts";
    const countLabel = category
      ? `${list.total} ${noun} in "${category.name}"`
      : tag
        ? `${list.total} ${noun} tagged "${tag.name}"`
        : `${list.total} ${noun}`;

    return (
      <BlogListing
        eyebrow={category ? "Category" : tag ? "Tag" : "News & Articles"}
        title={category?.name || tag?.name || "Blog"}
        crumbs={[
          { href: "/", label: "Home" },
          ...(category || tag ? [{ href: "/blog/", label: "Blog" }] : []),
          { label: category?.name || tag?.name || "Blog" },
        ]}
        posts={list.posts}
        total={list.total}
        page={args.page}
        totalPages={list.totalPages}
        basePath={basePath}
        countLabel={countLabel}
        emptyMessage={category || tag ? "No posts in this selection yet." : "No blog posts have been published yet."}
        activeCategory={category?.slug}
        activeTag={tag?.slug}
        categories={sidebar.categories}
        tags={sidebar.tags}
        recentPosts={sidebar.recentPosts.map(toSidebarPost)}
        tagName={tag?.name}
      />
    );
  } catch (error) {
    unstable_rethrow(error);
    if (isWordPressUnavailable(error)) return <BlogUnavailable />;
    throw error;
  }
}
