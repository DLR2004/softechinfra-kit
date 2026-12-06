// The top of every screen: an eyebrow (where or when), the title, one line of what this screen is for, and the one
// main action on the right. On phones the action drops under the title.
import type { ReactNode } from "react";
import { cn } from "../lib/cn";

export function PageHeader({ eyebrow, title, line, actions, chip, className }: { eyebrow?: ReactNode; title: ReactNode; line?: ReactNode; actions?: ReactNode; chip?: ReactNode; className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-x-6 gap-y-4", className)}>
      <div className="min-w-0 max-w-2xl">
        {eyebrow && <p className="text-caption font-medium uppercase tracking-[0.08em] text-muted">{eyebrow}</p>}
        <h1 className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-heading font-semibold text-ink sm:text-display">
          {title}
          {chip}
        </h1>
        {line && <p className="mt-1.5 text-ui text-body sm:text-read">{line}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}
