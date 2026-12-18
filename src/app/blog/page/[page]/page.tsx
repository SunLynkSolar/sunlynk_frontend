import { notFound, redirect } from "next/navigation";
import { BlogIndexPage, listingMetadata } from "@/components/blog/BlogIndexPage";
import { getPosts, POSTS_PER_PAGE, staticParamsOrEmpty } from "@/lib/wordpress";

export const revalidate = 60;

export async function generateStaticParams() {
  return staticParamsOrEmpty(async () => {
    const { totalPages } = await getPosts({ page: 1, perPage: POSTS_PER_PAGE });
    return Array.from({ length: Math.max(0, totalPages - 1) }, (_, index) => ({
      page: String(index + 2),
    }));
  });
}

type PageProps = { params: Promise<{ page: string }> };

function pageNumber(raw: string): number | null {
  if (!/^\d+$/.test(raw)) return null;
  const value = Number(raw);
  return value >= 1 ? value : null;
}

export async function generateMetadata({ params }: PageProps) {
  const page = pageNumber((await params).page);
  if (!page) return { title: "Page not found | SunLynk Solar" };
  return listingMetadata({ page });
}

export default async function BlogPaginatedPage({ params }: PageProps) {
  const page = pageNumber((await params).page);
  if (!page) notFound();
  if (page === 1) redirect("/blog/");
  return <BlogIndexPage page={page} />;
}
