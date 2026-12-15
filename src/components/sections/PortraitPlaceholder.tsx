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
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 360px"
        className="object-cover"
        placeholder="blur"
        blurDataURL="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA"
      />
    </div>
  );
}