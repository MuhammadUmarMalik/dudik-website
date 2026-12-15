"use client";

import type { ReactNode } from "react";
import { m, useReducedMotion } from "framer-motion";
import { hoverTransition } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface InteractiveCardProps {
  children: ReactNode;
  className?: string;
  lift?: number;
}

export function InteractiveCard({
  children,
  className,
  lift = -4,
}: InteractiveCardProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <m.div
      whileHover={{ y: lift }}
      whileTap={{ scale: 0.995 }}
      transition={hoverTransition}
      className={cn("h-full", className)}
    >
      {children}
    </m.div>
  );
}
