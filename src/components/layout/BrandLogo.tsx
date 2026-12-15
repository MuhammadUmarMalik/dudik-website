import Link from "next/link";
import { cn } from "@/lib/utils";

export function BrandLogo({
  tone = "dark",
  className,
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2",
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-base font-extrabold tracking-tight",
          tone === "light"
            ? "bg-teal-700 text-white"
            : "bg-navy-900 text-white"
        )}
      >
        D
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "text-sm sm:text-[15px] font-bold tracking-tight",
            tone === "light" ? "text-white" : "text-navy-900"
          )}
        >
          Dudik Bookkeeping
        </span>
        <span
          className={cn(
            "mt-0.5 text-[9px] font-semibold uppercase tracking-[0.18em]",
            tone === "light" ? "text-white/75" : "text-ink-muted"
          )}
        >
          SOLUTIONS LLC
        </span>
      </span>
    </Link>
  );
}
