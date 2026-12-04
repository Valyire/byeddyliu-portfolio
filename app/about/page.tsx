import type { Metadata } from "next";
import { AboutView } from "@/components/AboutView";

export const metadata: Metadata = {
  title: "About",
  description:
    "Haoyi (Eddy) Liu — Policy Researcher, AI Builder & Cross-Border Strategist across APAC & North America. Brown University MPA & UC Davis BA.",
};

export default function AboutPage() {
  return <AboutView />;
}
