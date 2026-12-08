import type { Metadata } from "next";
import { DossierView } from "@/components/DossierView";

export const metadata: Metadata = {
  title: "Reference Dossier",
  description: "Unlisted academic dossier and document archive.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function DossierPage() {
  return <DossierView />;
}
