import { useState } from "react";
import { Link } from "react-router";
import { Badge } from "./Badge";
import { Card } from "./Card";

export type LogoVariation = "connected-node" | "fluid-stroke" | "architectural-contrast";

export interface StylizedLogoProps {
  variation?: LogoVariation;
  variant?: "light" | "dark";
  className?: string;
  size?: "sm" | "md" | "lg";
  withMark?: boolean;
}

function IconMark({
  variant = "light",
  size = "md",
}: {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
}) {
  const isDark = variant === "dark";
  const iconSizes = {
    sm: "w-7 h-7",
    md: "w-8 h-8",
    lg: "w-10 h-10",
  };

  return (
    <svg
      className={`${iconSizes[size]} shrink-0 transition-transform duration-300 group-hover:scale-105`}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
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
      <path
        d="M13 11L8.5 18L13 25"
        stroke={isDark ? "#5EEAD4" : "#0F766E"}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M23 11L27.5 18L23 25"
        stroke={isDark ? "#5EEAD4" : "#0F766E"}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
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
      <circle cx="18" cy="18" r="3.2" fill="#F59E0B" />
      <circle cx="18" cy="18" r="1.2" fill="#FFFFFF" />
    </svg>
  );
}

export function WordmarkConnectedNode({
  variant = "light",
  size = "md",
}: {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
}) {
  const isDark = variant === "dark";
  const heights = { sm: "h-6", md: "h-7", lg: "h-9" };

  return (
    <svg
      className={`${heights[size]} w-auto shrink-0`}
      viewBox="0 0 168 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <text
        x="0"
        y="23"
        fill={isDark ? "#F8FAFC" : "#0F172A"}
        fontSize="21"
        fontWeight="700"
        fontFamily="'Space Grotesk', 'Plus Jakarta Sans', system-ui, sans-serif"
        letterSpacing="-0.035em"
      >
        Salama
      </text>
      <text
        x="82"
        y="23"
        fill={isDark ? "#5EEAD4" : "#0F766E"}
        fontSize="21"
        fontWeight="600"
        fontFamily="'Space Grotesk', 'Plus Jakarta Sans', system-ui, sans-serif"
        letterSpacing="-0.02em"
      >
        Web
      </text>
      <path
        d="M 68 28 L 76 28 L 81 31 L 132 31"
        stroke={isDark ? "#5EEAD4" : "#0F766E"}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="94" cy="7" r="1.8" fill="#F59E0B" />
      <circle cx="94" cy="7" r="0.8" fill="#FFFFFF" />
      <circle cx="136" cy="31" r="2.4" fill="#F59E0B" />
      <circle cx="136" cy="31" r="1.1" fill="#FFFFFF" />
    </svg>
  );
}

export function WordmarkFluidStroke({
  variant = "light",
  size = "md",
}: {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
}) {
  const isDark = variant === "dark";
  const heights = { sm: "h-6", md: "h-7", lg: "h-9" };

  return (
    <svg
      className={`${heights[size]} w-auto shrink-0`}
      viewBox="0 0 168 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <text
        x="0"
        y="22"
        fill={isDark ? "#FFFFFF" : "#0F172A"}
        fontSize="21"
        fontWeight="700"
        fontFamily="'Space Grotesk', 'Plus Jakarta Sans', system-ui, sans-serif"
        letterSpacing="-0.03em"
      >
        Salama
      </text>
      <text
        x="80"
        y="22"
        fill={isDark ? "#5EEAD4" : "#0F766E"}
        fontSize="21"
        fontWeight="700"
        fontStyle="italic"
        fontFamily="'Space Grotesk', 'Plus Jakarta Sans', system-ui, sans-serif"
        letterSpacing="-0.02em"
      >
        Web
      </text>
      <path
        d="M 12 28 C 45 28, 70 31, 95 31 C 115 31, 130 26, 142 22"
        stroke={isDark ? "#5EEAD4" : "#0F766E"}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="146" cy="21" r="2.2" fill="#F59E0B" />
      <circle cx="146" cy="21" r="1" fill="#FFFFFF" />
    </svg>
  );
}

