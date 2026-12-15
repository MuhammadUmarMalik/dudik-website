"use client";

import { useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import type { FaqItem } from "@/data/home";
import { accordionTransition } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface FaqAccordionProps {
  items: FaqItem[];
  defaultOpenFirst?: boolean;
}

export function FaqAccordion({
  items,
  defaultOpenFirst = false,
}: FaqAccordionProps) {
  const prefersReduced = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(
    defaultOpenFirst ? (items[0]?.id ?? null) : null
  );

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-3">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        const triggerId = `faq-trigger-${item.id}`;

        return (
          <div
            key={item.id}
            className={cn(
              "rounded-xl border bg-white transition-colors duration-200",
              isOpen
                ? "border-teal-700/35 shadow-[0_6px_20px_rgba(10,38,68,0.05)]"
                : "border-border-subtle hover:border-navy-800/25"
            )}
          >
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                className="flex w-full items-center justify-between gap-4 rounded-xl px-5 py-4 text-left text-sm sm:text-base font-bold text-navy-900 transition-colors hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-inset cursor-pointer"
              >
                <span>{item.question}</span>
                <m.span
                  aria-hidden="true"
                  animate={
                    prefersReduced ? undefined : { rotate: isOpen ? 45 : 0 }
                  }
                  transition={accordionTransition}
                  className={cn(
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors",
                    isOpen ? "bg-teal-100 text-teal-800" : "text-teal-700"
                  )}
                >
                  <Plus className="h-4 w-4" />
                </m.span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen ? (
                <m.div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  initial={
                    prefersReduced
                      ? { opacity: 1 }
                      : { height: 0, opacity: 0 }
                  }
                  animate={
                    prefersReduced
                      ? { opacity: 1 }
                      : { height: "auto", opacity: 1 }
                  }
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : { height: 0, opacity: 0 }
                  }
                  transition={accordionTransition}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-5 pt-0 text-sm leading-relaxed text-ink-muted">
                    {item.answer}
                  </div>
                </m.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
