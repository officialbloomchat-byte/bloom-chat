import { NextRequest, NextResponse } from "next/server";
import { addWaitlistEntry, listWaitlistEntries } from "@/lib/store";
import { isNonEmptyString, isValidEmail } from "@/lib/validation";

export async function GET() {
  const entries = await listWaitlistEntries();
  return NextResponse.json({
    totalSignups: entries.length,
    recentCities: Array.from(new Set(entries.map((entry) => entry.city))).slice(
      0,
      6
    ),
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Record<string, unknown>;

    if (!isNonEmptyString(body.name, 2, 80)) {
      return NextResponse.json(
        { error: "Please enter your name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (!isValidEmail(body.email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!isNonEmptyString(body.city, 2, 80)) {
      return NextResponse.json(
        { error: "Please enter your city." },
        { status: 400 }
      );
    }

    const lookingFor = isNonEmptyString(body.lookingFor, 2, 80)
      ? body.lookingFor
      : "Meaningful connection";

    const result = await addWaitlistEntry({
      name: body.name,
      email: body.email,
      city: body.city,
      lookingFor,
    });

    return NextResponse.json(
      {
        success: true,
        alreadyRegistered: !result.created,
        message: result.created
          ? "Welcome to Bloom Chat! You're on the priority early-access list."
          : "You're already on the Bloom Chat early-access list.",
        entry: {
          id: result.entry.id,
          name: result.entry.name,
          city: result.entry.city,
          createdAt: result.entry.createdAt,
        },
        totalSignups: result.totalCount,
      },
      { status: result.created ? 201 : 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload. Please send valid JSON." },
      { status: 400 }
    );
  }
}
