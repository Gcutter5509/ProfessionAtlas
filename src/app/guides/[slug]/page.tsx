import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuideArticleView } from "@/components/guides-view";
import { getGuide, GUIDES } from "@/data/guides";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/guides/[slug]">): Promise<Metadata> {
  const g = getGuide((await params).slug);
  return g
    ? {
        title: `${g.title} — Атлас профессий`,
        description: g.excerpt,
      }
    : { title: "Статья не найдена — Атлас профессий" };
}

export default async function GuideDetailPage({ params }: PageProps<"/guides/[slug]">) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  return <GuideArticleView guide={g} />;
}
