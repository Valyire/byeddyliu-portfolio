import type { Metadata } from "next";
import { PapersArchiveView } from "@/components/PapersArchiveView";

export const metadata: Metadata = {
  title: "Empirical Papers & Policy",
  description:
    "CSA 2023 environmental & supply-chain research, longitudinal quantitative studies in R, Bay-Delta governance, and maritime industrial shifts.",
};

export default function ResearchPapersPage() {
  return <PapersArchiveView />;
}
