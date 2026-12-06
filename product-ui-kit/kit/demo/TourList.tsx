"use client";
// The tours on a demo's "Guides" page (or its cover): what each covers, how long it takes, its steps, and a start
// button. Starting one opens its first step.
import type { LucideIcon } from "lucide-react";
import { ArrowRight, Clock } from "lucide-react";
import { startTour, type Tour } from "../lib/tours";
import { IconTile } from "../ui/Card";

export function TourList({ tours, icons, navigate, pathname }: { tours: Tour[]; icons?: Record<string, LucideIcon>; navigate?: (path: string) => void; pathname?: string }) {
  const start = (t: Tour) => {
    startTour(t.id);
    const first = t.steps[0]?.path;
    if (first && navigate && first.split("?")[0] !== pathname) navigate(first);
  };
  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {tours.map((t, k) => {
        const Icon = icons?.[t.id] ?? Clock;
        return (
          <li key={t.id} className="flex flex-col rounded-card bg-surface p-5 shadow-card ring-1 ring-line sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <IconTile icon={<Icon size={20} />} size={44} />
              <span className="num flex items-center gap-1.5 rounded-full bg-canvas px-3 py-1 text-caption font-medium text-body">
                <Clock size={13} aria-hidden /> {t.minutes} min · {t.steps.length} steps
              </span>
            </div>
            <h3 className="mt-4 text-title font-semibold text-ink">
              <span className="num text-muted">{k + 1}.</span> {t.title}
            </h3>
            <p className="mt-1 text-ui text-body">{t.line}</p>
            <ol className="mt-4 grid gap-1.5 border-t border-line pt-4">
              {t.steps.map((s, n) => (
                <li key={s.title} className="flex items-start gap-2.5 text-small text-body">
                  <span className="num mt-px flex size-5 shrink-0 items-center justify-center rounded-full bg-canvas text-micro font-semibold text-muted">{n + 1}</span>
                  {s.title}
                </li>
              ))}
            </ol>
            <div className="mt-auto pt-5">
              <button type="button" onClick={() => start(t)} className="tap inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-ui font-semibold text-white">
                Start the tour <ArrowRight size={15} aria-hidden />
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
