import { notFound } from "next/navigation";
import { ProfessionView } from "@/components/profession-view";
import { formatStudy, getProfession, PROFESSIONS } from "@/data/professions";

export function generateStaticParams() {
  return PROFESSIONS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/professions/[slug]">) {
  const p = getProfession((await params).slug);
  return p
    ? {
        title: `${p.name} — Атлас профессий`,
        description: p.short,
        alternates: { canonical: `/professions/${p.slug}` },
      }
    : { title: "Профессия не найдена" };
}

export default async function ProfessionPage({ params }: PageProps<"/professions/[slug]">) {
  const p = getProfession((await params).slug);
  if (!p) notFound();

  const similar = PROFESSIONS.filter(
    (o) => o.slug !== p.slug && (o.sphere === p.sphere || o.traits[0] === p.traits[0]),
  ).slice(0, 6);

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `Сколько учиться на профессию «${p.name}»?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `${p.study.path}. Минимальный ориентир до старта работы — ${formatStudy(p.study.years)}.`,
        },
      },
      {
        "@type": "Question",
        name: `Какие профильные предметы ЕНТ нужны для направления «${p.name}»?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Основные профильные предметы: ${p.ent}.`,
        },
      },
      {
        "@type": "Question",
        name: `Где работают специалисты и какие навыки ценятся в профессии «${p.name}»?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Типичные места работы: ${p.workplaces.join(", ")}. Ключевые навыки: ${p.skills.join(", ")}.`,
        },
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <ProfessionView p={p} similar={similar} />
    </>
  );
}
