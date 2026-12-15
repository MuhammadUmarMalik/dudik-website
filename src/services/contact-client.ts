import type { ContactQuoteInput } from "@/lib/validation/contact";

export type SubmitQuoteResponse =
  | { status: "sent"; message: string }
  | {
      status: "unconfigured";
      message: string;
      fallbackEmail: string;
    }
  | { status: "error"; message: string };

/**
 * Client-side service boundary for submitting quote requests to /api/contact.
 */
export async function submitQuoteRequest(
  data: ContactQuoteInput
): Promise<SubmitQuoteResponse> {
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const json = (await response.json().catch(() => null)) as {
      ok?: boolean;
      configured?: boolean;
      fallbackEmail?: string;
      message?: string;
    } | null;

    if (response.ok && json?.ok) {
      return {
        status: "sent",
        message:
          json.message ||
          "Thank you. Your message has been sent to Kim Dudik.",
      };
    }

    if (response.status === 503 && json?.configured === false) {
      return {
        status: "unconfigured",
        fallbackEmail:
          json.fallbackEmail || "info@dudikbookkeepingsolutions.com",
        message:
          json.message ||
          "Automated form delivery is not yet configured on this environment.",
      };
    }

    return {
      status: "error",
      message:
        json?.message ||
        "We could not send your request right now. Please try again or email Kim directly.",
    };
  } catch {
    return {
      status: "error",
      message:
        "Network error while sending your inquiry. Please check your connection and try again.",
    };
  }
}
