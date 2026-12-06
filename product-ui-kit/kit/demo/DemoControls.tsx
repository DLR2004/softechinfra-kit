"use client";
// The presenter's panel: the accent (presets or the client's own hex, with a contrast readout), switches for the
// demo's sample layers, jump-to-state shortcuts and "Reset the demo". Opens from the demo bar or with the ` key.
// Internal only: the ConceptBar shows it to Softechinfra's own logins, never to a client exploring alone.
import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import type { LucideIcon } from "lucide-react";
import { AlertTriangle, Check, RotateCcw, SlidersHorizontal, X } from "lucide-react";
import { ACCENT_PRESETS, accentReport, parseHex, type AccentPreset } from "../lib/accent";
import { cn } from "../lib/cn";
import { Switch } from "../ui/Field";

export type DemoToggle = { id: string; label: string; note?: string; on: boolean; onChange: (on: boolean) => void };
export type DemoJump = { label: string; icon: LucideIcon; onSelect: () => void };

/** The panel's contents, also shown on its own in the guide */
export function DemoControlsPanel({
  accent,
  onAccent,
  presets = ACCENT_PRESETS,
  toggles = [],
  jumps = [],
  onReset,
  extra,
  onClose,
}: {
  accent: string;
  onAccent: (hex: string) => void;
  presets?: AccentPreset[];
  toggles?: DemoToggle[];
  jumps?: { title: string; items: DemoJump[] }[];
  onReset: () => void;
  extra?: ReactNode;
  onClose?: () => void;
}) {
  const [draft, setDraft] = useState(accent);
  useEffect(() => setDraft(accent), [accent]);
  const valid = !!parseHex(draft);
  const report = valid ? accentReport(draft) : null;
  const custom = !presets.some((p) => p.hex.toLowerCase() === accent.toLowerCase());
  return (
    <div className="flex max-h-full min-h-0 flex-col bg-surface text-ink">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <p className="text-read font-semibold">Demo controls</p>
          <p className="text-caption text-muted">For presenting. Press ` to open or close.</p>
        </div>
        {onClose && (
          <button type="button" onClick={onClose} aria-label="Close demo controls" className="flex size-9 items-center justify-center rounded-full text-muted hover:bg-sand hover:text-ink">
            <X size={18} />
          </button>
        )}
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">
        <Section title="Accent colour">
          <div className="flex flex-wrap gap-2">
            {presets.map((p) => {
              const on = p.hex.toLowerCase() === accent.toLowerCase();
              return (
                <button key={p.id} type="button" onClick={() => onAccent(p.hex)} aria-pressed={on} className={cn("flex min-h-10 items-center gap-2 rounded-full py-1 pl-1.5 pr-3 text-small ring-1 transition-shadow sm:min-h-0 sm:pl-1", on ? "ring-2 ring-ink" : "ring-line hover:ring-line-strong")}>
                  <span className="flex size-6 items-center justify-center rounded-full text-white" style={{ background: p.hex }}>
                    {on && <Check size={12} strokeWidth={3} aria-hidden />}
                  </span>
                  {p.label}
                </button>
              );
            })}
          </div>
          <form
            className="mt-3 flex items-center gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              if (valid) onAccent(draft.startsWith("#") ? draft : `#${draft}`);
            }}
          >
            <label className="flex h-10 flex-1 items-center gap-2 rounded-field bg-surface px-2 ring-1 ring-line-strong/70 focus-within:ring-2 focus-within:ring-accent-text">
              <input type="color" aria-label="Pick the client's colour" value={valid ? (draft.startsWith("#") ? draft : `#${draft}`) : "#0F7B55"} onChange={(e) => (setDraft(e.target.value), onAccent(e.target.value))} className="size-6 shrink-0 cursor-pointer rounded-full border-0 bg-transparent p-0 [&::-webkit-color-swatch]:rounded-full [&::-webkit-color-swatch]:border-0 [&::-webkit-color-swatch-wrapper]:p-0" />
              <span className="sr-only">Client colour, as a hex code</span>
              <input value={draft} onChange={(e) => setDraft(e.target.value)} spellCheck={false} placeholder="#1D5FD1" className="num min-w-0 flex-1 bg-transparent text-ui uppercase outline-none" aria-invalid={!valid} />
            </label>
            <button type="submit" disabled={!valid} className="h-10 rounded-full bg-ink px-4 text-small font-medium text-white disabled:opacity-40">Use</button>
          </form>
          {report && (
            <p className={cn("mt-2 flex items-start gap-1.5 text-caption", report.onAccent < 4.5 || report.nearStatus ? "text-warning-ink" : "text-muted")}>
              {(report.onAccent < 4.5 || report.nearStatus) && <AlertTriangle size={13} className="mt-px shrink-0" aria-hidden />}
              <span>
                Button text {report.onAccent.toFixed(1)}:1{report.onAccent < 4.5 ? " (under 4.5, so labels may be hard to read)" : ""}.
                {report.textAdjusted ? " Links and the focus ring use a darker shade so they read on white." : " Links use the colour itself."}
                {report.lineAdjusted ? " Lines and switches are drawn a step darker so they show." : ""}
                {report.nearStatus ? ` It's close to the ${report.nearStatus} colour: keep it off anything that could read as ${report.nearStatus === "error" ? "an error" : `a ${report.nearStatus} state`}.` : ""}
                {custom ? " Custom colour." : ""}
              </span>
            </p>
          )}
        </Section>
        {toggles.length > 0 && (
          <Section title="Show the client">
            <div className="grid">
              {toggles.map((t) => (
                <Switch key={t.id} checked={t.on} onChange={t.onChange} label={t.label} hint={t.note} />
              ))}
            </div>
          </Section>
        )}
        {jumps.map((g) => (
          <Section key={g.title} title={`Jump to · ${g.title}`}>
            <div className="grid grid-cols-2 gap-1.5">
              {g.items.map((j) => {
                const Icon = j.icon;
                return (
                  <button key={j.label} type="button" onClick={() => (j.onSelect(), onClose?.())} className="tap flex min-h-10 items-center gap-2 rounded-[10px] bg-canvas px-2.5 py-2 text-left text-small font-medium hover:bg-sand">
                    <Icon size={15} className="shrink-0 text-accent-text" aria-hidden /> {j.label}
                  </button>
                );
              })}
            </div>
          </Section>
        ))}
        {extra}
      </div>
      <div className="border-t border-line p-3">
        <button type="button" onClick={() => (onReset(), onClose?.())} className="tap flex h-10 w-full items-center justify-center gap-2 rounded-full text-small font-semibold ring-1 ring-line hover:ring-line-strong">
          <RotateCcw size={14} aria-hidden /> Reset the demo
        </button>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-5 last:mb-0">
      <p className="mb-2 text-micro font-medium uppercase tracking-[0.1em] text-muted">{title}</p>
      {children}
    </section>
  );
}

