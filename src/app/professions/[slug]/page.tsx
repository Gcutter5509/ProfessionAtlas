import { notFound } from "next/navigation";
import { ProfessionView } from "@/components/profession-view";
import { getProfession, PROFESSIONS } from "@/data/professions";

export function generateStaticParams() {
  return PROFESSIONS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/professions/[slug]">) {
  const p = getProfession((await params).slug);
  return p
    ? {
        title: `${p.name} — Атлас профессий`,
        description: p.short,
      }
    : { title: "Профессия не найдена" };
}

export default async function ProfessionPage({ params }: PageProps<"/professions/[slug]">) {
  const p = getProfession((await params).slug);
  if (!p) notFound();

  const similar = PROFESSIONS.filter(
    (o) => o.slug !== p.slug && (o.sphere === p.sphere || o.traits[0] === p.traits[0]),
  ).slice(0, 6);

  return <ProfessionView p={p} similar={similar} />;
}
