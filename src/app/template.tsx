"use client";

import { useEffect, type ReactNode } from "react";
import { m, useReducedMotion } from "framer-motion";
import { MOTION_EASE } from "@/lib/motion";

let hasNavigated = false;

export default function Template({ children }: { children: ReactNode }) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    hasNavigated = true;
  }, []);

  if (prefersReduced || !hasNavigated) {
    return <>{children}</>;
  }

  return (
    <m.div
      initial={{ opacity: 0.92, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: MOTION_EASE }}
    >
      {children}
    </m.div>
  );
}
