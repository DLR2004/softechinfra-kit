// Badges say what state something is in; chips filter or choose. Status tones are fixed colours, never the accent.
import type { ComponentProps, ReactNode } from "react";
import { cn } from "../lib/cn";

export type Tone = "neutral" | "accent" | "success" | "warning" | "error" | "info" | "inverse";

const TONE: Record<Tone, string> = {
  neutral: "bg-canvas text-body ring-1 ring-line",
  accent: "bg-accent-soft text-accent-deep",
  success: "bg-success-soft text-success-ink",
  warning: "bg-warning-soft text-warning-ink",
  error: "bg-error-soft text-error-ink",
  info: "bg-info-soft text-info-ink",
  inverse: "bg-ink text-white",
};
const DOT: Record<Tone, string> = {
  neutral: "bg-muted",
  accent: "bg-accent",
  success: "bg-success",
  warning: "bg-warning",
  error: "bg-error",
  info: "bg-info",
  inverse: "bg-white",
};

export function Badge({ tone = "neutral", dot, icon, size = "md", children, className }: { tone?: Tone; dot?: boolean; icon?: ReactNode; size?: "sm" | "md"; children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full font-medium",
        size === "sm" ? "h-5 px-2 text-micro" : "h-6 px-2.5 text-caption",
        TONE[tone],
        className,
      )}
    >
      {dot && <span aria-hidden className={cn("size-1.5 shrink-0 rounded-full", DOT[tone])} />}
      {icon}
      {children}
    </span>
  );
}

/** A dot on its own, e.g. beside a name; `live` pulses gently */
export function StatusDot({ tone = "success", live, className, label }: { tone?: Tone; live?: boolean; className?: string; label?: string }) {
  return (
    <span
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn("inline-block size-2 shrink-0 rounded-full", DOT[tone], live && "animate-live", className)}
    />
  );
}

/** A filter chip: toggles on and off, with an optional count */
export function Chip({ selected, count, icon, children, className, ...rest }: { selected?: boolean; count?: number; icon?: ReactNode } & ComponentProps<"button">) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={cn(
        "tap inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full px-3.5 text-small font-medium sm:h-8 sm:px-3 transition-colors duration-200 ease-out",
        selected ? "bg-ink text-white" : "bg-surface text-body ring-1 ring-line hover:text-ink hover:ring-line-strong",
        className,
      )}
      {...rest}
    >
      {icon}
      {children}
      {count !== undefined && (
        <span className={cn("num rounded-full px-1.5 text-micro", selected ? "bg-white/15 text-white" : "bg-canvas text-muted")}>{count}</span>
      )}
    </button>
  );
}

/** A person's initials in a circle (people only; never a logo) */
export function Avatar({ name, size = 32, className }: { name: string; size?: number; className?: string }) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
  return (
    <span
      aria-hidden
      className={cn("inline-flex shrink-0 items-center justify-center rounded-full bg-sand font-medium text-body", className)}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.38) }}
    >
      {initials}
    </span>
  );
}
