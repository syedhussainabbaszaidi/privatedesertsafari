import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { BLOG_POSTS, getBlogPostBySlug } from "@/data/blog";
import { SITE_CONFIG, buildWhatsAppUrl, canonicalUrl } from "@/lib/site-config";
import { buildPageMetadata, safeJsonLd } from "@/lib/seo";
import { InnerBanner } from "@/components/ui/InnerBanner";
import { Button } from "@/components/ui/Button";
import { IconArrowRight, IconWhatsApp } from "@/components/ui/Icon";

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  return buildPageMetadata({
    path: `/blog/${post.slug}/`,
    title: `${post.title} | Private Desert Safari`,
    description: post.excerpt,
    image: post.image.replace(/\.webp$/, "-1280.webp"),
    imageAlt: post.imageAlt,
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Journal", path: "/blog/" },
    { name: post.title, path: `/blog/${post.slug}/` },
  ];
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    mainEntityOfPage: canonicalUrl(`/blog/${post.slug}/`),
    author: { "@type": "Organization", name: SITE_CONFIG.name },
    publisher: { "@type": "Organization", name: SITE_CONFIG.name },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(articleLd) }}
      />

      <article
        data-surface="ivory"
        className="bg-[var(--surface)] text-[var(--text)]"
      >
        <InnerBanner
          breadcrumbs={crumbs}
          eyebrow={`${post.category} · ${post.readTime}`}
          title={post.title}
          intro={post.excerpt}
          image={post.image}
          imageAlt={post.imageAlt}
        />

        <div className="container-editorial max-w-4xl py-12 lg:py-16">
          <div className="mx-auto max-w-[68ch] space-y-10">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-[1.75rem] font-medium leading-snug text-ink">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-4">
                  {section.paragraphs.map((p) => (
                    <p key={p} className="type-body text-stone">
                      {p}
                    </p>
                  ))}
                </div>
              </section>
            ))}

            <div className="rounded-[var(--radius-sm)] border border-[var(--border)] bg-sand-100 p-7 sm:p-8">
              <p className="type-eyebrow text-[var(--accent)]">
                Ready to Plan?
              </p>
              <p className="mt-2 font-display text-2xl font-medium text-ink">
                {post.relatedLabel}
              </p>
              <p className="type-body mt-2 text-stone">
                Speak directly with our Dubai team for current availability and
                a clear written quotation.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href={post.relatedHref} variant="primary" size="md">
                  <span>View Experience</span>
                  <IconArrowRight size={15} />
                </Button>
                <Button
                  href={buildWhatsAppUrl(
                    `Hello Private Desert Safari, I just read "${post.title}" and would like to enquire.`
                  )}
                  variant="whatsapp"
                  size="md"
                >
                  <IconWhatsApp size={16} />
                  <span>Ask on WhatsApp</span>
                </Button>
              </div>
            </div>

            <div className="border-t border-[var(--border)] pt-6">
              <Link
                href="/blog/"
                className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)] hover:text-ink"
              >
                ← Back to Travel Journal
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
