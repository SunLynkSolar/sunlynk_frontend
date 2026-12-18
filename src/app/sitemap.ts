import type { MetadataRoute } from "next";
import solutionsData from "@/data/solutions.json";
import { getAllPostsForSitemap, getCategories, type SitemapPost, type WpTerm } from "@/lib/wordpress";

const BASE_URL = "https://www.sunlynksolar.com";

export const revalidate = 60;

async function wordpressRoutes(): Promise<MetadataRoute.Sitemap> {
  const [postsOutcome, categoriesOutcome] = await Promise.allSettled([
    getAllPostsForSitemap(),
    getCategories(),
  ]);

  const posts: SitemapPost[] = postsOutcome.status === "fulfilled" ? postsOutcome.value : [];
  const categories: WpTerm[] = categoriesOutcome.status === "fulfilled" ? categoriesOutcome.value : [];

  if (postsOutcome.status === "rejected" || categoriesOutcome.status === "rejected") {
    console.error("WordPress sitemap data was incomplete", {
      posts: postsOutcome.status === "rejected" ? postsOutcome.reason : "ok",
      categories: categoriesOutcome.status === "rejected" ? categoriesOutcome.reason : "ok",
    });
  }

  const latestByCategory = new Map<number, Date>();
  let newest: Date | null = null;
  const postRoutes: MetadataRoute.Sitemap = posts.map((post) => {
    const modified = parseDate(post.modified);
    if (!newest || modified > newest) newest = modified;
    for (const id of post.categoryIds) {
      const previous = latestByCategory.get(id);
      if (!previous || modified > previous) latestByCategory.set(id, modified);
    }
    return {
      url: `${BASE_URL}/blog/${post.slug}/`,
      lastModified: modified,
      changeFrequency: "weekly",
      priority: 0.6,
    };
  });

  const categoryRoutes: MetadataRoute.Sitemap = categories.map((category) => ({
    url: `${BASE_URL}/blog/category/${category.slug}/`,
    lastModified: latestByCategory.get(category.id) ?? new Date(),
    changeFrequency: "weekly",
    priority: 0.5,
  }));

  return [
    { url: `${BASE_URL}/blog/`, lastModified: newest ?? new Date(), changeFrequency: "daily", priority: 0.8 },
    ...postRoutes,
    ...categoryRoutes,
  ];
}

// Helper to safely parse dates
function parseDate(dateStr?: string): Date {
  if (!dateStr) return new Date();
  const d = new Date(dateStr);
  return isNaN(d.getTime()) ? new Date() : d;
}

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // 1. Define static routes (ending with trailing slash to match config)
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/solutions/solar-amc/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/`, lastModified: new Date(), changeFrequency: "daily", priority: 1.0 },
    { url: `${BASE_URL}/about/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/cancellation-refund/`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.5 },
    { url: `${BASE_URL}/careers/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/contact/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/faqs/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/privacy/`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.5 },
    { url: `${BASE_URL}/terms/`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.5 },
    { url: `${BASE_URL}/solutions/housing-societies/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/solutions/residential/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/solutions/commercial/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/support/warranty/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/solar-insurance/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/solar-glossary/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
  ];

  const blogRoutes = await wordpressRoutes();

  // Load solutions
  const solutionRoutes: MetadataRoute.Sitemap = solutionsData.map((solution) => ({
    url: `${BASE_URL}/${solution.slug}/`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  // Combine and return all routes
  return [
    ...staticRoutes,
    ...blogRoutes,
    ...solutionRoutes,
  ];
}
