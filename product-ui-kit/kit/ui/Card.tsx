// The one card anatomy: a title (with a subtitle and a chip), the body, and an action that says what to do next.
// White on the canvas, a 1 px line ring, 16 px corners. `interactive` lifts on hover for cards that open something.
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "../lib/cn";

type Action = { label: ReactNode; href?: string; onClick?: () => void };

export function Card({
  title,
  sub,
  chip,
  right,
  action,
  footer,
  interactive,
  padded = true,
  className,
  bodyClassName,
  children,
  ...rest
}: {
  title?: ReactNode;
  sub?: ReactNode;
  /** Beside the title: a Badge or SampleTag */
  chip?: ReactNode;
  /** Top right: a Segmented, a menu or a small button */
  right?: ReactNode;
  /** The footer link: what to do next */
  action?: Action;
  /** A custom footer instead of `action` */
  footer?: ReactNode;
  interactive?: boolean;
  /** Pad the body (off for a table or list that runs edge to edge) */
  padded?: boolean;
  className?: string;
  bodyClassName?: string;
  children?: ReactNode;
  id?: string;
  "aria-label"?: string;
  "data-tour"?: string;
}) {
  const head = title || chip || right;
  return (
    <section
      className={cn(
        "flex min-w-0 flex-col rounded-card bg-surface shadow-card ring-1 ring-line",
        interactive && "transition-[box-shadow,transform] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-lift",
        className,
      )}
      {...rest}
    >
      {head && (
        <header className="flex items-start justify-between gap-3 px-5 pt-4">
          <div className="min-w-0">
            {title && <h2 className="flex flex-wrap items-center gap-2 text-ui font-semibold tracking-[-0.01em] text-ink">{title}{chip}</h2>}
            {sub && <p className="mt-0.5 text-small text-muted">{sub}</p>}
          </div>
          {right}
        </header>
      )}
      <div className={cn("min-w-0 flex-1", padded && (head ? "px-5 pb-5 pt-3" : "p-5"), bodyClassName)}>{children}</div>
      {action ? (
        <footer className="border-t border-line px-5 py-3">
          {action.href ? (
            <a href={action.href} className="group inline-flex items-center gap-1.5 text-small font-medium text-accent-text hover:underline">
              {action.label} <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" aria-hidden />
            </a>
          ) : (
            <button type="button" onClick={action.onClick} className="group inline-flex items-center gap-1.5 text-small font-medium text-accent-text hover:underline">
              {action.label} <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" aria-hidden />
            </button>
          )}
        </footer>
      ) : footer ? (
        <footer className="border-t border-line px-5 py-3">{footer}</footer>
      ) : null}
    </section>
  );
}

/** A soft icon tile for card headers, lists and empty states */
export function IconTile({ icon, tone = "accent", size = 40, className }: { icon: ReactNode; tone?: "accent" | "neutral" | "success" | "warning" | "error" | "info"; size?: number; className?: string }) {
  const t = {
    accent: "bg-accent-soft text-accent-deep",
    neutral: "bg-canvas text-body ring-1 ring-line",
    success: "bg-success-soft text-success-ink",
    warning: "bg-warning-soft text-warning-ink",
    error: "bg-error-soft text-error-ink",
    info: "bg-info-soft text-info-ink",
  }[tone];
  return (
    <span aria-hidden className={cn("inline-flex shrink-0 items-center justify-center rounded-tile", t, className)} style={{ width: size, height: size }}>
      {icon}
    </span>
  );
}
