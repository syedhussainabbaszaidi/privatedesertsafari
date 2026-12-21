import { HOME_GALLERY } from "@/data/home";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ImageFrame } from "@/components/ui/ImageFrame";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function GallerySection() {
  const [first, second, third, fourth, fifth] = HOME_GALLERY.items;

  return (
    <section
      data-surface="sand"
      aria-labelledby="gallery-heading"
      className="section-md bg-[var(--surface)] text-[var(--text)]"
    >
      <div className="container-editorial">
        <Reveal>
          <SectionHeader
            eyebrow={HOME_GALLERY.eyebrow}
            title={HOME_GALLERY.title}
            lead={HOME_GALLERY.lead}
            align="center"
            headingId="gallery-heading"
          />
        </Reveal>

        {/* Editorial bento mosaic */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          <Reveal variant="clip" className="sm:col-span-2 lg:col-span-7">
            <ImageFrame
              src={first.src}
              alt={first.alt}
              caption={first.caption}
              aspect="16/10"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
          </Reveal>

          <Reveal delay={0.07} className="lg:col-span-5">
            <ImageFrame
              src={second.src}
              alt={second.alt}
              caption={second.caption}
              aspect="4/3"
              sizes="(max-width: 1024px) 50vw, 42vw"
              className="lg:h-full lg:aspect-auto"
            />
          </Reveal>

          {[third, fourth, fifth].map((item, idx) => (
            <Reveal
              key={item.caption}
              delay={0.08 * (idx + 1)}
              className="lg:col-span-4"
            >
              <ImageFrame
                src={item.src}
                alt={item.alt}
                caption={item.caption}
                aspect="4/3"
                sizes="(max-width: 1024px) 50vw, 33vw"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
