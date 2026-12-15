import { z } from "zod";

export const contactQuoteSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Name must be 120 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address (for example, you@business.com).")
    .max(160, "Email must be 160 characters or fewer."),
  phone: z
    .string()
    .trim()
    .max(32, "Phone number must be 32 characters or fewer.")
    .refine(
      (val) => val === "" || /^[\d\s()+-]{7,32}$/.test(val),
      "Please enter a valid phone number or leave this field blank."
    ),
  message: z
    .string()
    .trim()
    .min(10, "Please share a brief note about your bookkeeping needs (at least 10 characters).")
    .max(3000, "Message must be 3,000 characters or fewer."),
  interest: z.string().trim().max(120).optional(),
  consent: z.boolean().refine((val) => val === true, {
    message: "Please confirm you agree to be contacted and accept the Privacy Policy and Terms.",
  }),
});

export type ContactQuoteInput = z.infer<typeof contactQuoteSchema>;
