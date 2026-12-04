import { Link } from "react-router";

type ButtonProps = {
  to?: string;
  href?: string;
  children: React.ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg";
  variant?: "filled" | "outline";
  color?: "amber" | "white" | "outline-white" | "primary";
  ariaLabel?: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  target?: string;
  rel?: string;
};

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function Button({
  to,
  href,
  children,
  className,
  size = "lg",
  variant = "filled",
  color = "primary",
  ariaLabel,
  onClick,
  disabled,
  type = "button",
  target,
  rel,
}: ButtonProps) {
  const sizeClasses =
    size === "lg"
      ? "text-base px-7 py-3 rounded-full"
      : size === "md"
      ? "text-sm px-5 py-2.5 rounded-full"
      : "text-sm px-4 py-2 rounded-full";

  const base = cx(
    "inline-flex items-center justify-center gap-2 font-semibold leading-snug transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 active:scale-95",
    sizeClasses,
    disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
  );

  let palette = "";
  if (variant === "filled") {
    if (color === "white") {
      palette = cx(
        "bg-white text-slate-900 hover:bg-slate-100 shadow-sm",
        "border border-slate-200",
        "hover:-translate-y-0.5"
      );
    } else if (color === "amber") {
      palette = cx(
        "bg-accent text-slate-950 hover:bg-accent-hover shadow-sm",
        "focus-visible:ring-accent hover:-translate-y-0.5"
      );
    } else {
      palette = cx(
        "bg-primary text-white hover:bg-primary-hover",
        "shadow-sm hover:shadow-md hover:-translate-y-0.5"
      );
    }
  } else if (variant === "outline") {
    if (color === "outline-white") {
      palette = cx(
        "bg-transparent text-white border border-slate-600 hover:bg-slate-800 hover:border-slate-400",
        "hover:-translate-y-0.5"
      );
    } else {
      palette = cx(
        "bg-transparent text-slate-700 border border-slate-300 hover:border-primary hover:text-primary hover:bg-primary-light",
        "hover:-translate-y-0.5"
      );
    }
  }

  const classes = cx(base, palette, className);

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        aria-label={ariaLabel}
        target={target}
        rel={rel}
      >
        {children}
      </a>
    );
  }

  if (to) {
    return (
      <Link to={to} className={classes} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      aria-label={ariaLabel}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
