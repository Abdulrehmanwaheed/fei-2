"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface ButtonBaseProps {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  className?: string;
  icon?: LucideIcon;
  iconPosition?: "left" | "right";
}

type ButtonAsButton = ButtonBaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps> & {
    as?: "button";
  };

type ButtonAsLink = ButtonBaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonBaseProps> & {
    as: "a";
    href: string;
  };

type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantStyles: Record<string, string> = {
  primary:
    "bg-accent-red text-text-inverse hover:bg-accent-red-hover active:bg-accent-red-hover shadow-sm hover:shadow-md hover:-translate-y-0.5",
  secondary:
    "border-2 border-accent-blue text-accent-blue hover:bg-accent-blue/5 active:bg-accent-blue/10 hover:-translate-y-0.5",
  ghost:
    "text-text-primary hover:bg-brand-night/5 active:bg-brand-night/10",
};

const sizeStyles: Record<string, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-[0.9375rem]",
  lg: "px-8 py-4 text-lg",
};

const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  (props, ref) => {
    const {
      variant = "primary",
      size = "md",
      children,
      className,
      icon: Icon,
      iconPosition = "right",
      as,
      ...rest
    } = props;

    const styles = cn(
      "inline-flex items-center justify-center gap-2 rounded-lg font-semibold leading-none tracking-wide transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-red disabled:pointer-events-none disabled:opacity-50",
      variantStyles[variant],
      sizeStyles[size],
      className,
    );

    if (as === "a") {
      const { href, ...anchorRest } = rest as React.AnchorHTMLAttributes<HTMLAnchorElement>;
      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          className={styles}
          {...anchorRest}
        >
          {iconPosition === "left" && Icon && <Icon size={size === "sm" ? 16 : 20} />}
          {children}
          {iconPosition === "right" && Icon && <Icon size={size === "sm" ? 16 : 20} />}
        </a>
      );
    }

    const buttonRest = rest as React.ButtonHTMLAttributes<HTMLButtonElement>;
    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        className={styles}
        {...buttonRest}
      >
        {iconPosition === "left" && Icon && <Icon size={size === "sm" ? 16 : 20} />}
        {children}
        {iconPosition === "right" && Icon && <Icon size={size === "sm" ? 16 : 20} />}
      </button>
    );
  },
);

Button.displayName = "Button";

export { Button };
export type { ButtonProps };
