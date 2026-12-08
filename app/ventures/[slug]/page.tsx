import type { Metadata } from "next";
import { notFound } from "next/navigation";
import venturesData from "@/data/ventures.json";
import { VentureDetailView } from "@/components/VentureDetailView";
import { UcircleDetailView } from "@/components/UcircleDetailView";
import { BayAreaAiDetailView } from "@/components/BayAreaAiDetailView";
import { NaFoodStudyDetailView } from "@/components/NaFoodStudyDetailView";

export const dynamicParams = false;

export function generateStaticParams() {
  return venturesData.projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = venturesData.projects.find((p) => p.slug === slug);
  if (!project) return { title: "Venture" };

  return {
    title: project.title.en,
    description: project.tagline.en,
  };
}

export default async function VentureDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === "ucircle") {
    return <UcircleDetailView />;
  }
  if (slug === "bay-area-ai") {
    return <BayAreaAiDetailView />;
  }
  if (slug === "na-food-study") {
    return <NaFoodStudyDetailView />;
  }

  const project = venturesData.projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return <VentureDetailView project={project} />;
}
