import Link from "next/link";

export default function Pagination({
  page,
  totalPages,
  basePath,
}: {
  page: number;
  totalPages: number;
  basePath: string;
}) {
  if (totalPages <= 1) return null;

  const hrefFor = (n: number) => (n <= 1 ? `${basePath}/` : `${basePath}/page/${n}/`);
  const items: number[] = [];
  for (let n = 1; n <= totalPages; n += 1) {
    if (n === 1 || n === totalPages || Math.abs(n - page) <= 1) items.push(n);
  }

  const linkClass =
    "text-xs font-bold px-4 py-2 rounded-full border border-gray-200 bg-white text-gray-600 hover:border-primary hover:text-primary transition-all";

  return (
    <nav className="mt-10 flex flex-wrap items-center justify-center gap-2" aria-label="Pagination">
      {page > 1 && (
        <Link href={hrefFor(page - 1)} className={linkClass}>
          Previous
        </Link>
      )}
      {items.map((n, index) => {
        const previous = items[index - 1];
        const showGap = previous !== undefined && n - previous > 1;
        const current = n === page;
        return (
          <span key={n} className="flex items-center gap-2">
            {showGap && <span className="text-gray-300 text-xs">…</span>}
            <Link
              href={hrefFor(n)}
              aria-current={current ? "page" : undefined}
              className={`text-xs font-bold min-w-9 text-center px-3 py-2 rounded-full border transition-all ${
                current
                  ? "bg-primary text-white border-primary"
                  : "bg-white text-gray-600 border-gray-200 hover:border-primary hover:text-primary"
              }`}
            >
              {n}
            </Link>
          </span>
        );
      })}
      {page < totalPages && (
        <Link href={hrefFor(page + 1)} className={linkClass}>
          Next
        </Link>
      )}
    </nav>
  );
}
