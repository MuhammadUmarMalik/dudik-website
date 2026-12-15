import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full text-xs font-semibold tracking-wide",
  {
    variants: {
      variant: {
        neutral:
          "border border-border-subtle bg-surface-tint px-3 py-1.5 text-ink-muted",
        berry: "bg-berry-600 px-3 py-1 text-white uppercase tracking-wider",
        teal: "bg-teal-100 px-3 py-1 text-teal-800",
      },
    },
    defaultVariants: {
      variant: "neutral",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