export function WordmarkArchitecturalContrast({
  variant = "light",
  size = "md",
}: {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
}) {
  const isDark = variant === "dark";
  const heights = { sm: "h-6", md: "h-7", lg: "h-9" };

  return (
    <svg
      className={`${heights[size]} w-auto shrink-0`}
      viewBox="0 0 170 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <text
        x="0"
        y="22"
        fill={isDark ? "#F8FAFC" : "#0F172A"}
        fontSize="20"
        fontWeight="700"
        fontFamily="'Space Grotesk', 'Plus Jakarta Sans', system-ui, sans-serif"
        letterSpacing="-0.04em"
      >
        SALAMA
      </text>
      <text
        x="98"
        y="22"
        fill={isDark ? "#5EEAD4" : "#0F766E"}
        fontSize="19"
        fontWeight="500"
        fontFamily="'Space Grotesk', 'Plus Jakarta Sans', system-ui, sans-serif"
        letterSpacing="0.08em"
      >
        WEB
      </text>
      <rect
        x="2"
        y="28"
        width="90"
        height="2.5"
        rx="1.25"
        fill={isDark ? "#5EEAD4" : "#0F766E"}
      />
      <rect
        x="98"
        y="28"
        width="44"
        height="2.5"
        rx="1.25"
        fill="#F59E0B"
      />
      <circle cx="149" cy="29.25" r="1.5" fill={isDark ? "#E2E8F0" : "#64748B"} />
    </svg>
  );
}

export function StylizedLogo({
  variation = "connected-node",
  variant = "light",
  className = "",
  size = "md",
  withMark = true,
}: StylizedLogoProps) {
  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-2.5 group transition-opacity hover:opacity-95 select-none ${className}`}
      aria-label="Salama Web — Home"
    >
      {withMark && <IconMark variant={variant} size={size} />}
      {variation === "connected-node" && <WordmarkConnectedNode variant={variant} size={size} />}
      {variation === "fluid-stroke" && <WordmarkFluidStroke variant={variant} size={size} />}
      {variation === "architectural-contrast" && (
        <WordmarkArchitecturalContrast variant={variant} size={size} />
      )}
    </Link>
  );
}

export function LogoVariationsPreview() {
  const [selected, setSelected] = useState<LogoVariation>("connected-node");

  const variations: {
    id: LogoVariation;
    title: string;
    subtitle: string;
    description: string;
  }[] = [
      {
        id: "connected-node",
        title: "Variation 1: Connected Node",
        subtitle: "Geometric Circuit & Intelligence Embellishments",
        description:
          "Clean modern sans-serif with subtle micro-circuit traces and illuminated AI nodes connecting smoothly between the letterforms.",
      },
      {
        id: "fluid-stroke",
        title: "Variation 2: Fluid Stroke",
        subtitle: "Dynamic Curve & Personal Motion Accent",
        description:
          "Balanced bold lettering paired with an italic accent and an expressive, smooth bezier swoop that brings energy and human flow.",
      },
      {
        id: "architectural-contrast",
        title: "Variation 3: Architectural Contrast",
        subtitle: "Typographic Weight Contrast & Two-Tone Cut",
        description:
          "Bold/Light weight hierarchy with high-contrast letter spacing and a crisp two-tone segmented underline cut (Teal + Amber).",
      },
    ];

  return (
    <div className="w-full max-w-5xl mx-auto p-6 space-y-10">
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs font-semibold uppercase tracking-widest text-primary">
          Logo System Preview
        </span>
        <h2 className="heading-2 text-slate-900 mt-1 mb-3">
          Salama Web — Wordmark Variations
        </h2>
        <p className="text-slate-600 text-sm">
          Compare the three bespoke variations across both Light (Navbar) and Dark (Footer) backgrounds.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {variations.map((v) => {
          const isSelected = selected === v.id;
          return (
            <Card
              key={v.id}
              padding="md"
              className={`cursor-pointer flex flex-col justify-between ${isSelected ? "border-primary ring-2 ring-primary/20" : ""
                }`}
            >
              <div onClick={() => setSelected(v.id)}>
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="primary">{v.title}</Badge>
                  {isSelected && (
                    <Badge variant="accent">Active</Badge>
                  )}
                </div>

                <div className="p-4 rounded-xl bg-white border border-slate-200 mb-3 flex items-center justify-center min-h-[70px]">
                  <StylizedLogo variation={v.id} variant="light" size="md" />
                </div>

                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 mb-4 flex items-center justify-center min-h-[70px]">
                  <StylizedLogo variation={v.id} variant="dark" size="md" />
                </div>

                <h3 className="heading-3 text-slate-900 mb-1">{v.subtitle}</h3>
                <p className="text-slate-500 text-xs leading-relaxed">{v.description}</p>
              </div>

              <button
                type="button"
                onClick={() => setSelected(v.id)}
                className={`mt-5 w-full py-2 rounded-full text-xs font-semibold transition-all ${isSelected
                  ? "bg-primary text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
              >
                {isSelected ? "Selected" : "Select Variation"}
              </button>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
