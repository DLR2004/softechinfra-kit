// One callout per idea, and few per page: a note (worth knowing), a tip (a quicker way), a warning (something can go
// wrong) or danger (something can't be undone). They use the fixed status tones, never the accent.
import type { ReactNode } from "react";
import { Info, Lightbulb, OctagonAlert, TriangleAlert, type LucideIcon } from "lucide-react";
import { cn } from "../lib/cn";

export type CalloutTone = "note" | "tip" | "warning" | "danger";

const TONES: Record<CalloutTone, { icon: LucideIcon; box: string; icon_: string; title: string; label: string }> = {
  note: { icon: Info, box: "bg-info-soft", icon_: "text-info", title: "text-info-ink", label: "Note" },
  tip: { icon: Lightbulb, box: "bg-success-soft", icon_: "text-success", title: "text-success-ink", label: "Tip" },
  warning: { icon: TriangleAlert, box: "bg-warning-soft", icon_: "text-warning", title: "text-warning-ink", label: "Warning" },
  danger: { icon: OctagonAlert, box: "bg-error-soft", icon_: "text-error", title: "text-error-ink", label: "Danger" },
};

export function Callout({ tone = "note", title, children, className }: { tone?: CalloutTone; title?: ReactNode; children: ReactNode; className?: string }) {
  const t = TONES[tone];
  const Icon = t.icon;
  return (
    <div role="note" data-docs-block className={cn("flex gap-3 rounded-tile px-4 py-3.5", t.box, className)}>
      <Icon size={18} className={cn("mt-[3px] shrink-0", t.icon_)} aria-hidden />
      <div className="min-w-0 text-ui leading-[1.6] text-ink/85 [&>*+*]:mt-2">
        <span className="sr-only">{t.label}: </span>
        {title && <p className={cn("font-semibold", t.title)}>{title}</p>}
        {typeof children === "string" ? <p>{children}</p> : children}
      </div>
    </div>
  );
}
