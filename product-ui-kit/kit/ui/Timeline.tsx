// A vertical history or plan: what happened, what's happening now, what's next. A problem step is marked, never hidden.
import type { ReactNode } from "react";
import { AlertTriangle, Check } from "lucide-react";
import { cn } from "../lib/cn";

export type TimelineItem = {
  title: ReactNode;
  meta?: ReactNode;
  time?: ReactNode;
  state: "done" | "current" | "upcoming" | "problem";
};

export function Timeline({ items, className }: { items: TimelineItem[]; className?: string }) {
  return (
    <ol className={cn("grid", className)}>
      {items.map((it, i) => {
        const last = i === items.length - 1;
        return (
          <li key={i} className="relative grid grid-cols-[24px_minmax(0,1fr)] gap-3 pb-4 last:pb-0">
            {!last && (
              <span aria-hidden className={cn("absolute left-[11px] top-6 bottom-0 w-0.5 rounded-full", it.state === "done" ? "bg-accent-line" : "bg-line")} />
            )}
            <span
              aria-hidden
              className={cn(
                "relative z-[1] mt-0.5 flex size-6 items-center justify-center rounded-full",
                it.state === "done" && "bg-accent-line text-white",
                it.state === "current" && "bg-surface ring-2 ring-accent-line",
                it.state === "upcoming" && "bg-surface ring-1 ring-line-strong",
                it.state === "problem" && "bg-warning-soft text-warning-ink ring-1 ring-warning/30",
              )}
            >
              {it.state === "done" && <Check size={13} strokeWidth={3} />}
              {it.state === "current" && <span className="size-2 rounded-full bg-accent-line" />}
              {it.state === "problem" && <AlertTriangle size={12} strokeWidth={2.5} />}
            </span>
            <div className="min-w-0">
              <p className="flex flex-wrap items-baseline justify-between gap-x-3">
                <span className={cn("text-ui font-medium", it.state === "upcoming" ? "text-muted" : "text-ink")}>
                  {it.title}
                  <span className="sr-only">{` (${it.state === "done" ? "done" : it.state === "current" ? "now" : it.state === "problem" ? "needs attention" : "next"})`}</span>
                </span>
                {it.time && <span className="num text-caption text-muted">{it.time}</span>}
              </p>
              {it.meta && <p className="mt-0.5 text-small text-muted">{it.meta}</p>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/** A horizontal progress bar, e.g. a route or a form; the label is read out */
export function Progress({ value, tone = "accent", label, className }: { value: number; tone?: "accent" | "success" | "warning" | "error"; label: string; className?: string }) {
  const pct = Math.max(0, Math.min(100, value * 100));
  const bar = { accent: "bg-accent-line", success: "bg-success", warning: "bg-warning", error: "bg-error" }[tone];
  return (
    <span role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct)} className={cn("block h-1.5 w-full overflow-hidden rounded-full bg-sand", className)}>
      <span className={cn("block h-full rounded-full transition-[width] duration-500 ease-out", bar)} style={{ width: `${pct}%` }} />
    </span>
  );
}
