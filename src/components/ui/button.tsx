import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold transition-[transform,background-color,border-color,color,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-berry-600 text-white shadow-xs hover:bg-berry-700 hover:-translate-y-0.5",
        navy: "bg-navy-900 text-white shadow-xs hover:bg-navy-800 hover:-translate-y-0.5",
        outline:
          "border border-border-subtle bg-white text-navy-900 shadow-xs hover:bg-surface-tint hover:border-navy-800/30",
        "outline-berry":
          "border border-border-subtle bg-white text-berry-600 shadow-xs hover:bg-berry-50 hover:border-berry-600/40",
        "outline-teal":
          "border border-teal-700/60 bg-white text-teal-700 hover:bg-teal-100/50 hover:border-teal-700",
        ghost: "text-ink hover:bg-surface-tint",
      },
      size: {
        sm: "h-9 px-4 text-sm rounded-full",
        md: "h-11 px-6 text-sm rounded-full",
        lg: "h-12 px-7 text-base rounded-full",
        card: "h-11 px-6 text-sm rounded-lg",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, type = "button", ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
