"use client";

import { useEffect, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/MotionProvider";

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
    <div className="animate-fade-up" style={{ animationDuration: "0.32s", animationDelay: "0ms" }}>
      {children}
    </div>
  );
}