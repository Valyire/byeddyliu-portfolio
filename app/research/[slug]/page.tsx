import type { Metadata } from "next";
import { notFound } from "next/navigation";
import researchData from "@/data/research.json";
import { ResearchCaseView } from "@/components/ResearchCaseView";

export const dynamicParams = false;

export function generateStaticParams() {
  return researchData.caseStudies.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = researchData.caseStudies.find((c) => c.slug === slug);
  if (!item) return { title: "Research Case Study" };

  return {
    title: item.title.en,
    description: item.subtitle.en,
  };
}

export default async function ResearchCasePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = researchData.caseStudies.find((c) => c.slug === slug);
  if (!item) notFound();

  return <ResearchCaseView item={item} />;
}
