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
    <figure className={`group flex flex-col overflow-hidden rounded-none bg-night-900 ${className}`.trim()}>
      <div className={`relative w-full overflow-hidden bg-night-900 ${ASPECT_MAP[aspect]}`}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          loading="eager"
          decoding="async"
          className={`object-cover object-center transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-[1.035] ${imgClassName}`.trim()}
        />
      </div>
      {caption && (
        <figcaption className="border-t border-[#C9A15B]/25 bg-[#0B1220] px-5 py-3.5 text-ivory">
          <span className="font-display text-base tracking-wide">{caption}</span>
        </figcaption>
      )}
    </figure>
  );
}
