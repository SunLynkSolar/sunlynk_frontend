import BlogHeader from "@/components/blog/BlogHeader";

export default function BlogUnavailable() {
  return (
    <div>
      <BlogHeader
        eyebrow="News & Articles"
        title="Blog"
        crumbs={[
          { href: "/", label: "Home" },
          { label: "Blog" },
        ]}
      />
      <section className="py-20 bg-gray-50/50">
        <div className="max-w-xl mx-auto px-4">
          <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-10 text-center">
            <h2 className="text-xl font-extrabold text-dark mb-3">The blog is temporarily unavailable</h2>
            <p className="text-sm text-gray-500 leading-relaxed">
              We couldn&apos;t load articles just now. Please refresh the page in a minute.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
