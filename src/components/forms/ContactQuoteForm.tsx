"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Loader2, Mail } from "lucide-react";
import { MOTION_EASE } from "@/lib/motion";
import {
  contactQuoteSchema,
  type ContactQuoteInput,
} from "@/lib/validation/contact";
import {
  submitQuoteRequest,
  type SubmitQuoteResponse,
} from "@/services/contact-client";
import { siteConfig } from "@/config/site";
import { Button, buttonVariants } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const INTEREST_LABELS: Record<string, string> = {
  essential: "Essential Package ($150/month starting)",
  growth: "Growth Package ($300/month starting)",
  premium: "Premium Package ($500/month starting)",
  "monthly-bookkeeping": "Monthly Bookkeeping",
  "catch-up-clean-up": "Catch-Up and Clean-Up",
  "payroll-support": "Payroll Support",
  "1099-preparation": "1099 Preparation",
  "quickbooks-setup-training": "QuickBooks Online Setup and Training",
};

export function ContactQuoteForm({
  initialInterest,
}: {
  initialInterest?: string;
}) {
  const interestLabel = initialInterest
    ? INTEREST_LABELS[initialInterest] || initialInterest
    : "";

  const [submitState, setSubmitState] = useState<SubmitQuoteResponse | null>(
    null
  );

  const {
    register,
    control,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ContactQuoteInput>({
    resolver: zodResolver(contactQuoteSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      interest: interestLabel,
      message: interestLabel
        ? `I'm interested in ${interestLabel}. Here is a quick overview of my business and current books:`
        : "",
      consent: false,
    },
  });

  const currentValues = watch();

  const onSubmit = async (data: ContactQuoteInput) => {
    setSubmitState(null);
    const result = await submitQuoteRequest(data);
    setSubmitState(result);

    if (result.status === "sent") {
      reset({
        name: "",
        email: "",
        phone: "",
        interest: "",
        message: "",
        consent: false,
      });
    }
  };

  const buildMailtoHref = (fallbackEmail: string) => {
    const subject = encodeURIComponent(
      `Free Quote Request${currentValues.name ? ` — ${currentValues.name}` : ""}`
    );
    const body = encodeURIComponent(
      [
        `Name: ${currentValues.name}`,
        `Email: ${currentValues.email}`,
        `Phone: ${currentValues.phone || "Not provided"}`,
        currentValues.interest ? `Interest: ${currentValues.interest}` : null,
        "",
        currentValues.message,
      ]
        .filter(Boolean)
        .join("\n")
    );
    return `mailto:${fallbackEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-5"
      aria-label="Request a free bookkeeping quote"
    >
      {interestLabel ? (
        <div className="rounded-xl border border-teal-700/20 bg-teal-100/60 px-4 py-2.5 text-xs sm:text-sm font-medium text-teal-800">
          Selected interest: <span className="font-bold">{interestLabel}</span>
        </div>
      ) : null}

      <input type="hidden" {...register("interest")} />

      <div>
        <label
          htmlFor="contact-name"
          className="mb-1.5 block text-sm font-semibold text-navy-900"
        >
          Name
        </label>
        <Input
          id="contact-name"
          type="text"
          autoComplete="name"
          placeholder="Your full name"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          {...register("name")}
        />
        {errors.name ? (
          <p
            id="contact-name-error"
            role="alert"
            className="mt-1.5 text-xs font-medium text-berry-700"
          >
            {errors.name.message}
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor="contact-email"
          className="mb-1.5 block text-sm font-semibold text-navy-900"
        >
          Email
        </label>
        <Input
          id="contact-email"
          type="email"
          autoComplete="email"
          placeholder="you@business.com"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
          {...register("email")}
        />
        {errors.email ? (
          <p
            id="contact-email-error"
            role="alert"
            className="mt-1.5 text-xs font-medium text-berry-700"
          >
            {errors.email.message}
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor="contact-phone"
          className="mb-1.5 block text-sm font-semibold text-navy-900"
        >
          Phone
        </label>
        <Input
          id="contact-phone"
          type="tel"
          autoComplete="tel"
          placeholder="Best number to reach you"
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? "contact-phone-error" : undefined}
          {...register("phone")}
        />
        {errors.phone ? (
          <p
            id="contact-phone-error"
            role="alert"
            className="mt-1.5 text-xs font-medium text-berry-700"
          >
            {errors.phone.message}
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-sm font-semibold text-navy-900"
        >
          Message
        </label>
        <Textarea
          id="contact-message"
          placeholder="Tell us about your bookkeeping needs"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? "contact-message-error" : undefined
          }
          {...register("message")}
        />
        {errors.message ? (
          <p
            id="contact-message-error"
            role="alert"
            className="mt-1.5 text-xs font-medium text-berry-700"
          >
            {errors.message.message}
          </p>
        ) : null}
      </div>

      <div>
        <div className="flex items-start gap-3">
          <Controller
            name="consent"
            control={control}
            render={({ field }) => (
              <Checkbox
                id="contact-consent"
                checked={field.value}
                onCheckedChange={(checked) => field.onChange(checked === true)}
                aria-invalid={Boolean(errors.consent)}
                aria-describedby={
                  errors.consent ? "contact-consent-error" : undefined
                }
                className="mt-0.5"
              />
            )}
          />
          <label
            htmlFor="contact-consent"
            className="text-xs leading-relaxed text-ink-muted cursor-pointer"
          >
            I agree to be contacted regarding my inquiry and agree to the{" "}
            <Link
              href="/privacy-policy"
              className="font-semibold text-teal-700 underline underline-offset-2 hover:text-navy-900"
            >
              Privacy Policy
            </Link>{" "}
            and{" "}
            <Link
              href="/terms"
              className="font-semibold text-teal-700 underline underline-offset-2 hover:text-navy-900"
            >
              Terms
            </Link>
            .
          </label>
        </div>
        {errors.consent ? (
          <p
            id="contact-consent-error"
            role="alert"
            className="mt-1.5 text-xs font-medium text-berry-700"
          >
            {errors.consent.message}
          </p>
        ) : null}
      </div>

      <AnimatePresence mode="wait">
        {submitState?.status === "sent" ? (
          <motion.div
            key="status-sent"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3, ease: MOTION_EASE }}
            role="status"
            aria-live="polite"
            className="flex items-start gap-3 rounded-xl border border-teal-700/25 bg-teal-100/70 p-4 text-sm text-navy-900"
          >
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-teal-700"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold">Quote request sent</p>
              <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                {submitState.message}
              </p>
            </div>
          </motion.div>
        ) : null}

        {submitState?.status === "unconfigured" ? (
          <motion.div
            key="status-unconfigured"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3, ease: MOTION_EASE }}
            role="status"
            aria-live="polite"
            className="flex flex-col gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-navy-900"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle
                className="mt-0.5 h-5 w-5 shrink-0 text-amber-700"
                aria-hidden="true"
              />
              <div>
                <p className="font-semibold">
                  Email delivery is not configured yet
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                  {submitState.message}
                </p>
              </div>
            </div>
            <div>
              <a
                href={buildMailtoHref(
                  submitState.fallbackEmail || siteConfig.email
                )}
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                  "inline-flex"
                )}
              >
                <Mail className="h-4 w-4 text-teal-700" aria-hidden="true" />
                <span>Open Email to {siteConfig.email}</span>
              </a>
            </div>
          </motion.div>
        ) : null}

        {submitState?.status === "error" ? (
          <motion.div
            key="status-error"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3, ease: MOTION_EASE }}
            role="alert"
            className="flex items-start gap-2.5 rounded-xl border border-berry-600/30 bg-berry-50 p-4 text-sm text-berry-700"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <p>{submitState.message}</p>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="pt-1">
        <Button
          type="submit"
          variant="navy"
          size="card"
          disabled={isSubmitting}
          className="w-full sm:w-auto sm:min-w-[180px]"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending...</span>
            </>
          ) : (
            <span>Send Message</span>
          )}
        </Button>
      </div>
    </form>
  );
}
