import type { Metadata } from "next";
import { getAllNotes } from "@/lib/notes";
import { NotesIndexView } from "@/components/NotesIndexView";

export const metadata: Metadata = {
  title: "Notes & Curations",
  description:
    "Bilingual essays, book reviews, museum reflections, systems & strategy notes, and personal reading list.",
};

export default function NotesPage() {
  const essays = getAllNotes();
  return <NotesIndexView recentEssays={essays} />;
}
