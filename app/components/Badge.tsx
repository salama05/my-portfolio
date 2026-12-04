import type { ReactNode } from "react";

export type BadgeVariant = "default" | "primary" | "accent" | "dark";

export interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: "bg-slate-100 text-slate-700 border-slate-200",
  primary: "bg-primary-light text-primary border-primary-border",
  accent: "bg-accent-light text-slate-900 border-accent-border",
  dark: "bg-slate-800/80 text-slate-200 border-slate-700",
};

export function Badge({
  children,
  variant = "default",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium leading-tight select-none ${variantClasses[variant]} ${className}`.trim()}
    >
      {children}
    </span>
  );
}
