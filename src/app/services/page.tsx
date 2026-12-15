import type { Metadata } from "next";
import Link from "next/link";
import {
  servicesList,
  servicesPageMeta,
  whatWeDoNotDo,
} from "@/data/services";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { FadeUp } from "@/components/motion/FadeUp";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { InteractiveCard } from "@/components/motion/InteractiveCard";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Monthly bookkeeping, catch-up and clean-up, payroll support, 1099-NEC preparation, and QuickBooks Online setup and training in Tampa Bay and remotely nationwide.",
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  return (
    <>
      <section className="pt-12 pb-6 sm:pt-16 sm:pb-8">
        <Container>
          <FadeUp immediate>
            <SectionHeader
              eyebrow={servicesPageMeta.eyebrow}
              title={servicesPageMeta.title}
              subtitle={servicesPageMeta.subtitle}
              align="left"
              headingAs="h1"
            />
          </FadeUp>
        </Container>
      </section>

      <section className="py-6 sm:py-8">
        <Container>
          <StaggerGroup className="flex flex-col gap-5">
            {servicesList.map((service, index) => (
              <StaggerItem key={service.id}>
                <InteractiveCard lift={-3}>
                  <article
                    id={service.slug}
                    className={cn(
                      "scroll-mt-24 rounded-2xl border border-border-subtle p-6 sm:p-8 transition-shadow duration-250 hover:border-teal-700/30 hover:shadow-[0_14px_32px_rgba(10,38,68,0.07)]",
                      index % 2 === 1 ? "bg-surface-tint/70" : "bg-white"
                    )}
                  >
                    <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                      <div className="max-w-2xl">
                        <h2 className="text-xl font-bold tracking-tight text-navy-900 sm:text-2xl">
                          {service.title}
                        </h2>
                        <p className="mt-1 text-sm font-semibold text-teal-700">
                          {service.audience}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                          {service.fullDescription}
                        </p>
                      </div>

                      <div className="flex flex-col items-start gap-3 md:items-end md:text-right shrink-0">
                        <p className="text-base font-bold text-teal-700 md:text-navy-900 tabular-nums">
                          {service.fullPrice}
                        </p>
                        <Link
                          href={`/contact?service=${encodeURIComponent(service.slug)}`}
                          className={cn(
                            buttonVariants({ variant: "navy", size: "card" }),
                            "w-full md:w-auto md:min-w-[180px]"
                          )}
                        >
                          Get a Free Quote
                        </Link>
                      </div>
                    </div>
                  </article>
                </InteractiveCard>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <FadeUp className="mt-10">
            <aside className="rounded-2xl border border-border-subtle bg-surface-muted/70 p-6 sm:p-8">
              <h2 className="text-xl font-bold tracking-tight text-navy-900 sm:text-2xl">
                {whatWeDoNotDo.title}
              </h2>
              <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-ink-muted sm:text-base">
                {whatWeDoNotDo.description}
              </p>
            </aside>
          </FadeUp>
        </Container>
      </section>

      <CtaBanner variant="inner" />
    </>
  );
}
