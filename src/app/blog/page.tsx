import { Suspense } from "react";
import LegacyBlogQueryRedirect from "@/components/blog/LegacyBlogQueryRedirect";
import { BlogIndexPage, listingMetadata } from "@/components/blog/BlogIndexPage";

export const revalidate = 60;

export async function generateMetadata() {
  return listingMetadata({ page: 1 });
}

export default function BlogPage() {
  return (
    <>
      <Suspense fallback={null}>
        <LegacyBlogQueryRedirect />
      </Suspense>
      <BlogIndexPage page={1} />
    </>
  );
}
