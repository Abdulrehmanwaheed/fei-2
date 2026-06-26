"use client";

import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "borderless" | "image";
  hover?: boolean;
  as?: "div" | "a" | "article";
  href?: string;
}

const variantStyles: Record<string, string> = {
  default: "bg-brand-white border border-brand-border shadow-sm",
  borderless: "bg-brand-white",
  image: "bg-brand-white border border-brand-border shadow-sm overflow-hidden",
};

export function Card({
  children,
  className,
  variant = "default",
  hover = true,
  as: Tag = "div",
  href,
}: CardProps) {
  const styles = cn(
    "rounded-md p-6 transition-all duration-200",
    variantStyles[variant],
    hover && "hover:shadow-md hover:-translate-y-0.5",
    className,
  );

  if (Tag === "a" && href) {
    return (
      <a href={href} className={styles}>
        {children}
      </a>
    );
  }

  if (Tag === "article") {
    return <article className={styles}>{children}</article>;
  }

  return <div className={styles}>{children}</div>;
}
