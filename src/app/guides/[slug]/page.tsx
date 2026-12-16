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
        alternates: { canonical: `/guides/${g.slug}` },
        openGraph: {
          type: "article",
          title: g.title,
          description: g.excerpt,
          publishedTime: g.updatedAt,
          modifiedTime: g.updatedAt,
        },
      }
    : { title: "Статья не найдена — Атлас профессий" };
}

export default async function GuideDetailPage({ params }: PageProps<"/guides/[slug]">) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: g.title,
    description: g.excerpt,
    datePublished: g.updatedAt,
    dateModified: g.updatedAt,
    inLanguage: "ru",
    author: { "@type": "Organization", name: "Атлас профессий", url: "https://www.profatlas.me" },
    publisher: {
      "@type": "Organization",
      name: "Атлас профессий",
      url: "https://www.profatlas.me",
      logo: { "@type": "ImageObject", url: "https://www.profatlas.me/icon-512.png" },
    },
    mainEntityOfPage: `https://www.profatlas.me/guides/${g.slug}`,
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Атлас профессий", item: "https://www.profatlas.me/" },
      { "@type": "ListItem", position: 2, name: "Гид абитуриента", item: "https://www.profatlas.me/guides" },
      { "@type": "ListItem", position: 3, name: g.title, item: `https://www.profatlas.me/guides/${g.slug}` },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <GuideArticleView guide={g} />
    </>
  );
}
