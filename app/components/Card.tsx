import type { CSSProperties, ReactNode } from "react";

export type CardPadding = "none" | "md" | "lg";

export interface CardProps {
  children: ReactNode;
  className?: string;
  padding?: CardPadding;
  hoverable?: boolean;
  as?: "div" | "article";
  style?: CSSProperties;
}

const paddingClasses: Record<CardPadding, string> = {
  none: "",
  md: "p-6",
  lg: "p-7",
};

export function Card({
  children,
  className = "",
  padding = "lg",
  hoverable = true,
  as: Component = "div",
  style,
}: CardProps) {
  const hoverStyles = hoverable
    ? "hover:border-primary/40 hover:shadow-md hover:-translate-y-0.5"
    : "";

  return (
    <Component
      style={style}
      className={`bg-white rounded-2xl border border-slate-200 transition-all duration-200 ${paddingClasses[padding]} ${hoverStyles} ${className}`.trim()}
    >
      {children}
    </Component>
  );
}
