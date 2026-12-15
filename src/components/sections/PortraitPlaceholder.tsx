import Image from "next/image";
import { cn } from "@/lib/utils";

interface PortraitPlaceholderProps {
  className?: string;
  priority?: boolean;
  caption?: string;
}

export function PortraitPlaceholder({
  className,
  priority = false,
  caption = "Kim Dudik, owner of Dudik Bookkeeping Solutions.",
}: PortraitPlaceholderProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-3xl border border-border-subtle bg-surface-muted/80",
        className
      )}
    >
      <Image
        src="/kim.webp"
        alt={caption}
        width={720}
        height={820}
        priority={priority}
        className="h-full w-full object-cover"
      />
    </div>
  );
}
