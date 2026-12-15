import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Check,
  Clock,
  FileSpreadsheet,
  FileText,
  History,
  MapPin,
  Users,
} from "lucide-react";
import {
  differenceData,
  homeFaqData,
  homeHeroData,
  homeOwnerSectionData,
  howItWorksData,
  painPointsData,
} from "@/data/home";
import { servicesList, servicesPageMeta } from "@/data/services";
import { pricingCopy } from "@/data/pricing";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { FadeUp } from "@/components/motion/FadeUp";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { InteractiveCard } from "@/components/motion/InteractiveCard";
import { PortraitPlaceholder } from "@/components/sections/PortraitPlaceholder";
import { MonthlySnapshotCard } from "@/components/sections/MonthlySnapshotCard";
import { AnimatedComparison } from "@/components/sections/AnimatedComparison";
import { AnimatedSteps } from "@/components/sections/AnimatedSteps";
import { PricingGrid } from "@/components/sections/PricingGrid";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Dudik Bookkeeping Solutions | Clean, Clear & Tax-Ready Books",
  description:
    "Kim Dudik handles your bookkeeping personally in Tampa Bay and remotely nationwide. Flat monthly packages, catch-up and clean-up, payroll support, and 1099 preparation.",
  alternates: {
    canonical: "/",
  },
};

const painIcons = {
  clock: Clock,
  alert: AlertTriangle,
  file: FileText,
} as const;

const serviceIcons = {
  book: BookOpen,
  history: History,
  users: Users,
  "file-spreadsheet": FileSpreadsheet,
  settings: BookOpen,
} as const;

