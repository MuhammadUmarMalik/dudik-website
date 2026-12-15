"use client";

import type { ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/MotionProvider";

interface FadeUpProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export function FadeUp({
  children,
  className,
  delay = 0,
  immediate = false,
}: FadeUpProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced || immediate) {
    return <div className={className}>{children}</div>;
  }

  const delayMs = Math.round(delay * 1000);
  const staggerClass = delay > 0 ? ` stagger-${Math.min(Math.round(delay / 0.12) + 1, 8)}` : "";

  return (
    <div
      className={`${className} animate-fade-up${staggerClass}`}
      style={{ animationDelay: `${delayMs}ms` }}
    >
      {children}
    </div>
  );
}