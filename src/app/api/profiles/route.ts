import { NextRequest, NextResponse } from "next/server";
import { discoveryProfiles } from "@/data/profiles";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const city = searchParams.get("city")?.trim().toLowerCase();
  const interest = searchParams.get("interest")?.trim().toLowerCase();

  let filtered = discoveryProfiles;

  if (city) {
    filtered = filtered.filter((profile) =>
      profile.city.toLowerCase().includes(city)
    );
  }

  if (interest) {
    filtered = filtered.filter((profile) =>
      profile.interests.some((item) => item.toLowerCase().includes(interest))
    );
  }

  return NextResponse.json({
    count: filtered.length,
    profiles: filtered,
  });
}