export default function HomePage() {
  const homeServices = servicesList.filter((service) => service.showOnHome);

  return (
    <>
      {/* 1. Hero Section */}
      <section className="py-10 sm:py-16 lg:py-20">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <FadeUp immediate delay={0}>
                <Badge variant="neutral">
                  <MapPin
                    className="h-3.5 w-3.5 text-teal-700"
                    aria-hidden="true"
                  />
                  <span>{homeHeroData.badge}</span>
                </Badge>
              </FadeUp>

              <FadeUp immediate delay={0.08}>
                <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl lg:text-[2.875rem] lg:leading-[1.12] text-balance">
                  {homeHeroData.headline}
                </h1>
              </FadeUp>

              <FadeUp immediate delay={0.16}>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
                  {homeHeroData.subheadline}
                </p>
              </FadeUp>

              <FadeUp immediate delay={0.24}>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Link
                    href={homeHeroData.primaryCta.href}
                    className={cn(
                      buttonVariants({ variant: "primary", size: "lg" }),
                      "w-full sm:w-auto"
                    )}
                  >
                    {homeHeroData.primaryCta.label}
                  </Link>
                  <Link
                    href={homeHeroData.secondaryCta.href}
                    className={cn(
                      buttonVariants({ variant: "outline", size: "lg" }),
                      "w-full sm:w-auto"
                    )}
                  >
                    {homeHeroData.secondaryCta.label}
                  </Link>
                </div>
              </FadeUp>

              <FadeUp immediate delay={0.32}>
                <ul className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs sm:text-sm font-medium text-ink-muted">
                  {homeHeroData.trustSignals.map((signal) => (
                    <li key={signal} className="inline-flex items-center gap-2">
                      <Check
                        className="h-4 w-4 text-teal-700 stroke-[2.5]"
                        aria-hidden="true"
                      />
                      <span>{signal}</span>
                    </li>
                  ))}
                </ul>
              </FadeUp>
            </div>

            <FadeUp immediate delay={0.14} className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <PortraitPlaceholder
                  priority
                  className="aspect-[4/4.3] w-full"
                />
                <div className="mt-4 lg:mt-0 lg:absolute lg:-bottom-6 lg:-left-6">
                  <MonthlySnapshotCard className="mx-auto lg:mx-0" />
                </div>
              </div>
            </FadeUp>
          </div>
        </Container>
      </section>

      {/* 2. Pain Points Section */}
      <section className="border-t border-border-subtle/70 bg-white py-16 sm:py-20">
        <Container>
          <FadeUp>
            <SectionHeader
              eyebrow={painPointsData.eyebrow}
              title={painPointsData.title}
              subtitle={painPointsData.subtitle}
            />
          </FadeUp>

          <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {painPointsData.items.map((item) => {
              const Icon = painIcons[item.icon];
              return (
                <StaggerItem key={item.id}>
                  <InteractiveCard>
                    <article className="group flex h-full flex-col rounded-2xl border border-border-subtle bg-canvas/70 p-6 sm:p-7 transition-shadow duration-250 hover:border-berry-600/25 hover:bg-white hover:shadow-[0_14px_32px_rgba(10,38,68,0.07)]">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-berry-50 text-berry-600 transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-5 text-lg font-bold tracking-tight text-navy-900">
                        {item.quote}
                      </h3>
                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-muted">
                        {item.description}
                      </p>
                      <p className="mt-4 text-sm font-semibold text-teal-700">
                        {item.resolution}
                      </p>
                    </article>
                  </InteractiveCard>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </Container>
      </section>

      {/* 3. Services Preview Section */}
      <section className="py-16 sm:py-20">
        <Container>
          <FadeUp>
            <SectionHeader
              eyebrow={servicesPageMeta.homeEyebrow}
              title={servicesPageMeta.homeTitle}
              subtitle={servicesPageMeta.homeSubtitle}
            />
          </FadeUp>

          <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {homeServices.map((service) => {
              const Icon = serviceIcons[service.icon];
              return (
                <StaggerItem key={service.id}>
                  <InteractiveCard>
                    <article className="group flex h-full flex-col rounded-2xl border border-border-subtle bg-white p-6 transition-shadow duration-250 hover:border-teal-700/30 hover:shadow-[0_14px_32px_rgba(10,38,68,0.08)]">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-100 text-teal-700 transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-5 text-lg font-bold tracking-tight text-navy-900">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-muted">
                        {service.homeDescription}
                      </p>
                      <p className="mt-5 text-sm font-bold text-navy-900 tabular-nums">
                        {service.homePrice}
                      </p>
                      <Link
                        href={`/services#${service.slug}`}
                        className="mt-3 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-berry-600 transition-colors hover:text-berry-700"
                      >
                        <span>Learn more</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </article>
                  </InteractiveCard>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </Container>
      </section>

      {/* 4. Comparison Section ("THE DIFFERENCE") */}
      <section className="bg-navy-900 py-16 text-white sm:py-20">
        <Container>
          <FadeUp>
            <SectionHeader
              eyebrow={differenceData.eyebrow}
              title={differenceData.title}
              theme="dark"
            />
          </FadeUp>

          <AnimatedComparison />
        </Container>
      </section>

      {/* 5. Pricing Section */}
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <FadeUp>
            <SectionHeader
              eyebrow={pricingCopy.homeEyebrow}
              title={pricingCopy.homeTitle}
              subtitle={pricingCopy.homeSubtitle}
            />
          </FadeUp>

          <div className="mt-10">
            <PricingGrid compactMobile />
          </div>
        </Container>
       </section>

       {/* Pricing Facts */}
       <section className="bg-surface-muted/50 py-10 sm:py-14">
         <Container>
           <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 text-sm text-ink-muted">
             <div className="flex items-start gap-2">
               <span className="shrink-0 text-teal-700">•</span>
               <span>Most clients pay $150–$700 per month</span>
             </div>
             <div className="flex items-start gap-2">
               <span className="shrink-0 text-teal-700">•</span>
               <span>Catch-up projects typically $200–$800 total</span>
             </div>
             <div className="flex items-start gap-2">
               <span className="shrink-0 text-teal-700">•</span>
               <span>50% deposit may be required for catch-up</span>
             </div>
             <div className="flex items-start gap-2">
               <span className="shrink-0 text-teal-700">•</span>
               <span>Monthly in advance by ACH or card</span>
             </div>
             <div className="flex items-start gap-2 lg:col-span-4">
               <span className="shrink-0 text-teal-700">•</span>
               <span>No long-term contracts — cancel with 30 days written notice</span>
             </div>
           </dl>
         </Container>
       </section>

       {/* 6. How It Works Section */}
      <section className="border-t border-border-subtle/70 py-16 sm:py-20">
        <Container>
          <FadeUp>
            <SectionHeader
              eyebrow={howItWorksData.eyebrow}
              title={howItWorksData.title}
            />
          </FadeUp>

          <AnimatedSteps />
        </Container>
      </section>

      {/* 7. Meet the Owner Section */}
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <FadeUp className="lg:col-span-5">
              <PortraitPlaceholder className="mx-auto aspect-[4/4.3] max-w-md lg:max-w-none" />
            </FadeUp>

            <FadeUp delay={0.1} className="lg:col-span-7">
              <SectionHeader
                eyebrow={homeOwnerSectionData.eyebrow}
                title={homeOwnerSectionData.title}
                align="left"
              />
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                {homeOwnerSectionData.description}
              </p>

              <ul className="mt-6 flex flex-col gap-3">
                {homeOwnerSectionData.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-sm font-medium text-ink"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-teal-700 stroke-[2.5]"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <Link
                  href={homeOwnerSectionData.cta.href}
                  className={cn(
                    buttonVariants({ variant: "primary", size: "md" })
                  )}
                >
                  {homeOwnerSectionData.cta.label}
                </Link>
              </div>
            </FadeUp>
          </div>
        </Container>
      </section>

      {/* 8. FAQ Section */}
      <section className="border-t border-border-subtle/70 py-16 sm:py-20">
        <Container>
          <FadeUp>
            <SectionHeader
              eyebrow={homeFaqData.eyebrow}
              title={homeFaqData.title}
            />
          </FadeUp>

          <FadeUp delay={0.08} className="mt-10">
            <FaqAccordion items={homeFaqData.items} defaultOpenFirst />
          </FadeUp>
        </Container>
      </section>

      {/* 9. Bottom CTA Banner */}
      <CtaBanner variant="home" />
    </>
  );
}
