"use client";

import { useEffect, useRef, useState } from "react";
import { Check, X } from "lucide-react";
import { differenceData } from "@/data/home";
import { cn } from "@/lib/utils";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";

export function AnimatedComparison() {
  const [prefersReduced, setPrefersReduced] = useState(false);
  const [visibleItems, setVisibleItems] = useState<Set<string>>(new Set());
  const itemRefs = useRef<Map<string, HTMLLIElement>>(new Map());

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
    if (prefersReduced) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleItems((prev) => new Set(prev).add(entry.target.id));
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 }
    );

    itemRefs.current.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [prefersReduced]);

  return (
    <StaggerGroup className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
      {differenceData.columns.map((col, colIndex) => {
        const isLight = col.variant === "light";
        return (
          <StaggerItem key={col.title} index={colIndex}>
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
                  const itemId = `${col.title}-${rowIndex}`;
                  const isVisible = prefersReduced || visibleItems.has(itemId);

                  return (
                    <li
                      key={item}
                      id={itemId}
                      ref={(el) => {
                        if (el) itemRefs.current.set(itemId, el);
                      }}
                      className={cn(
                        "flex items-start gap-3 text-sm sm:text-[15px] transition-all duration-450 ease-[cubic-bezier(0.22,1,0.36,1)]",
                        isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"
                      )}
                      style={{ transitionDelay: `${colIndex * 120 + rowIndex * 80}ms` }}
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
                })}
              </ul>
            </div>
          </StaggerItem>
        );
      })}
    </StaggerGroup>
  );
}