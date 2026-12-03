import { NextRequest, NextResponse } from "next/server";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  topic?: unknown;
  message?: unknown;
  company?: unknown;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitize(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

export async function POST(request: NextRequest) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  // Honeypot trap: silently accept bot submissions without processing
  const honeypot = sanitize(body.company, 100);
  if (honeypot.length > 0) {
    return NextResponse.json({
      ok: true,
      message: "Message received.",
    });
  }

  const name = sanitize(body.name, 100);
  const email = sanitize(body.email, 160);
  const topic = sanitize(body.topic, 140) || "Portfolio inquiry";
  const message = sanitize(body.message, 2000);

  if (name.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please enter your name (at least 2 characters)." },
      { status: 400 }
    );
  }

  if (!EMAIL_PATTERN.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (message.length < 10) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please include a message of at least 10 characters.",
      },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";

  if (resendApiKey && toEmail) {
    try {
      const resendResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio] ${topic} — ${name}`,
          text: `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`,
        }),
      });

      if (!resendResponse.ok) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "Email delivery failed upstream. Please reach out directly on LinkedIn.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        message: "Thanks for reaching out — your message has been sent.",
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Unable to connect to the mail service. Please try LinkedIn instead.",
        },
        { status: 502 }
      );
    }
  }

  if (process.env.NODE_ENV !== "production") {
    console.info("[contact:dev]", { name, email, topic, message });
    return NextResponse.json(
      {
        ok: true,
        message:
          "Message validated in development mode (set RESEND_API_KEY and CONTACT_TO_EMAIL for live delivery).",
      },
      { status: 202 }
    );
  }

  return NextResponse.json(
    {
      ok: false,
      error:
        "Direct email delivery is not configured yet. Please connect via LinkedIn.",
    },
    { status: 503 }
  );
}
