import Link from "next/link";

export default function BlogNotFound() {
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center gap-4 px-4 py-24 text-center">
      <h1 className="text-3xl font-black text-dark">Page not found</h1>
      <p className="text-sm text-gray-500 max-w-md">That article or category isn&apos;t on the SunLynk blog.</p>
      <Link href="/blog/" className="text-primary font-bold hover:underline">
        ← Back to Blog
      </Link>
    </div>
  );
}
