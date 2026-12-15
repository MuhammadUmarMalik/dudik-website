"use client";

import type { ReactNode } from "react";
import { m, useReducedMotion } from "framer-motion";
import { MOTION_EASE, VIEWPORT_ONCE } from "@/lib/motion";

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

  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: 0.6,
        delay,
        ease: MOTION_EASE,
      }}
    >
      {children}
    </m.div>
  );
}
