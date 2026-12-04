import type { Metadata } from "next";
import { ResearchIndexView } from "@/components/ResearchIndexView";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Spatial conflict cartography at Brown University Watson Institute and empirical environmental, supply-chain, and policy research.",
};

export default function ResearchPage() {
  return <ResearchIndexView />;
}
