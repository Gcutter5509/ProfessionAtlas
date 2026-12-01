import { getPlace } from "@/data/cities";
import { getPlaceOverview } from "@/lib/city-overview";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const place = getPlace(searchParams.get("country"), searchParams.get("city"), searchParams.get("format"));
  return Response.json(await getPlaceOverview(place));
}
