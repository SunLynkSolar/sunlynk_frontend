"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

/** Keeps old /blog/?tag= and /blog/?page= links working without making the blog index dynamic. */
export default function LegacyBlogQueryRedirect() {
  const params = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    const tag = params.get("tag");
    const category = params.get("category");
    const page = params.get("page");
    const pageSuffix = page && page !== "1" && /^\d+$/.test(page) ? `/page/${page}` : "";

    if (tag) {
      router.replace(`/blog/tag/${encodeURIComponent(tag)}${pageSuffix}/`);
      return;
    }
    if (category) {
      router.replace(`/blog/category/${encodeURIComponent(category)}${pageSuffix}/`);
      return;
    }
    if (pageSuffix) {
      router.replace(`/blog${pageSuffix}/`);
    }
  }, [params, router]);

  return null;
}
