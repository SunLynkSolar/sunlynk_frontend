import { getCategories, staticParamsOrEmpty } from "@/lib/wordpress";
import { BlogIndexPage, listingMetadata } from "@/components/blog/BlogIndexPage";

export const revalidate = 60;

type PageProps = { params: Promise<{ cat: string }> };

export async function generateStaticParams() {
  return staticParamsOrEmpty(async () => {
    const categories = await getCategories();
    return categories.map((category) => ({ cat: category.slug }));
  });
}

export async function generateMetadata({ params }: PageProps) {
  const { cat } = await params;
  return listingMetadata({ page: 1, categorySlug: cat });
}

export default async function CategoryPage({ params }: PageProps) {
  const { cat } = await params;
  return <BlogIndexPage page={1} categorySlug={cat} />;
}
