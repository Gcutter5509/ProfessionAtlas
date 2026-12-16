import type { Metadata } from "next";
import { Catalog } from "@/components/catalog";
import { HomeGuides } from "@/components/home-guides";
import { HomeHero } from "@/components/home-hero";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <div className="space-y-8 sm:space-y-10">
      <HomeHero />
      <Catalog />
      <HomeGuides />
    </div>
  );
}
