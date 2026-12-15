"use client";

import { useState, useRef, useEffect } from "react";
import { Plus } from "lucide-react";
import type { FaqItem } from "@/data/home";
import { cn } from "@/lib/utils";

interface FaqAccordionProps {
  items: FaqItem[];
  defaultOpenFirst?: boolean;
}

export function FaqAccordion({
  items,
  defaultOpenFirst = false,
}: FaqAccordionProps) {
  const [prefersReduced, setPrefersReduced] = useState(false);
  const [openId, setOpenId] = useState<string | null>(
    defaultOpenFirst ? (items[0]?.id ?? null) : null
  );
  const contentRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReduced(mediaQuery.matches);

    const handler = (event: MediaQueryListEvent) => {
      setPrefersReduced(event.matches);
    };

    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  useEffect(() => {
    if (prefersReduced) return;

    contentRefs.current.forEach((el, id) => {
      if (openId === id) {
        el.style.height = `${el.scrollHeight}px`;
        el.style.opacity = "1";
      } else {
        el.style.height = "0px";
        el.style.opacity = "0";
      }
    });
  }, [openId, prefersReduced]);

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
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    isOpen ? "bg-teal-100 text-teal-800 rotate-45" : "text-teal-700 rotate-0"
                  )}
                >
                  <Plus className="h-4 w-4" />
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              ref={(el) => {
                if (el) contentRefs.current.set(item.id, el);
              }}
              className={cn(
                "overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                prefersReduced ? "" : isOpen ? "opacity-100" : "opacity-0"
              )}
              style={{
                height: prefersReduced ? (isOpen ? "auto" : "0") : undefined,
              }}
            >
              <div className="px-5 pb-5 pt-0 text-sm leading-relaxed text-ink-muted">
                {item.answer}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}