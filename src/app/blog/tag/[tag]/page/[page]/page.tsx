import { notFound, redirect } from "next/navigation";
import { BlogIndexPage, listingMetadata } from "@/components/blog/BlogIndexPage";

export const revalidate = 60;
export const dynamicParams = true;

export function generateStaticParams() {
  return [];
}

type PageProps = { params: Promise<{ tag: string; page: string }> };

function pageNumber(raw: string): number | null {
  if (!/^\d+$/.test(raw)) return null;
  const value = Number(raw);
  return value >= 1 ? value : null;
}

export async function generateMetadata({ params }: PageProps) {
  const { tag, page } = await params;
  const number = pageNumber(page);
  if (!number) return { title: "Page not found | SunLynk Solar" };
  return listingMetadata({ page: number, tagSlug: tag });
}

export default async function TagPaginatedPage({ params }: PageProps) {
  const { tag, page } = await params;
  const number = pageNumber(page);
  if (!number) notFound();
  if (number === 1) redirect(`/blog/tag/${tag}/`);
  return <BlogIndexPage page={number} tagSlug={tag} />;
}
