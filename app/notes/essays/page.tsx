import type { Metadata } from "next";
import { getAllNotes } from "@/lib/notes";
import { EssaysListView } from "@/components/EssaysListView";

export const metadata: Metadata = {
  title: "Essays & Book Reviews",
  description:
    "Bilingual MDX essays on North America fieldwork, Bay Area AI, and spatial policy cartography.",
};

export default function EssaysPage() {
  const essays = getAllNotes();
  return <EssaysListView essays={essays} />;
}
