"use client";
// Sheets and drawers on the native <dialog>: focus is trapped, Escape closes, the page behind is inert and can't
// scroll. A bottom sheet on phones; on wider screens a drawer from the right (or a centred dialog).
import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "../lib/cn";

export type SheetSide = "right" | "center";

/** The sheet's insides: header, scrolling body, footer. Also used on its own for previews (the guide). */
export function SheetLayout({ title, description, chip, footer, onClose, children, className }: { title: ReactNode; description?: ReactNode; chip?: ReactNode; footer?: ReactNode; onClose?: () => void; children: ReactNode; className?: string }) {
  return (
    <div className={cn("flex max-h-full min-h-0 flex-col bg-surface", className)}>
      <header className="flex items-start gap-3 border-b border-line px-5 pb-3.5 pt-4">
        <div className="min-w-0 flex-1">
          <h2 className="flex flex-wrap items-center gap-2 text-title font-semibold text-ink">{title}{chip}</h2>
          {description && <p className="mt-0.5 text-small text-muted">{description}</p>}
        </div>
        {onClose && (
          <button type="button" onClick={onClose} aria-label="Close" className="-mr-1.5 flex size-11 shrink-0 items-center justify-center rounded-full text-muted hover:bg-sand hover:text-ink sm:size-9">
            <X size={18} />
          </button>
        )}
      </header>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-4">{children}</div>
      {footer && <footer className="flex flex-wrap items-center justify-end gap-2 border-t border-line px-5 py-3 pb-[max(12px,env(safe-area-inset-bottom))]">{footer}</footer>}
    </div>
  );
}

export function Sheet({
  open,
  onClose,
  side = "right",
  width = 440,
  ...layout
}: {
  open: boolean;
  onClose: () => void;
  side?: SheetSide;
  /** Drawer or dialog width from 640 px up */
  width?: number;
  title: ReactNode;
  description?: ReactNode;
  chip?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      document.documentElement.style.overflow = "hidden";
    }
    if (!open && d.open) d.close();
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onCancel={(e) => (e.preventDefault(), onClose())}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      aria-label={typeof layout.title === "string" ? layout.title : undefined}
      className={cn(
        "fixed m-0 max-h-none max-w-none border-0 bg-[rgba(11,12,14,0.42)] p-0 backdrop:bg-transparent open:flex",
        "inset-0 h-[100dvh] w-screen animate-fade",
      )}
    >
      <div
        className={cn(
          "absolute flex flex-col overflow-hidden bg-surface shadow-float",
          // phones: a bottom sheet under the demo bar
          "inset-x-0 bottom-0 max-h-[calc(100dvh-var(--sx-bar)-24px)] rounded-t-sheet animate-sheet-up",
          side === "right" && "sm:inset-y-0 sm:left-auto sm:right-0 sm:top-[var(--sx-bar)] sm:max-h-none sm:rounded-none sm:rounded-l-sheet sm:animate-sheet-in",
          side === "center" && "sm:inset-auto sm:left-1/2 sm:top-1/2 sm:max-h-[min(720px,calc(100dvh-80px))] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-sheet sm:animate-rise",
        )}
        style={{ ["--w" as string]: `${width}px` }}
      >
        <span aria-hidden className="mx-auto mt-2 h-1 w-9 shrink-0 rounded-full bg-line-strong sm:hidden" />
        <SheetLayout {...layout} onClose={onClose} className="min-h-0 flex-1 sm:w-[min(var(--w),100vw)]" />
      </div>
    </dialog>
  );
}