/** The bar button and the panel (a sheet on phones, a panel under the bar on wider screens) */
export function DemoControls(props: Omit<Parameters<typeof DemoControlsPanel>[0], "onClose">) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t?.closest("input, textarea, select, [contenteditable]")) return;
      if (e.key === "`") setOpen((v) => !v);
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="dialog"
        title="Demo controls (`)"
        className="flex h-7 items-center gap-1.5 rounded-full bg-white/10 px-2.5 text-caption font-medium text-white hover:bg-white/20"
      >
        <SlidersHorizontal size={13} aria-hidden /> <span className="hidden sm:inline">Demo controls</span>
      </button>
      {open && createPortal(
        <div className="fixed inset-0 z-[95]" role="dialog" aria-modal="true" aria-label="Demo controls">
          <button type="button" tabIndex={-1} className="absolute inset-0 bg-[rgba(11,12,14,0.3)]" onClick={() => setOpen(false)} aria-label="Close demo controls" />
          <div className="absolute inset-x-0 bottom-0 flex max-h-[88dvh] animate-sheet-up flex-col overflow-hidden rounded-t-sheet shadow-float sm:inset-x-auto sm:bottom-auto sm:right-4 sm:top-12 sm:max-h-[calc(100dvh-64px)] sm:w-[400px] sm:animate-rise sm:rounded-sheet">
            <DemoControlsPanel {...props} onClose={() => setOpen(false)} />
          </div>
        </div>,
        // On <body>: the demo bar is sticky, so anything inside it can't rise above the page's own floating parts
        document.body,
      )}
    </>
  );
}
