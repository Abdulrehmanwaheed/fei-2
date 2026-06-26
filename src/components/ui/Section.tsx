"use client";

import { cn } from "@/lib/utils";
import type { SectionProps } from "@/types";

const variantStyles = {
  default: "bg-brand-white",
  muted: "bg-brand-off-white",
  dark: "bg-brand-night text-text-inverse",
};

export function Section({
  children,
  className,
  id,
  variant = "default",
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn("section-padding", variantStyles[variant], className)}
    >
      <div className="content-width">{children}</div>
    </section>
  );
}
