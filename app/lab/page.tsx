import type { Metadata } from "next";
import { LabIndexView } from "@/components/LabIndexView";

export const metadata: Metadata = {
  title: "Lab & Artifacts",
  description:
    "Diplosync IR AI research platform, OSINT Nexus intelligence agent, and spatial & academic editorial craft.",
};

export default function LabPage() {
  return <LabIndexView />;
}
