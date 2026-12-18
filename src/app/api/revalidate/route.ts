import { timingSafeEqual } from "node:crypto";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

type RevalidateBody = {
  secret?: unknown;
  slug?: unknown;
  categories?: unknown;
  tags?: unknown;
};

function secretMatches(provided: unknown): boolean {
  const expected = process.env.REVALIDATE_SECRET;
  if (!expected || typeof provided !== "string") return false;
  const given = Buffer.from(provided);
  const actual = Buffer.from(expected);
  if (given.length !== actual.length) return false;
  return timingSafeEqual(given, actual);
}

function safeSlugs(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === "string" && isSafeSlug(item)).slice(0, 40);
}

function isSafeSlug(value: string): boolean {
  return value.length > 0 && value.length <= 200 && !/[/\\%]|\.\./.test(value);
}

export async function POST(request: NextRequest) {
  let body: RevalidateBody;
  try {
    body = (await request.json()) as RevalidateBody;
  } catch {
    return NextResponse.json({ message: "Invalid JSON" }, { status: 400 });
  }

  if (!secretMatches(body.secret)) {
    return NextResponse.json({ message: "Invalid secret" }, { status: 401 });
  }

  if (typeof body.slug !== "string" || !isSafeSlug(body.slug)) {
    return NextResponse.json({ message: "A valid slug is required" }, { status: 400 });
  }

  const categories = safeSlugs(body.categories);
  const tags = safeSlugs(body.tags);
  const paths = ["/blog", `/blog/${body.slug}`, ...categories.map((category) => `/blog/category/${category}`), ...tags.map((tag) => `/blog/tag/${tag}`)];

  revalidateTag("wordpress", { expire: 0 });
  revalidatePath("/blog", "layout");
  for (const path of paths) revalidatePath(path);
  revalidatePath("/sitemap.xml");

  return NextResponse.json({ revalidated: true, paths });
}
