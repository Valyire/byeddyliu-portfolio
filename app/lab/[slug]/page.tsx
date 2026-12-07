import type { Metadata } from "next";
import { notFound } from "next/navigation";
import labData from "@/data/lab.json";
import { LabDetailView } from "@/components/LabDetailView";
import { DiplosyncDetailView } from "@/components/DiplosyncDetailView";
import { LabArtifactsView } from "@/components/LabArtifactsView";

export const dynamicParams = false;

export function generateStaticParams() {
  return labData.artifacts.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const artifact = labData.artifacts.find((a) => a.slug === slug);
  if (!artifact) return { title: "Lab Artifact" };

  return {
    title: artifact.title.en,
    description: artifact.tagline.en,
  };
}

export default async function LabDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === "diplosync") {
    return <DiplosyncDetailView />;
  }
  if (slug === "artifacts") {
    return <LabArtifactsView />;
  }

  const artifact = labData.artifacts.find((a) => a.slug === slug);
  if (!artifact) notFound();

  return <LabDetailView artifact={artifact} />;
}
