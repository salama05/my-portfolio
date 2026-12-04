import { Link } from "react-router";

export interface LogoProps {
  variant?: "light" | "dark";
  className?: string;
  size?: "sm" | "md" | "lg";
  withMark?: boolean;
}

/**
 * Geometric Squircle Mark with Code Brackets `< >`,
 * Central Amber Node, and Vertical Connector Line (Solid Palette, No Gradients)
 */
function BrandMark({
  variant = "light",
  size = "md",
}: {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
}) {
  const isDark = variant === "dark";

  const markDimensions = {
    sm: "w-7 h-7",
    md: "w-8 h-8",
    lg: "w-9 h-9",
  };

  return (
    <svg
      className={`${markDimensions[size]} shrink-0 transition-transform duration-300 group-hover:scale-105`}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Squircle Badge Container */}
      <rect
        x="1"
        y="1"
        width="34"
        height="34"
        rx="10"
        fill={isDark ? "#0F172A" : "#F0FDFA"}
        stroke={isDark ? "#334155" : "#99F6E4"}
        strokeWidth="1.5"
      />

      {/* Left Code Bracket `<` */}
      <path
        d="M 13 11 L 8.5 18 L 13 25"
        stroke={isDark ? "#5EEAD4" : "#0F766E"}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Right Code Bracket `>` */}
      <path
        d="M 23 11 L 27.5 18 L 23 25"
        stroke={isDark ? "#5EEAD4" : "#0F766E"}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Vertical Connector Line (top ray) */}
      <line
        x1="18"
        y1="11"
        x2="18"
        y2="15"
        stroke={isDark ? "#94A3B8" : "#64748B"}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeDasharray="1 2"
      />

      {/* Vertical Connector Line (bottom ray) */}
      <line
        x1="18"
        y1="21"
        x2="18"
        y2="25"
        stroke={isDark ? "#94A3B8" : "#64748B"}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeDasharray="1 2"
      />

      {/* Central Amber Circle Node */}
      <circle cx="18" cy="18" r="3.2" fill="#F59E0B" />
      <circle cx="18" cy="18" r="1.2" fill="#FFFFFF" />
    </svg>
  );
}

/**
 * Wordmark for "Salama Web" using solid teal + slate colors
 */
function UnifiedWordmark({
  variant = "light",
  size = "md",
}: {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
}) {
  const isDark = variant === "dark";

  const heights = {
    sm: "h-6",
    md: "h-7",
    lg: "h-8 sm:h-9",
  };

  return (
    <svg
      className={`${heights[size]} w-auto shrink-0 transition-opacity duration-200`}
      viewBox="0 0 152 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* "Salama" */}
      <text
        x="0"
        y="22"
        fill={isDark ? "#5EEAD4" : "#0F766E"}
        fontSize="21"
        fontWeight="700"
        fontFamily="'Space Grotesk', 'Plus Jakarta Sans', system-ui, sans-serif"
        letterSpacing="-0.035em"
      >
        Salama
      </text>

      {/* "Web" */}
      <text
        x="78"
        y="22"
        fill={isDark ? "#F8FAFC" : "#0F172A"}
        fontSize="21"
        fontWeight="700"
        fontFamily="'Space Grotesk', 'Plus Jakarta Sans', system-ui, sans-serif"
        letterSpacing="-0.03em"
      >
        Web
      </text>
    </svg>
  );
}

/**
 * Main Logo component used across Navbar and Footer
 */
export function Logo({
  variant = "light",
  className = "",
  size = "md",
  withMark = true,
}: LogoProps) {
  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-2.5 group transition-all duration-200 select-none ${className}`}
      aria-label="Salama Web"
    >
      {withMark && <BrandMark variant={variant} size={size} />}
      <UnifiedWordmark variant={variant} size={size} />
    </Link>
  );
}
