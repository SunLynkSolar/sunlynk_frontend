import { cache } from "react";

export const POSTS_PER_PAGE = 9;

const DEFAULT_API_URL = "https://cms.sunlynksolar.com/wp-json/wp/v2";

export class WordPressUnavailableError extends Error {
  constructor() {
    super("WordPress is unreachable");
    this.name = "WordPressUnavailableError";
  }
}

export function isWordPressUnavailable(error: unknown): boolean {
  return (
    error instanceof WordPressUnavailableError ||
    (error instanceof Error && error.name === "WordPressUnavailableError")
  );
}

export function getWpApiUrl(): string {
  const configured = process.env.WP_API_URL?.trim() || DEFAULT_API_URL;
  return configured.replace(/\/$/, "");
}

export function getCmsOrigin(): string {
  try {
    return new URL(getWpApiUrl()).origin;
  } catch {
    return "https://cms.sunlynksolar.com";
  }
}

export type WpTerm = {
  id: number;
  name: string;
  slug: string;
  count: number;
  description: string;
};

export type WpPost = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  modified: string;
  author: string;
  image: string | null;
  imageAlt: string;
  categories: WpTerm[];
  tags: WpTerm[];
  readingTime: number;
};

export type WpPostList = {
  posts: WpPost[];
  total: number;
  totalPages: number;
};

export type SitemapPost = {
  slug: string;
  modified: string;
  categoryIds: number[];
};

type PostListQuery = {
  page?: number;
  perPage?: number;
  categories?: string;
  tags?: string;
  exclude?: number;
};

