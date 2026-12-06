"use client";
// Segmented control (a few exclusive options, with a sliding thumb) and Tabs (sections of one page, underlined).
// Both are radio-like: arrow keys move between options.
import { useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "../lib/cn";

type Option<T> = { value: T; label: ReactNode; count?: number };

function arrows<T>(e: KeyboardEvent, options: Option<T>[], value: T, onChange: (v: T) => void) {
  const i = options.findIndex((o) => o.value === value);
  const by = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
  if (!by) return;
  e.preventDefault();
  const next = options[(i + by + options.length) % options.length]!;
  onChange(next.value);
  (e.currentTarget.querySelector(`[data-v="${String(next.value)}"]`) as HTMLElement | null)?.focus();
}

export function Segmented<T extends string | number>({ value, options, onChange, label, size = "md", full, tone = "ink", className }: { value: T; options: Option<T>[]; onChange: (v: T) => void; label: string; size?: "sm" | "md" | "lg"; full?: boolean; tone?: "ink" | "accent"; className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [thumb, setThumb] = useState<{ x: number; w: number } | null>(null);
  useLayoutEffect(() => {
    const measure = () => {
      const el = wrap.current?.querySelector<HTMLElement>(`[data-v="${String(value)}"]`);
      if (el) setThumb({ x: el.offsetLeft, w: el.offsetWidth });
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (wrap.current) ro.observe(wrap.current);
    return () => ro.disconnect();
  }, [value, options.length]);
  const pad = size === "sm" ? "h-10 px-3 text-caption sm:h-7 sm:px-2.5" : size === "lg" ? "h-11 px-4 text-ui" : "h-10 px-3.5 text-small sm:h-8";
  return (
    <div
      ref={wrap}
      role="radiogroup"
      aria-label={label}
      onKeyDown={(e) => arrows(e, options, value, onChange)}
      className={cn("relative inline-flex rounded-full bg-surface p-0.5 ring-1 ring-line", full && "flex w-full", className)}
    >
      {thumb && (
        <span
          aria-hidden
          className={cn("absolute inset-y-0.5 left-0 rounded-full transition-[transform,width] duration-300 ease-out", tone === "accent" ? "bg-accent" : "bg-ink")}
          style={{ transform: `translateX(${thumb.x}px)`, width: thumb.w }}
        />
      )}
      {options.map((o) => {
        const on = o.value === value;
        return (
          <button
            key={String(o.value)}
            type="button"
            data-v={String(o.value)}
            role="radio"
            aria-checked={on}
            tabIndex={on ? 0 : -1}
            onClick={() => onChange(o.value)}
            className={cn(
              "relative z-[1] inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full font-medium transition-colors duration-200",
              pad,
              full && "flex-1",
              on ? (tone === "accent" ? "text-on-accent" : "text-white") : "text-body hover:text-ink",
              on && !thumb && (tone === "accent" ? "bg-accent" : "bg-ink"),
            )}
          >
            {o.label}
            {o.count !== undefined && <span className={cn("num text-micro", on ? "opacity-75" : "text-muted")}>{o.count}</span>}
          </button>
        );
      })}
    </div>
  );
}

export function Tabs<T extends string>({ value, options, onChange, label, className }: { value: T; options: Option<T>[]; onChange: (v: T) => void; label: string; className?: string }) {
  return (
    <div role="tablist" aria-label={label} onKeyDown={(e) => arrows(e, options, value, onChange)} className={cn("rail flex gap-5 overflow-x-auto border-b border-line", className)}>
      {options.map((o) => {
        const on = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="tab"
            data-v={o.value}
            aria-selected={on}
            tabIndex={on ? 0 : -1}
            onClick={() => onChange(o.value)}
            className={cn(
              "relative -mb-px flex h-10 shrink-0 items-center gap-1.5 border-b-2 text-ui font-medium transition-colors",
              on ? "border-accent-line text-ink" : "border-transparent text-muted hover:text-ink",
            )}
          >
            {o.label}
            {o.count !== undefined && <span className={cn("num rounded-full px-1.5 text-micro", on ? "bg-accent-soft text-accent-deep" : "bg-sand text-muted")}>{o.count}</span>}
          </button>
        );
      })}
    </div>
  );
}
