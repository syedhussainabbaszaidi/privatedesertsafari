import Image from "next/image";

export interface ImageFrameProps {
  src: string;
  alt: string;
  aspect?: "4/3" | "3/2" | "16/10" | "4/5" | "1/1" | "16/9";
  sizes: string;
  priority?: boolean;
  caption?: string;
  className?: string;
  imgClassName?: string;
}

const ASPECT_MAP: Record<NonNullable<ImageFrameProps["aspect"]>, string> = {
  "4/3": "aspect-[4/3]",
  "3/2": "aspect-[3/2]",
  "16/10": "aspect-[16/10]",
  "4/5": "aspect-[4/5]",
  "1/1": "aspect-square",
  "16/9": "aspect-video",
};

export function ImageFrame({
  src,
  alt,
  aspect = "4/3",
  sizes,
  priority = false,
  caption,
  className = "",
  imgClassName = "",
}: ImageFrameProps) {
  return (
    <figure
      className={`group relative overflow-hidden rounded-[var(--radius-sm)] bg-night-800 ${ASPECT_MAP[aspect]} ${className}`.trim()}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={`object-cover transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-[1.035] ${imgClassName}`.trim()}
      />
      {caption && (
        <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-night-950/85 via-night-950/35 to-transparent px-5 pb-4 pt-12 text-ivory">
          <span className="font-display text-lg tracking-wide">{caption}</span>
        </figcaption>
      )}
    </figure>
  );
}
