import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ALL_EXPERIENCE_SLUGS,
  getExperienceBySlug,
  getRelatedSummaries,
} from "@/data/experiences";
import { buildPageMetadata } from "@/lib/seo";
import { ExperienceTemplate } from "@/components/templates/ExperienceTemplate";

export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_EXPERIENCE_SLUGS.map((experience) => ({ experience }));
}

type Props = { params: Promise<{ experience: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { experience: slug } = await params;
  const data = getExperienceBySlug(slug);
  if (!data) return {};

  const socialImg = data.hero.src.replace(/\.webp$/, "-1280.webp");
  return buildPageMetadata({
    path: `/${data.slug}/`,
    title: data.metaTitle,
    description: data.metaDescription,
    image: socialImg,
    imageAlt: data.hero.alt,
  });
}

export default async function ExperienceRoutePage({ params }: Props) {
  const { experience: slug } = await params;
  const data = getExperienceBySlug(slug);
  if (!data) notFound();

  const related = getRelatedSummaries(data.relatedSlugs);
  return <ExperienceTemplate experience={data} related={related} />;
}
