"use client";

import type { ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/MotionProvider";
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

  const liftClass = lift <= -6 ? "hover-lift-lg" : lift <= -3 ? "hover-lift" : "hover-lift-sm";

  if (prefersReduced) {
    return <div className={cn("h-full", className)}>{children}</div>;
  }

  return (
    <div className={cn("h-full hover-lift", liftClass, className)}>
      {children}
    </div>
  );
}