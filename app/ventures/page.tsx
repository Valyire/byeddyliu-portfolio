import type { Metadata } from "next";
import { VenturesIndexView } from "@/components/VenturesIndexView";

export const metadata: Metadata = {
  title: "Ventures & Fieldwork",
  description:
    "Ucircle cross-border student platform, North America & Bay Area primary fieldwork, and DHEAfrica international supply-chain execution.",
};

export default function VenturesPage() {
  return <VenturesIndexView />;
}
