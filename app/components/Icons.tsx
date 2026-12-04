import type { ReactNode, SVGProps } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Activity,
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Building2,
  Check,
  CheckCircle2,
  ClipboardList,
  Code2,
  Compass,
  Database,
  Globe,
  Layers,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Mic,
  Palette,
  Rocket,
  Send,
  Server,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
  X,
  Zap,
} from "lucide-react";

export type IconSize = 16 | 20 | 24;

export interface IconProps {
  icon: LucideIcon;
  size?: IconSize;
  className?: string;
}

/**
 * Single Lucide icon wrapper enforcing strokeWidth={1.75} and sizes 16/20/24.
 */
export function Icon({
  icon: LucideComponent,
  size = 20,
  className = "",
}: IconProps) {
  return (
    <LucideComponent
      size={size}
      strokeWidth={1.75}
      aria-hidden="true"
      className={`shrink-0 ${className}`.trim()}
    />
  );
}

export type IconTileVariant = "default" | "primary" | "accent" | "dark";

/**
 * Unified 40x40px (h-10 w-10, p-2.5) icon tile used across cards, buttons, and footer.
 */
export function IconTile({
  children,
  variant = "primary",
  className = "",
}: {
  children: ReactNode;
  variant?: IconTileVariant;
  className?: string;
}) {
  const variantStyles: Record<IconTileVariant, string> = {
    default: "bg-slate-100 text-slate-700 border border-slate-200",
    primary: "bg-primary-light text-primary border border-primary-border",
    accent: "bg-accent-light text-slate-900 border border-accent-border",
    dark: "bg-slate-900 text-slate-300 border border-slate-800 hover:bg-primary hover:text-white hover:border-primary",
  };

  return (
    <span
      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl p-2.5 transition-colors duration-200 ${variantStyles[variant]} ${className}`.trim()}
    >
      {children}
    </span>
  );
}

/* ─── Lucide UI Icon Exports ───────────────────────────── */

export function MenuIcon({ size = 20, className }: { size?: IconSize; className?: string }) {
  return <Icon icon={Menu} size={size} className={className} />;
}

export function CloseIcon({ size = 20, className }: { size?: IconSize; className?: string }) {
  return <Icon icon={X} size={size} className={className} />;
}

export function ArrowRightIcon({ size = 16, className = "" }: { size?: IconSize; className?: string }) {
  return <Icon icon={ArrowRight} size={size} className={`rtl:rotate-180 ${className}`.trim()} />;
}

export function ArrowUpRightIcon({ size = 16, className = "" }: { size?: IconSize; className?: string }) {
  return <Icon icon={ArrowUpRight} size={size} className={`rtl:-scale-x-100 ${className}`.trim()} />;
}

export function CheckIcon({ size = 16, className }: { size?: IconSize; className?: string }) {
  return <Icon icon={Check} size={size} className={className} />;
}

export function CheckCircleIcon({ size = 20, className }: { size?: IconSize; className?: string }) {
  return <Icon icon={CheckCircle2} size={size} className={className} />;
}

export function AlertCircleIcon({ size = 20, className }: { size?: IconSize; className?: string }) {
  return <Icon icon={AlertCircle} size={size} className={className} />;
}

export function StarIcon({ size = 16, className }: { size?: IconSize; className?: string }) {
  return <Icon icon={Star} size={size} className={className} />;
}

export function ChatBubbleIcon({ size = 24, className }: { size?: IconSize; className?: string }) {
  return <Icon icon={MessageCircle} size={size} className={className} />;
}

export function SendIcon({ size = 16, className }: { size?: IconSize; className?: string }) {
  return <Icon icon={Send} size={size} className={`rtl:-scale-x-100 ${className ?? ""}`.trim()} />;
}

export function MailIcon({ size = 20, className }: { size?: IconSize; className?: string }) {
  return <Icon icon={Mail} size={size} className={className} />;
}

export function GlobeIcon({ size = 20, className }: { size?: IconSize; className?: string }) {
  return <Icon icon={Globe} size={size} className={className} />;
}

export function MapPinIcon({ size = 20, className }: { size?: IconSize; className?: string }) {
  return <Icon icon={MapPin} size={size} className={className} />;
}

export function CodeArchitectIcon({ size = 24, className }: { size?: IconSize; className?: string }) {
  return <Icon icon={Code2} size={size} className={className} />;
}

export function PaletteIcon({ size = 20, className }: { size?: IconSize; className?: string }) {
  return <Icon icon={Palette} size={size} className={className} />;
}

export function DatabaseIcon({ size = 20, className }: { size?: IconSize; className?: string }) {
  return <Icon icon={Database} size={size} className={className} />;
}

export function BotIcon({ size = 20, className }: { size?: IconSize; className?: string }) {
  return <Icon icon={Bot} size={size} className={className} />;
}

/* ─── Matching Brand Outline SVGs (strokeWidth 1.75) ───── */

type BrandIconProps = SVGProps<SVGSVGElement> & {
  size?: IconSize;
};

const brandBaseProps = (size: IconSize, className?: string): SVGProps<SVGSVGElement> => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  className: `shrink-0 ${className ?? ""}`.trim(),
});

export function GitHubIcon({ size = 20, className, ...props }: BrandIconProps) {
  return (
    <svg {...brandBaseProps(size, className)} {...props}>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function LinkedInIcon({ size = 20, className, ...props }: BrandIconProps) {
  return (
    <svg {...brandBaseProps(size, className)} {...props}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function XSocialIcon({ size = 20, className, ...props }: BrandIconProps) {
  return (
    <svg {...brandBaseProps(size, className)} {...props}>
      <path d="M4 4l11.733 16h4.267l-11.733-16z" />
      <path d="M4 20l6.768-6.768m2.464-2.464L20 4" />
    </svg>
  );
}

export function WhatsAppIcon({ size = 20, className, ...props }: BrandIconProps) {
  return (
    <svg {...brandBaseProps(size, className)} {...props}>
      <path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 20.5l1.5-5.3A8.5 8.5 0 1 1 21 11.5z" />
      <path d="M9.5 8.8c.2-.3.4-.3.7-.3h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.6l-.5.6c-.1.1-.2.3-.1.5.4.8 1.1 1.5 1.9 1.9.2.1.4 0 .5-.1l.6-.5c.2-.2.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3-.2.6-.5.7-.6.3-1.4.4-2.5-.1-1.6-.7-3.4-2.5-4.1-4.1-.5-1.1-.4-1.9-.1-2.5z" />
    </svg>
  );
}

/* ─── Semantic Lookup Helpers ──────────────────────────── */

export function SkillCategoryIcon({
  id,
  size = 20,
  className,
}: {
  id: string;
  size?: IconSize;
  className?: string;
}) {
  switch (id) {
    case "frontend":
      return <Icon icon={Layers} size={size} className={className} />;
    case "backend":
      return <Icon icon={Server} size={size} className={className} />;
    case "ai":
      return <Icon icon={Sparkles} size={size} className={className} />;
    case "tools":
    default:
      return <Icon icon={SlidersHorizontal} size={size} className={className} />;
  }
}

export function ServicePillarIcon({
  id,
  size = 20,
  className,
}: {
  id: string;
  size?: IconSize;
  className?: string;
}) {
  switch (id) {
    case "fullstack-erp":
      return <Icon icon={Globe} size={size} className={className} />;
    case "saas-engineering":
      return <Icon icon={Zap} size={size} className={className} />;
    case "ai-agents-rag":
    default:
      return <Icon icon={Bot} size={size} className={className} />;
  }
}

export function ProjectIcon({
  id,
  size = 20,
  className,
}: {
  id: number;
  size?: IconSize;
  className?: string;
}) {
  switch (id) {
    case 1:
      return <Icon icon={Mic} size={size} className={className} />;
    case 2:
      return <Icon icon={Building2} size={size} className={className} />;
    case 3:
      return <Icon icon={Compass} size={size} className={className} />;
    case 4:
    default:
      return <Icon icon={Activity} size={size} className={className} />;
  }
}

export function WorkflowStepIcon({
  step,
  size = 20,
  className,
}: {
  step: string;
  size?: IconSize;
  className?: string;
}) {
  switch (step) {
    case "01":
      return <Icon icon={ClipboardList} size={size} className={className} />;
    case "02":
      return <Icon icon={Zap} size={size} className={className} />;
    case "03":
      return <Icon icon={ShieldCheck} size={size} className={className} />;
    case "04":
    default:
      return <Icon icon={Rocket} size={size} className={className} />;
  }
}
