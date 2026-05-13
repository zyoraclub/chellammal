import * as React from "react";
import { cn } from "@/lib/utils";

const badgeStyles = {
  default: "bg-ink-900 text-white",
  outline: "border border-ink-200 text-ink-700 bg-white",
  brand: "bg-brand-50 text-brand-700",
  accent: "bg-accent-50 text-accent-700",
} as const;

type BadgeVariant = keyof typeof badgeStyles;

function Badge({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"span"> & { variant?: BadgeVariant }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em]",
        badgeStyles[variant],
        className
      )}
      {...props}
    />
  );
}

export { Badge };
