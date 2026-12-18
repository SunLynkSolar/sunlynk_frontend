import { getCmsOrigin } from "@/lib/wordpress";

export const PUBLIC_ORIGIN = "https://www.sunlynksolar.com";
export const PUBLIC_BLOG = "https://www.sunlynksolar.com/blog";

const RESERVED_SLUGS = new Set([
  "feed",
  "comments",
  "wp-admin",
  "wp-login.php",
  "xmlrpc.php",
  "robots.txt",
  "sitemap.xml",
  "sitemap_index.xml",
  "favicon.ico",
]);

function cmsHosts(): Set<string> {
  const hosts = new Set(["cms.sunlynksolar.com"]);
  try {
    hosts.add(new URL(getCmsOrigin()).host);
  } catch {
    hosts.add("cms.sunlynksolar.com");
  }
  return hosts;
}

/** Rewrite a CMS URL for the public site. Media stays on the CMS so images still load. */
export function rewriteCmsUrl(rawUrl: string): string {
  let url: URL;
  try {
    url = new URL(rawUrl);
  } catch {
    return rawUrl;
  }

  if (!cmsHosts().has(url.host)) return rawUrl;

  const path = url.pathname || "/";
  if (path.startsWith("/wp-content/") || path.startsWith("/wp-includes/")) {
    url.protocol = "https:";
    return url.toString();
  }

  const segments = path.split("/").filter(Boolean);
  let nextPath = path;
  if (segments.length === 1 && !RESERVED_SLUGS.has(segments[0].toLowerCase())) {
    nextPath = `/blog/${segments[0]}/`;
  } else if (!path.endsWith("/")) {
    nextPath = `${path}/`;
  }

  const rewritten = new URL(nextPath, PUBLIC_ORIGIN);
  rewritten.search = url.search;
  rewritten.hash = url.hash;
  return rewritten.toString();
}

export function rewriteSeoString(value: string): string {
  const pattern = /https?:\/\/(?:cms\.sunlynksolar\.com|[^\s"'<>\\/?#]+)[^\s"'<>\\]*/gi;
  return value.replace(pattern, (match) => {
    let host = "";
    try {
      host = new URL(match).host;
    } catch {
      return match;
    }
    if (!cmsHosts().has(host)) return match;
    const trimmed = match.replace(/[),.;]+$/g, "");
    return rewriteCmsUrl(trimmed) + match.slice(trimmed.length);
  });
}

export function rewriteSeoValue<T>(value: T): T {
  if (typeof value === "string") return rewriteSeoString(value) as T;
  if (Array.isArray(value)) return value.map((item) => rewriteSeoValue(item)) as T;
  if (value && typeof value === "object") {
    const output: Record<string, unknown> = {};
    for (const [key, nested] of Object.entries(value)) {
      output[key] = rewriteSeoValue(nested);
    }
    return output as T;
  }
  return value;
}

export function postCanonical(slug: string): string {
  return `${PUBLIC_BLOG}/${slug}/`;
}

export function cmsPostUrl(slug: string): string {
  return `${getCmsOrigin()}/${slug}/`;
}
