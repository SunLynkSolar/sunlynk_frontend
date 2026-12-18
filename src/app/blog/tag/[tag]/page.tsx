import { getTags, staticParamsOrEmpty } from "@/lib/wordpress";
import { BlogIndexPage, listingMetadata } from "@/components/blog/BlogIndexPage";

export const revalidate = 60;

type PageProps = { params: Promise<{ tag: string }> };

export async function generateStaticParams() {
  return staticParamsOrEmpty(async () => {
    const tags = await getTags();
    return tags.map((tag) => ({ tag: tag.slug }));
  });
}

export async function generateMetadata({ params }: PageProps) {
  const { tag } = await params;
  return listingMetadata({ page: 1, tagSlug: tag });
}

export default async function TagPage({ params }: PageProps) {
  const { tag } = await params;
  return <BlogIndexPage page={1} tagSlug={tag} />;
}