export function decodeEntities(value: string): string {
  return value
    .replace(/&#(\d+);/g, (_, code: string) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code: string) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#0*39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

export function stripHtml(html: string): string {
  return decodeEntities(html.replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();
}

export function formatPostDate(iso: string): { day: string; month: string; label: string } {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    return { day: "", month: "", label: "" };
  }
  const timeZone = "Asia/Kolkata";
  return {
    day: new Intl.DateTimeFormat("en-IN", { day: "numeric", timeZone }).format(date),
    month: new Intl.DateTimeFormat("en-IN", { month: "short", timeZone }).format(date),
    label: new Intl.DateTimeFormat("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone,
    }).format(date),
  };
}

function readingTimeFromHtml(html: string): number {
  const words = stripHtml(html).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

function toIso(value: unknown): string {
  if (typeof value !== "string" || !value) return "";
  if (/[zZ]|[+-]\d{2}:?\d{2}$/.test(value)) return value;
  return `${value}Z`;
}

function asRecord(value: unknown): Record<string, unknown> | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  return value as Record<string, unknown>;
}

function mapTerm(value: unknown): WpTerm | null {
  const term = asRecord(value);
  if (!term || typeof term.slug !== "string" || typeof term.name !== "string") return null;
  if ("code" in term) return null;
  return {
    id: typeof term.id === "number" ? term.id : 0,
    name: decodeEntities(term.name),
    slug: term.slug,
    count: typeof term.count === "number" ? term.count : 0,
    description: typeof term.description === "string" ? stripHtml(term.description) : "",
  };
}

function mapPost(value: unknown): WpPost | null {
  const post = asRecord(value);
  if (!post || typeof post.slug !== "string") return null;

  const title = asRecord(post.title);
  const excerpt = asRecord(post.excerpt);
  const content = asRecord(post.content);
  const embedded = asRecord(post._embedded);
  const titleHtml = typeof title?.rendered === "string" ? title.rendered : "";
  const contentHtml = typeof content?.rendered === "string" ? content.rendered : "";
  const excerptText = stripHtml(typeof excerpt?.rendered === "string" ? excerpt.rendered : "");
  const plainContent = stripHtml(contentHtml);

  const authorList = Array.isArray(embedded?.author) ? embedded.author : [];
  const authorRecord = asRecord(authorList[0]);
  const author = typeof authorRecord?.name === "string" ? decodeEntities(authorRecord.name) : "SunLynk Solar";

  const mediaList = Array.isArray(embedded?.["wp:featuredmedia"]) ? embedded["wp:featuredmedia"] : [];
  const media = asRecord(mediaList[0]);
  const image = typeof media?.source_url === "string" ? media.source_url : null;
  const imageAlt =
    typeof media?.alt_text === "string" && media.alt_text
      ? decodeEntities(media.alt_text)
      : stripHtml(titleHtml);

  const termGroups = Array.isArray(embedded?.["wp:term"]) ? embedded["wp:term"] : [];
  const terms = termGroups.flatMap((group) => (Array.isArray(group) ? group : [])).map(mapTerm).filter((term): term is WpTerm => Boolean(term));

  return {
    id: typeof post.id === "number" ? post.id : 0,
    slug: post.slug,
    title: stripHtml(titleHtml) || "Untitled",
    excerpt: excerptText || plainContent.slice(0, 180),
    content: contentHtml,
    date: toIso(post.date_gmt) || toIso(post.date),
    modified: toIso(post.modified_gmt) || toIso(post.modified),
    author,
    image,
    imageAlt,
    categories: terms.filter((term) => {
      const raw = termGroups.flat().find((item) => asRecord(item)?.slug === term.slug && asRecord(item)?.taxonomy === "category");
      return Boolean(raw);
    }),
    tags: terms.filter((term) => {
      const raw = termGroups.flat().find((item) => asRecord(item)?.slug === term.slug && asRecord(item)?.taxonomy === "post_tag");
      return Boolean(raw);
    }),
    readingTime: readingTimeFromHtml(contentHtml),
  };
}

function mapPostTerms(value: unknown): { categories: WpTerm[]; tags: WpTerm[] } {
  const post = asRecord(value);
  const embedded = asRecord(post?._embedded);
  const termGroups = Array.isArray(embedded?.["wp:term"]) ? embedded["wp:term"] : [];
  const categories: WpTerm[] = [];
  const tags: WpTerm[] = [];
  for (const group of termGroups) {
    if (!Array.isArray(group)) continue;
    for (const item of group) {
      const term = mapTerm(item);
      const record = asRecord(item);
      if (!term || !record) continue;
      if (record.taxonomy === "category") categories.push(term);
      if (record.taxonomy === "post_tag") tags.push(term);
    }
  }
  return { categories, tags };
}

async function wpGet(path: string): Promise<{ response: Response; json: unknown }> {
  let response: Response;
  try {
    response = await fetch(`${getWpApiUrl()}${path}`, {
      next: { revalidate: 60, tags: ["wordpress"] },
      signal: AbortSignal.timeout(10000),
    });
  } catch {
    throw new WordPressUnavailableError();
  }

  if (response.status >= 500) {
    throw new WordPressUnavailableError();
  }

  const json = await response.json().catch(() => null);
  if (json === null && response.ok) {
    throw new WordPressUnavailableError();
  }
  return { response, json };
}

export async function getPosts(query: PostListQuery = {}): Promise<WpPostList> {
  const params = new URLSearchParams();
  params.set("_embed", "1");
  params.set("per_page", String(query.perPage ?? POSTS_PER_PAGE));
  params.set("page", String(query.page ?? 1));
  params.set("orderby", "date");
  params.set("order", "desc");
  if (query.categories) params.set("categories", query.categories);
  if (query.tags) params.set("tags", query.tags);
  if (query.exclude) params.set("exclude", String(query.exclude));

  const { response, json } = await wpGet(`/posts?${params.toString()}`);
  if (!response.ok) {
    const code = asRecord(json)?.code;
    if (response.status === 400 && code === "rest_post_invalid_page_number") {
      return { posts: [], total: 0, totalPages: 0 };
    }
    throw new WordPressUnavailableError();
  }

  const posts = (Array.isArray(json) ? json : [])
    .map((item) => {
      const mapped = mapPost(item);
      if (!mapped) return null;
      const terms = mapPostTerms(item);
      return { ...mapped, categories: terms.categories, tags: terms.tags };
    })
    .filter((post): post is WpPost => Boolean(post));

  return {
    posts,
    total: Number(response.headers.get("X-WP-Total") || posts.length),
    totalPages: Number(response.headers.get("X-WP-TotalPages") || (posts.length ? 1 : 0)),
  };
}

export const getPostBySlug = cache(async (slug: string): Promise<WpPost | null> => {
  const params = new URLSearchParams();
  params.set("_embed", "1");
  params.set("slug", slug);
  const { response, json } = await wpGet(`/posts?${params.toString()}`);
  if (!response.ok) {
    if (response.status === 404) return null;
    throw new WordPressUnavailableError();
  }
  const list = Array.isArray(json) ? json : [];
  if (!list.length) return null;
  const mapped = mapPost(list[0]);
  if (!mapped) return null;
  const terms = mapPostTerms(list[0]);
  return { ...mapped, categories: terms.categories, tags: terms.tags };
});

async function getAllTerms(resource: "categories" | "tags"): Promise<WpTerm[]> {
  const terms: WpTerm[] = [];
  let page = 1;
  let totalPages = 1;

  while (page <= totalPages && page <= 10) {
    const { response, json } = await wpGet(`/${resource}?per_page=100&page=${page}`);
    if (!response.ok) throw new WordPressUnavailableError();
    totalPages = Number(response.headers.get("X-WP-TotalPages") || 1);
    for (const item of Array.isArray(json) ? json : []) {
      const term = mapTerm(item);
      if (term) terms.push(term);
    }
    page += 1;
  }

  return terms;
}

export const getCategories = cache(async (): Promise<WpTerm[]> => getAllTerms("categories"));

export const getTags = cache(async (): Promise<WpTerm[]> => getAllTerms("tags"));

export const getCategoryBySlug = cache(async (slug: string): Promise<WpTerm | null> => {
  const { response, json } = await wpGet(`/categories?slug=${encodeURIComponent(slug)}`);
  if (!response.ok) throw new WordPressUnavailableError();
  const match = (Array.isArray(json) ? json : []).map(mapTerm).find((term): term is WpTerm => Boolean(term));
  return match ?? null;
});

export const getTagBySlug = cache(async (slug: string): Promise<WpTerm | null> => {
  const { response, json } = await wpGet(`/tags?slug=${encodeURIComponent(slug)}`);
  if (!response.ok) throw new WordPressUnavailableError();
  const match = (Array.isArray(json) ? json : []).map(mapTerm).find((term): term is WpTerm => Boolean(term));
  return match ?? null;
});

export async function getRelatedPosts(post: WpPost): Promise<WpPost[]> {
  const categoryIds = post.categories.map((category) => category.id).filter(Boolean);
  if (!categoryIds.length) return [];
  const { posts } = await getPosts({
    page: 1,
    perPage: 6,
    categories: categoryIds.join(","),
    exclude: post.id || undefined,
  });
  return posts.filter((item) => item.slug !== post.slug).slice(0, 3);
}

export async function getAllPostsForSitemap(): Promise<SitemapPost[]> {
  const posts: SitemapPost[] = [];
  let page = 1;
  let totalPages = 1;

  while (page <= totalPages && page <= 20) {
    const { response, json } = await wpGet(
      `/posts?per_page=100&page=${page}&_fields=slug,modified_gmt,modified,categories&orderby=modified`
    );
    if (!response.ok) throw new WordPressUnavailableError();
    totalPages = Number(response.headers.get("X-WP-TotalPages") || 1);
    for (const item of Array.isArray(json) ? json : []) {
      const record = asRecord(item);
      if (!record || typeof record.slug !== "string") continue;
      posts.push({
        slug: record.slug,
        modified: toIso(record.modified_gmt) || toIso(record.modified),
        categoryIds: Array.isArray(record.categories)
          ? record.categories.filter((id): id is number => typeof id === "number")
          : [],
      });
    }
    page += 1;
  }

  return posts;
}

export async function staticParamsOrEmpty<T>(load: () => Promise<T[]>): Promise<T[]> {
  try {
    return await load();
  } catch (error) {
    console.error("WordPress was unreachable while generating static paths", error);
    return [];
  }
}

export const getSidebarData = cache(async () => {
  const [categories, tags, recent] = await Promise.all([
    getCategories(),
    getTags(),
    getPosts({ page: 1, perPage: 5 }),
  ]);
  return {
    categories: categories.filter((category) => category.count > 0),
    tags: tags.filter((tag) => tag.count > 0),
    recentPosts: recent.posts,
  };
});
