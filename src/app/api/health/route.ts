import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";

export async function GET() {
  return NextResponse.json(
    {
      status: "ok",
      service: siteConfig.name,
      runtime: "nextjs-nodejs",
      timestamp: new Date().toISOString(),
      endpoints: [
        "GET /api/health",
        "GET /api/profiles",
        "GET|POST /api/waitlist",
        "GET|POST /api/contact",
        "GET /api/legal",
      ],
    },
    { status: 200 }
  );
}
