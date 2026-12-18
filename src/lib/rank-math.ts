import type { Metadata } from "next";
import { cmsPostUrl, postCanonical, PUBLIC_ORIGIN, rewriteSeoString, rewriteSeoValue } from "@/lib/cms-urls";
import { decodeEntities, getCmsOrigin, type WpPost } from "@/lib/wordpress";

const DEFAULT_SHARE_IMAGE = `${PUBLIC_ORIGIN}/new_assets/hero_banner.webp`;

export type RankMathHead = {
  title?: string;
  description?: string;
  keywords?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogSiteName?: string;
  ogLocale?: string;
  ogImages: string[];
  twitterCard?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
  publishedTime?: string;
  modifiedTime?: string;
  articleAuthor?: string;
  jsonLd: unknown[];
};

function parseAttributes(source: string): Record<string, string> {
  const attributes: Record<string, string> = {};
  const pattern = /([^\s"'=<>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(source))) {
    attributes[match[1].toLowerCase()] = decodeEntities(match[2] ?? match[3] ?? match[4] ?? "");
  }
  return attributes;
}

function parseJsonLd(raw: string): unknown | null {
  const text = raw.trim();
  if (!text) return null;
  try {
    return rewriteSeoValue(JSON.parse(text));
  } catch {
    try {
      return rewriteSeoValue(JSON.parse(decodeEntities(text)));
    } catch {
      return null;
    }
  }
}

export function parseRankMathHead(headHtml: string): RankMathHead {
  const parsed: RankMathHead = { ogImages: [], jsonLd: [] };
  const titleMatch = headHtml.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  if (titleMatch) parsed.title = rewriteSeoString(decodeEntities(titleMatch[1].trim()));

  for (const match of headHtml.matchAll(/<meta\b([^>]*?)\/?>/gi)) {
    const attributes = parseAttributes(match[1]);
    const content = attributes.content ? rewriteSeoString(attributes.content) : "";
    const name = attributes.name?.toLowerCase();
    const property = attributes.property?.toLowerCase();
    if (!content) continue;
    if (name === "description") parsed.description = content;
    if (name === "keywords") parsed.keywords = content;
    if (property === "og:title") parsed.ogTitle = content;
    if (property === "og:description") parsed.ogDescription = content;
    if (property === "og:site_name") parsed.ogSiteName = content;
    if (property === "og:locale") parsed.ogLocale = content;
    if (property === "og:image") parsed.ogImages.push(content);
    if (name === "twitter:card") parsed.twitterCard = content;
    if (name === "twitter:title") parsed.twitterTitle = content;
    if (name === "twitter:description") parsed.twitterDescription = content;
    if (name === "twitter:image") parsed.twitterImage = content;
    if (property === "article:published_time") parsed.publishedTime = content;
    if (property === "article:modified_time") parsed.modifiedTime = content;
    if (property === "article:author") parsed.articleAuthor = content;
  }

  for (const match of headHtml.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const attributes = parseAttributes(match[1]);
    if (!attributes.type?.toLowerCase().includes("ld+json")) continue;
    const jsonLd = parseJsonLd(match[2]);
    if (jsonLd) parsed.jsonLd.push(jsonLd);
  }

  return parsed;
}

export async function getRankMathHead(cmsUrl: string): Promise<RankMathHead | null> {
  try {
    const endpoint = new URL(`${getCmsOrigin()}/wp-json/rankmath/v1/getHead`);
    endpoint.searchParams.set("url", cmsUrl);
    const response = await fetch(endpoint, {
      next: { revalidate: 60, tags: ["wordpress"] },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return null;
    const json = (await response.json()) as { success?: boolean; head?: unknown };
    if (json.success === false || typeof json.head !== "string" || !json.head.trim()) return null;
    return parseRankMathHead(json.head);
  } catch (error) {
    console.error("Rank Math head request failed", error);
    return null;
  }
}

export async function getPostSeo(post: WpPost): Promise<{ metadata: Metadata; jsonLd: unknown[] }> {
  const canonical = postCanonical(post.slug);
  const head = await getRankMathHead(cmsPostUrl(post.slug));
  const title = head?.title || `${post.title} | SunLynk Solar Blog`;
  const description = head?.description || post.excerpt;
  const images = head?.ogImages.length ? head.ogImages : post.image ? [post.image] : [DEFAULT_SHARE_IMAGE];
  const twitterImages = head?.twitterImage ? [head.twitterImage] : images;

  return {
    jsonLd: head?.jsonLd ?? [],
    metadata: {
      title,
      description,
      keywords: head?.keywords,
      alternates: { canonical },
      robots: {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true },
      },
      openGraph: {
        type: "article",
        url: canonical,
        title: head?.ogTitle || title,
        description: head?.ogDescription || description,
        siteName: head?.ogSiteName || "SunLynk Solar",
        locale: head?.ogLocale,
        images: images.map((url) => ({ url })),
        publishedTime: head?.publishedTime || post.date || undefined,
        modifiedTime: head?.modifiedTime || post.modified || undefined,
        authors: head?.articleAuthor ? [head.articleAuthor] : [post.author],
      },
      twitter: {
        card: head?.twitterCard === "summary" ? "summary" : "summary_large_image",
        title: head?.twitterTitle || head?.ogTitle || title,
        description: head?.twitterDescription || head?.ogDescription || description,
        images: twitterImages,
      },
    },
  };
}
