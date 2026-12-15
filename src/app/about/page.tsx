import type { Metadata } from "next";
import Link from "next/link";
import { BarChart3, SearchCheck, UserCheck } from "lucide-react";
import { aboutPageData } from "@/data/about";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { FadeUp } from "@/components/motion/FadeUp";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { InteractiveCard } from "@/components/motion/InteractiveCard";
import { PortraitPlaceholder } from "@/components/sections/PortraitPlaceholder";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "About Kim Dudik",
  description:
    "Founded in 2016 in Scranton, PA and now based in Tampa Bay, Dudik Bookkeeping Solutions provides personal, in-house bookkeeping for small businesses nationwide.",
  alternates: {
    canonical: "/about",
  },
};

const pillarIcons = {
  "user-check": UserCheck,
  "search-check": SearchCheck,
  "bar-chart": BarChart3,
} as const;

export default function AboutPage() {
  return (
    <>
      <section className="py-12 sm:py-16 lg:py-20">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <FadeUp immediate className="lg:col-span-5">
              <PortraitPlaceholder
                priority
                className="mx-auto aspect-[4/4.5] max-w-md lg:max-w-none"
              />
            </FadeUp>

            <FadeUp immediate delay={0.1} className="lg:col-span-7">
              <SectionHeader
                eyebrow={aboutPageData.eyebrow}
                title={aboutPageData.title}
                align="left"
                headingAs="h1"
              />
              <p className="mt-2 text-base font-bold text-teal-700 sm:text-lg">
                {aboutPageData.subtitle}
              </p>

              <div className="mt-5 flex flex-col gap-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                {aboutPageData.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-7">
                <Link
                  href={aboutPageData.cta.href}
                  className={cn(
                    buttonVariants({ variant: "navy", size: "card" }),
                    "w-full sm:w-auto sm:min-w-[190px]"
                  )}
                >
                  {aboutPageData.cta.label}
                </Link>
              </div>
            </FadeUp>
          </div>

          <FadeUp delay={0.14} className="mt-12">
            <ul className="grid grid-cols-1 gap-3 rounded-2xl border border-border-subtle bg-surface-tint px-6 py-5 text-sm font-semibold text-navy-900 sm:grid-cols-2 lg:grid-cols-4">
              {aboutPageData.trustBar.map((item) => (
                <li
                  key={item}
                  className="flex items-center justify-start lg:justify-center text-left lg:text-center"
                >
                  {item}
                </li>
              ))}
            </ul>
          </FadeUp>
        </Container>
      </section>

      <section className="border-t border-border-subtle/70 bg-white py-14 sm:py-18">
        <Container>
          <FadeUp>
            <SectionHeader
              eyebrow={aboutPageData.howKimWorks.eyebrow}
              title={aboutPageData.howKimWorks.title}
              align="left"
            />
          </FadeUp>

          <StaggerGroup className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {aboutPageData.howKimWorks.pillars.map((pillar) => {
              const Icon = pillarIcons[pillar.icon];
              return (
                <StaggerItem key={pillar.id}>
                  <InteractiveCard>
                    <article className="group h-full rounded-2xl border border-border-subtle bg-canvas/70 p-6 sm:p-7 transition-shadow duration-250 hover:border-teal-700/25 hover:bg-white hover:shadow-[0_12px_28px_rgba(10,38,68,0.06)]">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-muted text-navy-900 transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-5 text-lg font-bold tracking-tight text-navy-900">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                        {pillar.description}
                      </p>
                    </article>
                  </InteractiveCard>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </Container>
      </section>

      <CtaBanner variant="inner" />
    </>
  );
}
