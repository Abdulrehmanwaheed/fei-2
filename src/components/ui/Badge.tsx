import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "outline" | "success";
}

const variantStyles = {
  default: "bg-accent-red/10 text-accent-red",
  outline: "border border-brand-border text-text-secondary",
  success: "bg-accent-teal/10 text-accent-teal",
};

export function Badge({ children, className, variant = "default" }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wide uppercase",
        variantStyles[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
