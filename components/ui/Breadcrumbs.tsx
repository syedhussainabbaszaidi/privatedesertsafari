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
    <nav aria-label="Breadcrumb" className="mb-5">
      <ol
        className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-xs tracking-wide ${muted}`}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li
              key={item.path}
              className="inline-flex min-w-0 items-center gap-2"
            >
              {idx > 0 && (
                <span aria-hidden="true" className="opacity-55">
                  &gt;
                </span>
              )}
              {isLast ? (
                <span
                  aria-current="page"
                  title={item.name}
                  className={`max-w-[210px] truncate font-medium sm:max-w-[360px] md:max-w-none ${current}`}
                >
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.path}
                  className={`whitespace-nowrap transition-colors ${hover}`}
                >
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
