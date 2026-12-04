import type { Metadata } from "next";
import { getAllDispatchPosts } from "@/lib/dispatch";
import { DispatchList } from "@/components/DispatchList";
import { AdvisoryFooter } from "@/components/AdvisoryFooter";

export const metadata: Metadata = {
  title: "Dispatch & Field Memos",
  description:
    "Bilingual essays and operational playbooks on cross-border growth funnels, Hong Kong market acquisition, and Bay Area AI governance.",
};

export default function DispatchIndexPage() {
  const posts = getAllDispatchPosts();

  return (
    <>
      <DispatchList posts={posts} showFilters />
      <AdvisoryFooter />
    </>
  );
}
