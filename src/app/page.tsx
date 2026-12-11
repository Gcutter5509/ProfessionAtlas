import { Catalog } from "@/components/catalog";
import { HomeHero } from "@/components/home-hero";

export default function Home() {
  return (
    <div className="space-y-8 sm:space-y-10">
      <HomeHero />
      <Catalog />
    </div>
  );
}
