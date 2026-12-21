import Link from "next/link";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function Breadcrumbs({
  items,
  tone = "dark",
}: {
  items: BreadcrumbItem[];
  tone?: "dark" | "light";
}) {
  const muted = tone === "dark" ? "text-mist" : "text-stone";
  const current = tone === "dark" ? "text-gold-300" : "text-ink";
  const hover = tone === "dark" ? "hover:text-ivory" : "hover:text-ink";

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className={`flex flex-wrap items-center gap-2 text-xs tracking-wide ${muted}`}>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.path} className="inline-flex items-center gap-2">
              {idx > 0 && (
                <span aria-hidden="true" className="opacity-50">
                  /
                </span>
              )}
              {isLast ? (
                <span aria-current="page" className={`font-medium ${current}`}>
                  {item.name}
                </span>
              ) : (
                <Link href={item.path} className={`transition-colors ${hover}`}>
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
