import { getFeaturedDispatchPosts } from "@/lib/dispatch";
import { HeroExecutive } from "@/components/HeroExecutive";
import { KpiBentoGrid } from "@/components/KpiBentoGrid";
import { FunnelShowcase } from "@/components/FunnelShowcase";
import { SpatialLab } from "@/components/SpatialLab";
import { DispatchList } from "@/components/DispatchList";
import { AdvisoryFooter } from "@/components/AdvisoryFooter";

export default function HomePage() {
  const featuredPosts = getFeaturedDispatchPosts(4);

  return (
    <>
      <HeroExecutive />
      <KpiBentoGrid />
      <FunnelShowcase />
      <SpatialLab />
      <DispatchList posts={featuredPosts} showFilters={false} />
      <AdvisoryFooter />
    </>
  );
}
