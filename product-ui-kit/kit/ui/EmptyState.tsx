// An empty list says what would be here, one line of why, and the one thing to do. Never a blank box.
import type { ReactNode } from "react";
import { cn } from "../lib/cn";
import { IconTile } from "./Card";

export function EmptyState({ icon, title, line, action, compact, tone = "neutral", className }: { icon?: ReactNode; title: string; line?: ReactNode; action?: ReactNode; compact?: boolean; tone?: "neutral" | "accent" | "success"; className?: string }) {
  return (
    <div className={cn("flex flex-col items-center text-center", compact ? "px-4 py-8" : "px-6 py-14", className)}>
      {icon && <IconTile icon={icon} tone={tone} size={compact ? 40 : 48} className="mb-3" />}
      <p className="text-read font-semibold text-ink">{title}</p>
      {line && <p className="mt-1 max-w-sm text-ui text-body">{line}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
