import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  theme?: "light" | "dark";
  headingAs?: "h1" | "h2";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
  theme = "light",
  headingAs = "h2",
  className,
}: SectionHeaderProps) {
  const Heading = headingAs;

  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center" ? "mx-auto max-w-2xl text-center items-center" : "max-w-2xl text-left items-start",
        className
      )}
    >
      <p
        className={cn(
          "text-xs font-bold uppercase tracking-[0.12em]",
          theme === "dark" ? "text-teal-100/80" : "text-teal-700"
        )}
      >
        {eyebrow}
      </p>
      <Heading
        className={cn(
          "font-bold tracking-tight text-balance",
          headingAs === "h1"
            ? "text-3xl sm:text-4xl lg:text-[2.625rem] leading-[1.15]"
            : "text-2xl sm:text-3xl lg:text-[2rem] leading-[1.2]",
          theme === "dark" ? "text-white" : "text-navy-900"
        )}
      >
        {title}
      </Heading>
      {subtitle ? (
        <p
          className={cn(
            "text-sm sm:text-base leading-relaxed",
            theme === "dark" ? "text-white/80" : "text-ink-muted"
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
