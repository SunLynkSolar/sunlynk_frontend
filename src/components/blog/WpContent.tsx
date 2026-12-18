import sanitizeHtml from "sanitize-html";
import { rewriteCmsUrl } from "@/lib/cms-urls";
import { getCmsOrigin } from "@/lib/wordpress";

function rewriteContentUrls(html: string): string {
  const origin = getCmsOrigin();
  let next = html.replace(/(href|src)=(["'])\/\//gi, "$1=$2https://");
  next = next.replace(/(href|src)=(["'])(\/wp-content\/)/gi, `$1=$2${origin}$3`);
  return next.replace(/https?:\/\/[^"'>\s]+/gi, (url) => {
    try {
      const host = new URL(url).host;
      if (host === new URL(origin).host || host === "cms.sunlynksolar.com") {
        return rewriteCmsUrl(url);
      }
    } catch {
      return url;
    }
    return url;
  });
}

function sanitizeWordPressHtml(html: string): string {
  const extraTags = [
    "img",
    "figure",
    "figcaption",
    "iframe",
    "video",
    "source",
    "picture",
    "h1",
    "h2",
    "span",
    "sup",
    "sub",
    "u",
    "s",
    "mark",
    "hr",
    "caption",
    "colgroup",
    "col",
    "details",
    "summary",
  ];

  return sanitizeHtml(rewriteContentUrls(html), {
    allowedTags: Array.from(new Set([...sanitizeHtml.defaults.allowedTags, ...extraTags])),
    allowedAttributes: {
      a: ["href", "name", "target", "rel", "title"],
      img: ["src", "srcset", "sizes", "alt", "title", "width", "height", "loading", "decoding"],
      iframe: ["src", "width", "height", "title", "allow", "allowfullscreen", "loading", "referrerpolicy"],
      source: ["src", "type", "srcset", "sizes", "media"],
      video: ["src", "controls", "poster", "width", "height", "preload"],
      td: ["colspan", "rowspan", "headers"],
      th: ["colspan", "rowspan", "headers", "scope"],
      time: ["datetime"],
      "*": ["class"],
    },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    allowedSchemesByTag: {
      iframe: ["https"],
      img: ["http", "https"],
    },
    allowProtocolRelative: false,
    transformTags: {
      a: (tagName, attribs) => {
        const href = attribs.href || "";
        let external = false;
        try {
          const url = new URL(href, "https://www.sunlynksolar.com");
          external = url.protocol.startsWith("http") && !url.hostname.endsWith("sunlynksolar.com");
        } catch {
          external = false;
        }
        const { target: _target, rel: _rel, ...rest } = attribs;
        if (!external) return { tagName, attribs: rest };
        return {
          tagName,
          attribs: { ...rest, target: "_blank", rel: "noopener noreferrer" },
        };
      },
    },
    exclusiveFilter: (frame) => {
      if (frame.tag !== "iframe") return false;
      return !/^https:\/\//i.test(frame.attribs.src || "");
    },
  });
}

export default function WpContent({ html }: { html: string }) {
  return <div className="wp-content" dangerouslySetInnerHTML={{ __html: sanitizeWordPressHtml(html) }} />;
}
