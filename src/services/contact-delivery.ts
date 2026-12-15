import { siteConfig } from "@/config/site";
import type { ContactQuoteInput } from "@/lib/validation/contact";

export type DeliveryResult =
  | { ok: true; provider: "resend" | "webhook" }
  | { ok: false; configured: false; reason: "EMAIL_PROVIDER_NOT_CONFIGURED" }
  | { ok: false; configured: true; reason: string };

/**
 * Isolated server-side contact delivery service.
 * Supports Resend (RESEND_API_KEY + CONTACT_FROM_EMAIL) or a webhook URL
 * (CONTACT_WEBHOOK_URL). Never simulates delivery when unconfigured.
 */
export async function deliverContactInquiry(
  payload: ContactQuoteInput
): Promise<DeliveryResult> {
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || siteConfig.email;
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();

  if (resendApiKey && fromEmail) {
    const subjectLine = payload.interest
      ? `New Quote Inquiry (${payload.interest}) from ${payload.name}`
      : `New Free Quote Inquiry from ${payload.name}`;

    const textBody = [
      `Name: ${payload.name}`,
      `Email: ${payload.email}`,
      `Phone: ${payload.phone || "Not provided"}`,
      payload.interest ? `Selected Package/Service: ${payload.interest}` : null,
      `Consent Accepted: Yes`,
      "",
      "Message:",
      payload.message,
    ]
      .filter(Boolean)
      .join("\n");

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: payload.email,
        subject: subjectLine,
        text: textBody,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => "Unknown Resend error");
      return {
        ok: false,
        configured: true,
        reason: `Resend request failed (${response.status}): ${errorText}`,
      };
    }

    return { ok: true, provider: "resend" };
  }

  if (webhookUrl) {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        source: siteConfig.legalEntity,
        submittedAt: new Date().toISOString(),
        ...payload,
      }),
    });

    if (!response.ok) {
      return {
        ok: false,
        configured: true,
        reason: `Webhook request failed with status ${response.status}.`,
      };
    }

    return { ok: true, provider: "webhook" };
  }

  return {
    ok: false,
    configured: false,
    reason: "EMAIL_PROVIDER_NOT_CONFIGURED",
  };
}
