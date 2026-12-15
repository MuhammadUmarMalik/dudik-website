"use client";

import type { ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/MotionProvider";

export function StaggerGroup({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={className}>
      {children}
    </div>
  );
}

export function StaggerItem({
  children,
  className,
  index = 0,
}: {
  children: ReactNode;
  className?: string;
  index?: number;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const staggerClass = `stagger-${Math.min(index + 1, 8)}`;

  return (
    <div className={`${className} animate-fade-up ${staggerClass}`}>
      {children}
    </div>
  );
}