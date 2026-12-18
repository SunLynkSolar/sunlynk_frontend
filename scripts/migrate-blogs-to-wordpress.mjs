/**
 * One-time migration of the old SunLynk blog API into headless WordPress drafts.
 * Reads NEXT_PUBLIC_API_URL, WP_MIGRATION_USER and WP_MIGRATION_APP_PASSWORD
 * from the environment or .env.local. Does not print secrets.
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const WP_API = "https://cms.sunlynksolar.com/wp-json/wp/v2";
const PUBLIC_SITE = "https://www.sunlynksolar.com";
const DEFAULT_OLD_API = "https://api.sunlynksolar.com";

const MONTHS = {
  jan: 1, january: 1, feb: 2, february: 2, mar: 3, march: 3, apr: 4, april: 4,
  may: 5, jun: 6, june: 6, jul: 7, july: 7, aug: 8, august: 8, sep: 9, sept: 9,
  september: 9, oct: 10, october: 10, nov: 11, november: 11, dec: 12, december: 12,
};

function loadEnvFile(path) {
  let text = "";
  try {
    text = readFileSync(path, "utf8");
  } catch {
    return;
  }
  for (const line of text.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (process.env[key] === undefined) process.env[key] = value;
  }
}

loadEnvFile(resolve(ROOT, ".env.local"));

const oldApi = (process.env.NEXT_PUBLIC_API_URL || DEFAULT_OLD_API).replace(/\/$/, "");
const wpUser = process.env.WP_MIGRATION_USER || "";
const wpPassword = (process.env.WP_MIGRATION_APP_PASSWORD || "").replace(/\s+/g, "");

if (!wpUser || !wpPassword) {
  console.error("WP_MIGRATION_USER and WP_MIGRATION_APP_PASSWORD must be set in .env.local.");
  process.exit(1);
}

const auth = `Basic ${Buffer.from(`${wpUser}:${wpPassword}`).toString("base64")}`;

function slugify(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function noonIst(year, month, day) {
  const mm = String(month).padStart(2, "0");
  const dd = String(day).padStart(2, "0");
  return {
    date: `${year}-${mm}-${dd}T12:00:00`,
    date_gmt: `${year}-${mm}-${dd}T06:30:00`,
  };
}

function parsePublishDate(post) {
  const text = String(post.date || "").trim();
  const dayFirst = text.match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/);
  if (dayFirst) {
    const month = MONTHS[dayFirst[2].toLowerCase()];
    if (month) return noonIst(dayFirst[3], month, dayFirst[1]);
  }
  const monthFirst = text.match(/^([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4})$/);
  if (monthFirst) {
    const month = MONTHS[monthFirst[1].toLowerCase()];
    if (month) return noonIst(monthFirst[3], month, monthFirst[2]);
  }
  const iso = post.createdAt || post.updatedAt;
  if (iso) {
    const parsed = new Date(iso);
    if (!Number.isNaN(parsed.getTime())) {
      const gmt = parsed.toISOString().slice(0, 19);
      const local = new Date(parsed.getTime() + 5.5 * 60 * 60 * 1000).toISOString().slice(0, 19);
      return { date: local, date_gmt: gmt };
    }
  }
  return null;
}

function inlineMarkdown(text) {
  return text
    .replace(/\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)/g, (_, label, href) => {
      return `<a href="${escapeHtml(href)}">${label}</a>`;
    })
    .replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, "$1<em>$2</em>");
}

function cleanHtml(html) {
  return inlineMarkdown(html)
    .replace(/\sclass="[^"]*"/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function renderInline(text) {
  return inlineMarkdown(escapeHtml(text || ""));
}

function blocksToHtml(blocks) {
  if (!Array.isArray(blocks)) return "";
  return blocks.map(renderBlock).filter(Boolean).join("\n");
}

function renderBlock(block) {
  if (!block || typeof block !== "object") return "";
  switch (block.type) {
    case "paragraph":
      return `<p>${renderInline(block.text)}</p>`;
    case "heading": {
      const level = Math.min(6, Math.max(2, Number(block.level) || 2));
      return `<h${level}>${renderInline(block.text)}</h${level}>`;
    }
    case "list": {
      const tag = block.style === "ordered" ? "ol" : "ul";
      const items = (block.items || []).map((item) => `<li>${renderInline(item)}</li>`).join("");
      return `<${tag}>${items}</${tag}>`;
    }
    case "image": {
      if (!block.src) return "";
      const caption = block.caption ? `<figcaption>${renderInline(block.caption)}</figcaption>` : "";
      return `<figure><img src="${escapeHtml(block.src)}" alt="${escapeHtml(block.alt || "")}" />${caption}</figure>`;
    }
    case "two_column":
      return [blocksToHtml(block.left), blocksToHtml(block.right)].filter(Boolean).join("\n");
    case "grid":
      return (block.items || [])
        .map((item) => {
          const src = item.image || item.src;
          if (!src) return "";
          const caption = item.caption ? `<figcaption>${renderInline(item.caption)}</figcaption>` : "";
          return `<figure><img src="${escapeHtml(src)}" alt="${escapeHtml(item.caption || "")}" />${caption}</figure>`;
        })
        .filter(Boolean)
        .join("\n");
    default:
      return "";
  }
}

function absoluteAssetUrl(src) {
  if (!src) return "";
  if (/^https?:\/\//i.test(src)) return src;
  if (src.startsWith("/uploads/") || src.startsWith("uploads/")) {
    const path = src.startsWith("/") ? src : `/${src}`;
    return `${oldApi}${path}`;
  }
  if (src.startsWith("/")) return `${PUBLIC_SITE}${src}`;
  return `${PUBLIC_SITE}/${src}`;
}

function filenameFor(url, contentType) {
  const raw = decodeURIComponent(url.split("?")[0].split("/").pop() || "image");
  let name = raw.replace(/[^a-zA-Z0-9._-]/g, "-");
  if (!name.includes(".")) {
    const ext = contentType?.includes("png")
      ? "png"
      : contentType?.includes("webp")
        ? "webp"
        : contentType?.includes("gif")
          ? "gif"
          : "jpg";
    name = `${name}.${ext}`;
  }
  return name;
}

async function wpFetch(path, options = {}) {
  const response = await fetch(`${WP_API}${path}`, {
    ...options,
    headers: {
      Authorization: auth,
      ...(options.body && !(options.body instanceof Buffer) && typeof options.body !== "string"
        ? {}
        : {}),
      ...options.headers,
    },
  });
  const text = await response.text();
  let json = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = null;
  }
  if (!response.ok) {
    const message = json?.message || text.slice(0, 300) || response.statusText;
    const error = new Error(`WordPress ${response.status} ${path}: ${message}`);
    error.status = response.status;
    error.body = json;
    throw error;
  }
  return json;
}

async function getJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`${response.status} ${url}`);
  }
  return response.json();
}

const mediaCache = new Map();

async function findMediaByFilename(filename) {
  const stem = filename.replace(/\.[^.]+$/, "");
  const found = await wpFetch(`/media?search=${encodeURIComponent(stem)}&per_page=20`);
  if (!Array.isArray(found)) return null;
  return found.find((item) => String(item.source_url || "").includes(filename)) || null;
}

async function uploadMedia(src, alt = "") {
  const sourceUrl = absoluteAssetUrl(src);
  if (!sourceUrl) return null;
  if (mediaCache.has(sourceUrl)) return mediaCache.get(sourceUrl);

  const filenameHint = filenameFor(sourceUrl, "");
  const existing = await findMediaByFilename(filenameHint).catch(() => null);
  if (existing?.source_url) {
    const media = { id: existing.id, url: existing.source_url };
    mediaCache.set(sourceUrl, media);
    return media;
  }

  const response = await fetch(sourceUrl);
  if (!response.ok) {
    throw new Error(`Could not download ${sourceUrl} (${response.status})`);
  }
  const contentType = (response.headers.get("content-type") || "image/jpeg").split(";")[0].trim();
  if (!contentType.startsWith("image/")) {
    throw new Error(`Not an image: ${sourceUrl} (${contentType})`);
  }
  const buffer = Buffer.from(await response.arrayBuffer());
  const filename = filenameFor(sourceUrl, contentType);
  const created = await wpFetch("/media", {
    method: "POST",
    headers: {
      "Content-Type": contentType,
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
    body: buffer,
  });
  if (alt) {
    await wpFetch(`/media/${created.id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ alt_text: alt, title: alt }),
    }).catch(() => {});
  }
  const media = { id: created.id, url: created.source_url };
  mediaCache.set(sourceUrl, media);
  return media;
}

async function ensureTerm(resource, name) {
  const slug = slugify(name);
  if (!slug) return null;
  const existing = await wpFetch(`/${resource}?slug=${encodeURIComponent(slug)}&per_page=1`);
  if (Array.isArray(existing) && existing[0]) return existing[0].id;
  const created = await wpFetch(`/${resource}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, slug }),
  });
  return created.id;
}

function categoryNames(post) {
  const names = [];
  if (Array.isArray(post.categories)) names.push(...post.categories.filter(Boolean));
  if (!names.length && post.category) names.push(post.category);
  return [...new Set(names.map((name) => String(name).trim()).filter(Boolean))];
}

function tagNames(post) {
  if (!Array.isArray(post.tags)) return [];
  return [...new Set(post.tags.map((name) => String(name).trim()).filter(Boolean))];
}

function seoFields(post) {
  const title = post.metaTitle || post.meta_title || post.seoTitle || post.seo_title || "";
  const description =
    post.metaDescription || post.meta_description || post.seoDescription || post.seo_description || "";
  const faq = post.faq || post.faqs || post.faqSchema || post.schema || post.jsonLd || post.jsonld || null;
  return {
    title: typeof title === "string" ? title.trim() : "",
    description: typeof description === "string" ? description.trim() : "",
    faq,
  };
}

function collectImageSrcs(html) {
  return [...html.matchAll(/<img\b[^>]*\ssrc=["']([^"']+)["']/gi)].map((match) => match[1]);
}

async function replaceContentImages(html, notes) {
  let next = html;
  const srcs = [...new Set(collectImageSrcs(html))];
  for (const src of srcs) {
    const altMatch = html.match(new RegExp(`<img\\b[^>]*src=["']${src.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}["'][^>]*>`, "i"));
    const alt = altMatch?.[0].match(/\salt=["']([^"']*)["']/i)?.[1] || "";
    try {
      const media = await uploadMedia(src, alt);
      if (!media?.url) continue;
      next = next.split(src).join(media.url);
    } catch (error) {
      notes.push(`Image not moved (${src}): ${error.message}`);
    }
  }
  return next;
}

async function findExistingPost(slug) {
  const posts = await wpFetch(
    `/posts?slug=${encodeURIComponent(slug)}&status=draft,publish,pending,future,private&context=edit&per_page=1`
  );
  return Array.isArray(posts) && posts[0] ? posts[0] : null;
}

async function loadOldPosts() {
  const list = await getJson(`${oldApi}/api/blogs`);
  if (!Array.isArray(list)) throw new Error("Old /api/blogs did not return a list");
  const posts = [];
  for (const item of list) {
    const slug = item?.slug;
    if (!slug) {
      posts.push({ post: item, detailError: "Missing slug" });
      continue;
    }
    try {
      const detail = await getJson(`${oldApi}/api/blogs/${encodeURIComponent(slug)}`);
      posts.push({ post: detail && detail.slug ? detail : item });
    } catch (error) {
      posts.push({ post: item, detailError: error.message });
    }
  }
  return posts;
}

function loadStaticPosts() {
  const raw = execFileSync("git", ["show", "main:src/data/blogs.json"], {
    cwd: ROOT,
    encoding: "utf8",
  });
  const posts = JSON.parse(raw);
  if (!Array.isArray(posts)) throw new Error("main:src/data/blogs.json did not contain a list");
  return posts.map((post) => ({
    post: {
      ...post,
      content: String(post.content || "").trim() || blocksToHtml(post.blocks || []),
    },
    source: "src/data/blogs.json",
  }));
}

function editLink(id) {
  return `https://cms.sunlynksolar.com/wp-admin/post.php?post=${id}&action=edit`;
}

function stripBrokenUploadImages(html) {
  return html
    .replace(/<figure>\s*<img\b[^>]*src=["']\/uploads\/images\/[^"']+["'][^>]*>\s*<\/figure>/gi, "")
    .replace(/<img\b[^>]*src=["']\/uploads\/images\/[^"']+["'][^>]*\/?>/gi, "");
}

async function removeBrokenImagesFromPost(postId) {
  const post = await wpFetch(`/posts/${postId}?context=edit`);
  const original = post.content?.raw || "";
  const before = (original.match(/<img\b[^>]*src=["']\/uploads\/images\//gi) || []).length;
  const stripped = stripBrokenUploadImages(original);
  if (stripped !== original) {
    await wpFetch(`/posts/${postId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: stripped }),
    });
  }
  const check = await wpFetch(`/posts/${postId}?context=edit`);
  const raw = check.content?.raw || "";
  return {
    postId,
    slug: check.slug,
    status: check.status,
    removed: before - (raw.match(/<img\b[^>]*src=["']\/uploads\/images\//gi) || []).length,
    remainingBroken: (raw.match(/<img\b[^>]*src=["']\/uploads\/images\//gi) || []).length,
    imageSrcs: [...raw.matchAll(/<img\b[^>]*src=["']([^"']+)["']/gi)].map((match) => match[1]),
  };
}

async function migratePost(record) {
  const post = record.post || {};
  const notes = [];
  if (record.detailError) notes.push(`Detail endpoint failed, used the list record: ${record.detailError}`);
  const slug = String(post.slug || "").trim();
  if (!slug) {
    return { slug: "(missing)", status: "failed", notes: ["Post has no slug"] };
  }

  const existing = await findExistingPost(slug);
  if (existing) {
    return {
      slug,
      wpId: existing.id,
      status: "skipped",
      editLink: editLink(existing.id),
      notes: [`Already exists in WordPress as ${existing.status}`],
    };
  }

  const dates = parsePublishDate(post);
  if (!dates) notes.push("Could not read a publish date; WordPress will use the current time");

  const seo = seoFields(post);
  if (!seo.title && !seo.description) {
    notes.push("No meta title or meta description on the old post");
  }
  if (!seo.faq) {
    notes.push("No separate FAQ or schema field; FAQ headings in the article were kept in the content");
  }

  let content = cleanHtml(post.content || "");
  content = await replaceContentImages(content, notes);

  let featuredId = 0;
  if (post.image) {
    try {
      const media = await uploadMedia(post.image, post.title || "");
      featuredId = media?.id || 0;
    } catch (error) {
      notes.push(`Featured image not moved: ${error.message}`);
    }
  } else {
    notes.push("No featured image on the old post");
  }

  const categoryIds = [];
  for (const name of categoryNames(post)) {
    try {
      const id = await ensureTerm("categories", name);
      if (id) categoryIds.push(id);
    } catch (error) {
      notes.push(`Category "${name}" was not created: ${error.message}`);
    }
  }
  const tagIds = [];
  for (const name of tagNames(post)) {
    try {
      const id = await ensureTerm("tags", name);
      if (id) tagIds.push(id);
    } catch (error) {
      notes.push(`Tag "${name}" was not created: ${error.message}`);
    }
  }

  const payload = {
    title: post.title || slug,
    slug,
    status: "draft",
    content,
    excerpt: post.excerpt || "",
    categories: categoryIds,
    tags: tagIds,
  };
  if (dates) {
    payload.date = dates.date;
    payload.date_gmt = dates.date_gmt;
  }
  if (seo.title) payload.meta = { ...(payload.meta || {}), rank_math_title: seo.title };
  if (seo.description) payload.meta = { ...(payload.meta || {}), rank_math_description: seo.description };

  let created;
  try {
    created = await wpFetch("/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    if (!payload.meta) {
      return { slug, status: "failed", notes: [...notes, error.message] };
    }
    notes.push(`Rank Math meta was rejected (${error.message}). Retrying the draft without it.`);
    delete payload.meta;
    try {
      created = await wpFetch("/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch (retryError) {
      return { slug, status: "failed", notes: [...notes, retryError.message] };
    }
  }

  if (featuredId) {
    try {
      await wpFetch(`/posts/${created.id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ featured_media: featuredId }),
      });
    } catch (error) {
      notes.push(`Featured image was uploaded but could not be attached: ${error.message}`);
    }
  }

  if (created.status !== "draft") notes.push(`WordPress stored status "${created.status}" instead of draft`);
  if (dates && created.date && !String(created.date).startsWith(dates.date.slice(0, 10))) {
    notes.push(`Requested date ${dates.date.slice(0, 10)}, WordPress stored ${created.date}`);
  }

  return {
    slug,
    wpId: created.id,
    status: "created",
    editLink: editLink(created.id),
    storedDate: created.date,
    notes,
  };
}

async function main() {
  await wpFetch("/users/me?context=edit");
  const apiRecords = await loadOldPosts();
  const staticRecords = loadStaticPosts();
  const records = [...apiRecords, ...staticRecords];
  console.log(`Old API: ${oldApi}/api/blogs`);
  console.log(`API posts: ${apiRecords.length}`);
  console.log(`Static posts from main:src/data/blogs.json: ${staticRecords.length}`);

  const results = [];
  for (const record of records) {
    const slug = record.post?.slug || "(missing)";
    process.stdout.write(`Moving ${slug}...\n`);
    try {
      results.push(await migratePost(record));
    } catch (error) {
      results.push({ slug, status: "failed", notes: [error.message] });
    }
  }

  console.log("\nMigration report\n");
  for (const result of results) {
    console.log(`Slug: ${result.slug}`);
    console.log(`Result: ${result.status}`);
    if (result.wpId) console.log(`WordPress ID: ${result.wpId}`);
    if (result.editLink) console.log(`Edit: ${result.editLink}`);
    if (result.storedDate) console.log(`Stored date: ${result.storedDate}`);
    if (result.notes?.length) {
      for (const note of result.notes) console.log(`- ${note}`);
    }
    console.log("");
  }

  const failed = results.filter((result) => result.status === "failed");
  console.log(`Created: ${results.filter((result) => result.status === "created").length}`);
  console.log(`Skipped: ${results.filter((result) => result.status === "skipped").length}`);
  console.log(`Failed: ${failed.length}`);

  const cleaned = await removeBrokenImagesFromPost(26);
  console.log("\nBroken images in post 26");
  console.log(`Slug: ${cleaned.slug}`);
  console.log(`Status: ${cleaned.status}`);
  console.log(`Removed: ${cleaned.removed}`);
  console.log(`Remaining /uploads/images/ tags: ${cleaned.remainingBroken}`);
  console.log(`Image srcs left: ${cleaned.imageSrcs.length ? cleaned.imageSrcs.join(", ") : "(none)"}`);
  if (cleaned.remainingBroken) process.exitCode = 1;
  if (failed.length) process.exitCode = 1;
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
