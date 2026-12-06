// Buttons: pills, one primary per view. Primary takes the accent; secondary is a white pill with a line ring; ghost is
// for toolbars; danger only for destructive actions; inverse for dark surfaces' opposite (ink on light).
import type { ComponentProps, ReactNode } from "react";
import { cn } from "../lib/cn";
import { Spinner } from "./Skeleton";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "inverse";
export type ButtonSize = "sm" | "md" | "lg";

const VARIANT: Record<ButtonVariant, string> = {
  primary: "bg-accent text-on-accent hover:bg-accent-hover shadow-[0_6px_16px_-10px_var(--sx-accent)]",
  secondary: "bg-surface text-ink ring-1 ring-line hover:ring-line-strong",
  ghost: "text-body hover:bg-sand hover:text-ink",
  danger: "bg-error text-white hover:brightness-95",
  inverse: "bg-ink text-white hover:bg-[#26272B]",
};
const SIZE: Record<ButtonSize, string> = {
  // Phones get bigger targets: 40 px for small, 44 px for the default
  sm: "h-10 gap-1.5 px-3.5 text-small sm:h-8 sm:px-3",
  md: "h-11 gap-2 px-4 text-ui sm:h-10",
  lg: "h-12 gap-2 px-5 text-read",
};
const ICON_ONLY: Record<ButtonSize, string> = { sm: "size-10 sm:size-8", md: "size-11 sm:size-10", lg: "size-12" };

export function buttonClass({ variant = "primary", size = "md", iconOnly = false, full = false }: { variant?: ButtonVariant; size?: ButtonSize; iconOnly?: boolean; full?: boolean } = {}) {
  return cn(
    "tap inline-flex shrink-0 select-none items-center justify-center whitespace-nowrap rounded-full font-medium transition-[background-color,box-shadow,color,filter] duration-200 ease-out disabled:pointer-events-none disabled:opacity-45",
    VARIANT[variant],
    iconOnly ? cn(ICON_ONLY[size], "p-0") : SIZE[size],
    full && "w-full",
  );
}

type Common = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** An icon before the label (a lucide icon element, 16 px) */
  icon?: ReactNode;
  /** An icon after the label, e.g. an arrow */
  trailing?: ReactNode;
  loading?: boolean;
  full?: boolean;
  /** Icon-only buttons need `label` for screen readers */
  label?: string;
};

export function Button({ variant, size, icon, trailing, loading, full, label, children, className, disabled, type = "button", ...rest }: Common & ComponentProps<"button">) {
  const iconOnly = !children && !!icon;
  return (
    <button
      type={type}
      aria-label={iconOnly ? label : undefined}
      aria-busy={loading || undefined}
      disabled={disabled || loading}
      className={cn(buttonClass({ variant, size, iconOnly, full }), className)}
      {...rest}
    >
      {loading ? <Spinner size={size === "sm" ? 14 : 16} className="text-current" /> : icon}
      {children}
      {trailing}
    </button>
  );
}

/** A link that looks like a button (same props as Button, plus href) */
export function ButtonLink({ variant, size, icon, trailing, full, label, children, className, ...rest }: Omit<Common, "loading"> & ComponentProps<"a">) {
  const iconOnly = !children && !!icon;
  return (
    <a aria-label={iconOnly ? label : undefined} className={cn(buttonClass({ variant, size, iconOnly, full }), className)} {...rest}>
      {icon}
      {children}
      {trailing}
    </a>
  );
}
