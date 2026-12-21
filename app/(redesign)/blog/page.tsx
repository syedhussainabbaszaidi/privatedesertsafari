import type { Metadata } from "next";
import { BLOG_POSTS } from "@/data/blog";
import { buildPageMetadata } from "@/lib/seo";
import { InnerBanner } from "@/components/ui/InnerBanner";
import { Card } from "@/components/ui/Card";
import { Reveal, StaggerGroup } from "@/components/ui/MotionPrimitives";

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

  return (
    <>
      <InnerBanner
        breadcrumbs={crumbs}
        eyebrow="Travel Journal · UAE"
        title="Dubai Desert & UAE Planning Guides"
        intro="Straightforward local advice on desert seasons, private dining planning, off-road vehicles, and day trips across the Emirates."
        image="/images/opt/evening-desert-safari.webp"
        imageAlt="Golden-hour sand dunes in Dubai's Lahbab desert"
      />

      <section
        data-surface="ivory"
        className="section-md bg-[var(--surface)] text-[var(--text)]"
      >
        <div className="container-editorial">
          <Reveal>
            <Card
              variant="featured"
              tone="dark"
              href={`/blog/${featured.slug}/`}
              image={{ src: featured.image, alt: featured.imageAlt }}
              category={featured.category}
              eyebrow={`${featured.publishedAt} · ${featured.readTime}`}
              title={featured.title}
              description={featured.excerpt}
              ctaLabel="Read Guide"
            />
          </Reveal>

          <StaggerGroup className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {rest.map((post) => (
              <Card
                key={post.slug}
                variant="editorial"
                tone="light"
                href={`/blog/${post.slug}/`}
                image={{ src: post.image, alt: post.imageAlt }}
                category={post.category}
                date={post.publishedAt}
                readTime={post.readTime}
                title={post.title}
                description={post.excerpt}
                ctaLabel="Read Article"
              />
            ))}
          </StaggerGroup>
        </div>
      </section>
    </>
  );
}
