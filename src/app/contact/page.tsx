import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { FadeUp } from "@/components/motion/FadeUp";
import { ContactQuoteForm } from "@/components/forms/ContactQuoteForm";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Contact & Free Quote",
  description:
    "Tell Kim Dudik about your business and bookkeeping needs. Receive clear flat-rate pricing and next steps with no obligation.",
  alternates: {
    canonical: "/contact",
  },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ package?: string; service?: string }>;
}) {
  const params = await searchParams;
  const initialInterest = params.package || params.service || "";

  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <Container>
        <FadeUp immediate>
          <SectionHeader
            eyebrow="CONTACT"
            title="Get a free quote"
            subtitle="Tell Kim a little about your business. She will reply with next steps and a clear price."
            align="left"
            headingAs="h1"
          />
        </FadeUp>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <FadeUp immediate delay={0.08} className="lg:col-span-7">
            <div className="rounded-2xl border border-border-subtle bg-white p-6 sm:p-8 shadow-[0_2px_12px_rgba(10,38,68,0.04)]">
              <ContactQuoteForm initialInterest={initialInterest} />
              <p className="mt-4 text-sm text-center text-ink-muted">
                We usually reply within one business day.
              </p>
            </div>
          </FadeUp>

          <FadeUp immediate delay={0.14} className="lg:col-span-5">
            <aside
              id="contact-details"
              className="rounded-2xl bg-berry-600 p-6 text-white shadow-[0_14px_34px_rgba(158,19,87,0.22)] sm:p-8"
            >
              <h2 className="text-xl font-bold tracking-tight">
                Contact details
              </h2>

              <dl className="mt-5 flex flex-col gap-4 text-sm">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-white/75">
                    Email
                  </dt>
                  <dd className="mt-0.5">
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="break-all font-medium text-white underline-offset-2 hover:underline"
                    >
                      {siteConfig.email}
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-white/75">
                    Phone
                  </dt>
                  <dd className="mt-0.5">
                    <a
                      href={siteConfig.phoneHref}
                      className="font-medium text-white underline-offset-2 hover:underline"
                    >
                      {siteConfig.phoneDisplay}
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-white/75">
                    Area
                  </dt>
                  <dd className="mt-0.5 font-medium text-white">
                    {siteConfig.serviceArea}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-white/75">
                    Hours
                  </dt>
                  <dd className="mt-0.5 font-medium text-white">
                    Monday–Friday, 9&nbsp;am–5&nbsp;pm ET
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-white/75">
                    LinkedIn
                  </dt>
                  <dd className="mt-0.5">
                    <a
                      href={siteConfig.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-white underline-offset-2 hover:underline"
                    >
                      Kim Dudik profile
                    </a>
                  </dd>
                </div>
              </dl>

              <div className="mt-8 border-t border-white/20 pt-6">
                <h3 className="text-lg font-bold tracking-tight">
                  What happens next
                </h3>
                <ol className="mt-3 flex flex-col gap-2 text-sm text-white/95">
                  <li>1. Send the form.</li>
                  <li>2. Kim reviews your details.</li>
                  <li>3. You get a flat monthly quote with no obligation.</li>
                </ol>
              </div>

              <div className="mt-7">
                {siteConfig.bookingUrl ? (
                  <a
                    href={siteConfig.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ variant: "navy", size: "card" }),
                      "w-full"
                    )}
                  >
                    Schedule a Consultation
                  </a>
                ) : (
                  <a
                    href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(
                      "Consultation Scheduling Request"
                    )}`}
                    className={cn(
                      buttonVariants({ variant: "navy", size: "card" }),
                      "w-full"
                    )}
                  >
                    Request a Consultation by Email
                  </a>
                )}
              </div>
            </aside>
          </FadeUp>
        </div>
      </Container>
    </section>
  );
}
