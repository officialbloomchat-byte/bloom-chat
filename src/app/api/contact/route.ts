import { NextRequest, NextResponse } from "next/server";
import { addContactSubmission, listContactSubmissions } from "@/lib/store";
import { isNonEmptyString, isValidEmail } from "@/lib/validation";

export async function GET() {
  const submissions = await listContactSubmissions();
  return NextResponse.json({
    totalInquiries: submissions.length,
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Record<string, unknown>;

    if (!isNonEmptyString(body.name, 2, 80)) {
      return NextResponse.json(
        { error: "Please provide your full name (2–80 characters)." },
        { status: 400 }
      );
    }

    if (!isValidEmail(body.email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const topic = isNonEmptyString(body.topic, 2, 80)
      ? body.topic
      : "General Inquiry";

    if (!isNonEmptyString(body.message, 10, 2000)) {
      return NextResponse.json(
        { error: "Please enter a message of at least 10 characters." },
        { status: 400 }
      );
    }

    const ticket = await addContactSubmission({
      name: body.name,
      email: body.email,
      topic,
      message: body.message,
    });

    return NextResponse.json(
      {
        success: true,
        ticketId: ticket.id,
        message:
          "Thanks for reaching out to Bloom Chat. Our team has received your inquiry.",
        submittedAt: ticket.createdAt,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload. Please send valid JSON." },
      { status: 400 }
    );
  }
}
