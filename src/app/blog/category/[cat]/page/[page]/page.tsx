import { notFound, redirect } from "next/navigation";
import { BlogIndexPage, listingMetadata } from "@/components/blog/BlogIndexPage";

export const revalidate = 60;
export const dynamicParams = true;

export function generateStaticParams() {
  return [];
}

type PageProps = { params: Promise<{ cat: string; page: string }> };

function pageNumber(raw: string): number | null {
  if (!/^\d+$/.test(raw)) return null;
  const value = Number(raw);
  return value >= 1 ? value : null;
}

export async function generateMetadata({ params }: PageProps) {
  const { cat, page } = await params;
  const number = pageNumber(page);
  if (!number) return { title: "Page not found | SunLynk Solar" };
  return listingMetadata({ page: number, categorySlug: cat });
}

export default async function CategoryPaginatedPage({ params }: PageProps) {
  const { cat, page } = await params;
  const number = pageNumber(page);
  if (!number) notFound();
  if (number === 1) redirect(`/blog/category/${cat}/`);
  return <BlogIndexPage page={number} categorySlug={cat} />;
}
