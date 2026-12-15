"use client";

import { m, useReducedMotion } from "framer-motion";
import { howItWorksData } from "@/data/home";
import { MOTION_EASE, VIEWPORT_ONCE } from "@/lib/motion";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { InteractiveCard } from "@/components/motion/InteractiveCard";

export function AnimatedSteps() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative mt-10">
      {!prefersReduced ? (
        <m.div
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.8, delay: 0.15, ease: MOTION_EASE }}
          className="pointer-events-none absolute top-11 left-[16%] right-[16%] hidden h-[2px] origin-left bg-gradient-to-r from-teal-700/20 via-teal-700/45 to-berry-600/35 md:block"
        />
      ) : null}

      <StaggerGroup className="relative grid grid-cols-1 gap-6 md:grid-cols-3">
        {howItWorksData.steps.map((step) => (
          <StaggerItem key={step.number}>
            <InteractiveCard>
              <article className="h-full rounded-2xl border border-border-subtle bg-surface-tint p-6 sm:p-7 transition-shadow duration-250 hover:border-teal-700/25 hover:bg-white hover:shadow-[0_12px_28px_rgba(10,38,68,0.06)]">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-sm font-extrabold text-teal-700 shadow-xs ring-1 ring-border-subtle tabular-nums">
                    {step.number}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold tracking-tight text-navy-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {step.description}
                </p>
              </article>
            </InteractiveCard>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </div>
  );
}
