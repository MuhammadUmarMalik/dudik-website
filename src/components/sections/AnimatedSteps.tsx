"use client";

import { useEffect, useRef, useState } from "react";
import { howItWorksData } from "@/data/home";
import { cn } from "@/lib/utils";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { InteractiveCard } from "@/components/motion/InteractiveCard";

export function AnimatedSteps() {
  const [prefersReduced, setPrefersReduced] = useState(false);
  const lineRef = useRef<HTMLDivElement>(null);
  const [lineVisible, setLineVisible] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReduced(mediaQuery.matches);

    const handler = (event: MediaQueryListEvent) => {
      setPrefersReduced(event.matches);
    };

    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (prefersReduced || !lineRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setLineVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -20% 0px", threshold: 0.1 }
    );

    observer.observe(lineRef.current);
    return () => observer.disconnect();
  }, [prefersReduced]);

  return (
    <div className="relative mt-10">
      {!prefersReduced && (
        <div
          ref={lineRef}
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute top-11 left-[16%] right-[16%] hidden h-[2px] origin-left bg-gradient-to-r from-teal-700/20 via-teal-700/45 to-berry-600/35 md:block transition-transform duration-800 ease-[cubic-bezier(0.22,1,0.36,1)]",
            lineVisible ? "scale-x-100" : "scale-x-0"
          )}
          style={{ transformOrigin: "left" }}
        />
      )}

      <StaggerGroup className="relative grid grid-cols-1 gap-6 md:grid-cols-3">
        {howItWorksData.steps.map((step, index) => (
          <StaggerItem key={step.number} index={index}>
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