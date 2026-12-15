import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LegacyPage from "@/components/LegacyPage";
import { getAllSlugs, getPage } from "@/lib/pages";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllSlugs().map(slug => ({ slug }));
}

type Props = { params: Promise<{ slug?: string[] }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug = [] } = await params;
  const page = getPage(slug.join("/"));
  if (!page) return {};
  const canonicalPath = slug.length ? "/" + slug.join("/") + "/" : "/";
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: canonicalPath },
    openGraph: { title: page.title, description: page.description, url: canonicalPath, type: "website" },
    twitter: { card: "summary_large_image", title: page.title, description: page.description }
  };
}

export default async function Page({ params }: Props) {
  const { slug = [] } = await params;
  const page = getPage(slug.join("/"));
  if (!page) notFound();
  return <LegacyPage html={page.html} scripts={page.scripts} />;
}
