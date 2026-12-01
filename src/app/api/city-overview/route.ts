import { getPlace } from "@/data/cities";
import { getCityOverview } from "@/lib/city-overview";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const place = getPlace(searchParams.get("city"), searchParams.get("format"));
  return Response.json(await getCityOverview(place.areaId, place.format === "remote"));
}
