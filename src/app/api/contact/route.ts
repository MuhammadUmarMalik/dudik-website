import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { contactQuoteSchema } from "@/lib/validation/contact";
import { deliverContactInquiry } from "@/services/contact-delivery";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = contactQuoteSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please review the highlighted fields and try again.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const result = await deliverContactInquiry(parsed.data);

  if (result.ok) {
    return NextResponse.json(
      {
        ok: true,
        delivered: true,
        provider: result.provider,
        message:
          "Thank you! Kim received your quote request and will reply with next steps.",
      },
      { status: 200 }
    );
  }

  if (!result.configured) {
    return NextResponse.json(
      {
        ok: false,
        delivered: false,
        configured: false,
        fallbackEmail: siteConfig.email,
        message:
          "Email delivery is not configured on this server yet (set RESEND_API_KEY + CONTACT_FROM_EMAIL or CONTACT_WEBHOOK_URL). You can still email Kim directly below.",
      },
      { status: 503 }
    );
  }

  return NextResponse.json(
    {
      ok: false,
      delivered: false,
      configured: true,
      message:
        "We could not deliver your inquiry via the mail provider. Please try again or email info@dudikbookkeepingsolutions.com.",
    },
    { status: 502 }
  );
}
