import Link from "next/link";

export default function BlogHeader({
  eyebrow,
  title,
  crumbs,
  compact = false,
}: {
  eyebrow: string;
  title: string;
  crumbs: { href?: string; label: string }[];
  compact?: boolean;
}) {
  return (
    <section className="relative bg-dark text-white py-16 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10 pointer-events-none"
        style={{ backgroundImage: "url(/assets/images/backgrounds/page-header-bg-1-1.webp)" }}
      />
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <span className="text-primary font-bold text-xs uppercase tracking-widest block mb-2">{eyebrow}</span>
        <h1 className={`${compact ? "text-2xl md:text-4xl" : "text-3xl md:text-5xl"} font-black max-w-3xl leading-tight`}>{title}</h1>
        <div className="mt-4 flex items-center gap-2 text-xs md:text-sm text-gray-400">
          {crumbs.map((crumb, index) => (
            <span key={`${crumb.label}-${index}`} className="flex items-center gap-2 min-w-0">
              {index > 0 && <span>/</span>}
              {crumb.href ? (
                <Link href={crumb.href} className="hover:text-primary transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-white line-clamp-1">{crumb.label}</span>
              )}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
