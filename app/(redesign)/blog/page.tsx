import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { BLOG_POSTS } from "@/data/blog";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  safeJsonLd,
} from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { IconArrowRight } from "@/components/ui/Icon";

export const metadata: Metadata = buildPageMetadata({
  path: "/blog/",
  title: "Dubai Desert & UAE Travel Journal | Private Desert Safari",
  description:
    "Practical local guides to Dubai desert dining, VIP safaris, dune buggies, Abu Dhabi day trips, Hatta Mountains, and Yas Island parks.",
  image: "/images/opt/evening-desert-safari-1280.webp",
  imageAlt: "Dubai desert travel guides and planning journal",
});

export default function BlogListingPage() {
  const [featured, ...rest] = BLOG_POSTS;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Journal", path: "/blog/" },
  ];
  const breadcrumbLd = buildBreadcrumbJsonLd(crumbs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbLd) }}
      />

      <section
        data-surface="night"
        className="bg-night-950 pb-14 pt-16 text-ivory lg:pb-20 lg:pt-20"
      >
        <div className="container-editorial">
          <Breadcrumbs items={crumbs} tone="dark" />
          <div className="max-w-2xl">
            <p className="type-eyebrow text-gold-300">Travel Journal · UAE</p>
            <h1 className="type-display mt-3.5 text-ivory text-balance">
              Dubai Desert &amp; UAE Planning Guides
            </h1>
            <p className="type-body-lg mt-5 text-mist">
              Straightforward local advice on desert seasons, private dining
              planning, off-road vehicles, and day trips across the Emirates.
            </p>
          </div>
        </div>
      </section>

      <section
        data-surface="ivory"
        className="section-md bg-[var(--surface)] text-[var(--text)]"
      >
        <div className="container-editorial">
          {/* Featured Article */}
          <Reveal>
            <Link
              href={`/blog/${featured.slug}/`}
              className="group grid overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface-elevated)] transition-colors hover:border-[var(--border-strong)] lg:grid-cols-12"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-night-800 lg:col-span-7 lg:aspect-auto lg:min-h-[380px]">
                <Image
                  src={featured.image}
                  alt={featured.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-[1.035]"
                />
              </div>
              <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-5 lg:p-12">
                <p className="type-eyebrow text-[var(--accent)]">
                  {featured.category} · {featured.readTime}
                </p>
                <h2 className="mt-3 font-display text-[2rem] font-medium leading-tight text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
                  {featured.title}
                </h2>
                <p className="type-body mt-4 text-[var(--text-muted)]">
                  {featured.excerpt}
                </p>
                <span className="mt-7 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                  <span>Read Guide</span>
                  <IconArrowRight
                    size={15}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </span>
              </div>
            </Link>
          </Reveal>

          {/* Remaining Articles */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((post, idx) => (
              <Reveal key={post.slug} delay={idx * 0.05}>
                <Link
                  href={`/blog/${post.slug}/`}
                  className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface-elevated)] transition-colors hover:border-[var(--border-strong)]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-night-800">
                    <Image
                      src={post.image}
                      alt={post.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="type-eyebrow text-[var(--accent)]">
                      {post.category} · {post.readTime}
                    </p>
                    <h2 className="mt-2.5 font-display text-[1.45rem] font-medium leading-snug text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
                      {post.title}
                    </h2>
                    <p className="type-body mt-2.5 flex-1 text-[0.9375rem] text-[var(--text-muted)]">
                      {post.excerpt}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                      <span>Read Article</span>
                      <IconArrowRight
                        size={14}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
