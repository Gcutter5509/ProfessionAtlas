import { getPlace } from "@/data/cities";
import { getProfession } from "@/data/professions";
import { getProfessionVacancies } from "@/lib/hh";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const prof = getProfession(searchParams.get("slug") ?? "");
  if (!prof) return Response.json({ error: "Профессия не найдена" }, { status: 404 });
  const place = getPlace(searchParams.get("country"), searchParams.get("city"), searchParams.get("format"));
  const stats = await getProfessionVacancies(prof.slug, place);
  return Response.json(stats);
}
