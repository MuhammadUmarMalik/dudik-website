import { Check } from "lucide-react";
import { homeHeroData } from "@/data/home";
import { cn } from "@/lib/utils";

export function MonthlySnapshotCard({ className }: { className?: string }) {
  const { snapshot } = homeHeroData;

  return (
    <div
      className={cn(
        "animate-snapshot-float w-full max-w-[300px] rounded-2xl border border-border-subtle bg-white/95 p-5 shadow-[0_18px_42px_rgba(10,38,68,0.14)] backdrop-blur-sm",
        className
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-bold text-navy-900">{snapshot.title}</p>
        <span
          aria-hidden="true"
          className="h-2 w-2 rounded-full bg-teal-700"
        />
      </div>

      <ul className="mt-3.5 flex flex-col gap-2.5">
        {snapshot.items.map((item) => (
          <li
            key={item}
            className="flex items-center gap-2.5 rounded-lg bg-surface-tint px-3 py-2 text-xs font-medium text-ink"
          >
            <span
              aria-hidden="true"
              className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-teal-100 text-teal-700"
            >
              <Check className="h-3 w-3 stroke-[2.5]" />
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[11px] text-ink-muted">{snapshot.footnote}</p>
    </div>
  );
}
