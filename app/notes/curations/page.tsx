import type { Metadata } from "next";
import { CurationsView } from "@/components/CurationsView";

export const metadata: Metadata = {
  title: "Curations & Marginalia",
  description:
    "Art & Exhibitions, Systems & Strategy (game theory & F1 race strategy), and personal Reading List.",
};

export default function CurationsPage() {
  return <CurationsView />;
}
