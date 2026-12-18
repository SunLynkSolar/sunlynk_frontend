"use client";

export default function BlogError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center gap-4 px-4 py-24 text-center">
      <h1 className="text-3xl font-black text-dark">The blog is temporarily unavailable</h1>
      <p className="text-sm text-gray-500 max-w-md">Something went wrong while loading articles. Please try again in a minute.</p>
      <button
        type="button"
        onClick={reset}
        className="text-sm font-bold text-white bg-primary hover:bg-primary-hover px-4 py-2 rounded-lg"
      >
        Try again
      </button>
    </div>
  );
}
