"use client";

import { m, useReducedMotion } from "framer-motion";
import { Check, X } from "lucide-react";
import { differenceData } from "@/data/home";
import { MOTION_EASE, VIEWPORT_ONCE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";

export function AnimatedComparison() {
  const prefersReduced = useReducedMotion();

  return (
    <StaggerGroup className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
      {differenceData.columns.map((col, colIndex) => {
        const isLight = col.variant === "light";
        return (
          <StaggerItem key={col.title}>
            <div
              className={cn(
                "h-full rounded-2xl p-6 sm:p-8 transition-transform duration-300",
                isLight
                  ? "bg-white text-navy-900 shadow-[0_16px_38px_rgba(0,0,0,0.22)]"
                  : "border border-white/15 bg-navy-800/75 text-white"
              )}
            >
              <h3 className="text-lg font-bold tracking-tight">{col.title}</h3>
              <ul className="mt-5 flex flex-col gap-3.5">
                {col.items.map((item, rowIndex) => {
                  const row = (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm sm:text-[15px]"
                    >
                      {isLight ? (
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-teal-700 stroke-[2.5]"
                          aria-hidden="true"
                        />
                      ) : (
                        <X
                          className="mt-0.5 h-4 w-4 shrink-0 text-white/55 stroke-[2.25]"
                          aria-hidden="true"
                        />
                      )}
                      <span className={isLight ? "text-ink" : "text-white/85"}>
                        {item}
                      </span>
                    </li>
                  );

                  if (prefersReduced) return row;

                  return (
                    <m.li
                      key={item}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={VIEWPORT_ONCE}
                      transition={{
                        duration: 0.45,
                        delay: colIndex * 0.12 + rowIndex * 0.08,
                        ease: MOTION_EASE,
                      }}
                      className="flex items-start gap-3 text-sm sm:text-[15px]"
                    >
                      {isLight ? (
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-teal-700 stroke-[2.5]"
                          aria-hidden="true"
                        />
                      ) : (
                        <X
                          className="mt-0.5 h-4 w-4 shrink-0 text-white/55 stroke-[2.25]"
                          aria-hidden="true"
                        />
                      )}
                      <span className={isLight ? "text-ink" : "text-white/85"}>
                        {item}
                      </span>
                    </m.li>
                  );
                })}
              </ul>
            </div>
          </StaggerItem>
        );
      })}
    </StaggerGroup>
  );
}
