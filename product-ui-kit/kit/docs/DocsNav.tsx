"use client";
// The way-finding around a docs page: breadcrumbs above it, previous and next pages below it, and one question at the
// end ("Was this page helpful?"). Links take an `href`, an `onClick`, or both (a real link that a router takes over).
import { useState, type MouseEvent, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, ChevronRight, ThumbsDown, ThumbsUp } from "lucide-react";
import { cn } from "../lib/cn";
import { toast } from "../lib/toast";
import { Button } from "../ui/Button";
import { Textarea } from "../ui/Field";
import { DemoTag } from "../demo/Honesty";

export type DocsLink = { label: ReactNode; href?: string; onClick?: () => void };

/** A plain click goes to onClick (a router); a click with a modifier key opens the href as usual */
function follow(link: DocsLink) {
  return (e: MouseEvent) => {
    if (!link.onClick) return;
    if (link.href && (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)) return;
    e.preventDefault();
    link.onClick();
  };
}

export function Breadcrumbs({ items, className }: { items: DocsLink[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={cn("text-small text-muted", className)}>
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
        {items.map((it, i) => {
          const last = i === items.length - 1;
          return (
            <li key={i} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight size={13} aria-hidden className="text-line-strong" />}
              {last || (!it.href && !it.onClick) ? (
                <span aria-current={last ? "page" : undefined} className={cn(last && "text-body")}>{it.label}</span>
              ) : (
                <a href={it.href ?? "#"} onClick={follow(it)} className="-my-3 inline-flex min-h-11 items-center rounded-[4px] hover:text-ink sm:my-0 sm:min-h-0">{it.label}</a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function PrevNext({ prev, next, className }: { prev?: DocsLink; next?: DocsLink; className?: string }) {
  if (!prev && !next) return null;
  const card = "group flex min-h-[72px] flex-col justify-center gap-0.5 rounded-tile bg-surface px-4 py-3 ring-1 ring-line transition-[box-shadow] duration-200 hover:ring-line-strong hover:shadow-card";
  return (
    <nav aria-label="Previous and next pages" className={cn("grid gap-3 sm:grid-cols-2", className)}>
      {prev && (
        <a href={prev.href ?? "#"} onClick={follow(prev)} className={card}>
          <span className="flex items-center gap-1.5 text-caption text-muted"><ArrowLeft size={13} aria-hidden className="transition-transform group-hover:-translate-x-0.5" /> Previous</span>
          <span className="text-ui font-medium text-ink">{prev.label}</span>
        </a>
      )}
      {next && (
        <a href={next.href ?? "#"} onClick={follow(next)} className={cn(card, "items-end text-right sm:col-start-2")}>
          <span className="flex items-center gap-1.5 text-caption text-muted">Next <ArrowRight size={13} aria-hidden className="transition-transform group-hover:translate-x-0.5" /></span>
          <span className="text-ui font-medium text-ink">{next.label}</span>
        </a>
      )}
    </nav>
  );
}

/**
 * "Was this page helpful?" Yes or No; a No asks what was missing. In a demo (the default) nothing is sent: the thanks
 * says Demo mode. Pass `demo={false}` and `onAnswer` to send it somewhere real.
 */
export function Feedback({ question = "Was this page helpful?", demo = true, onAnswer, className }: { question?: string; demo?: boolean; onAnswer?: (helpful: boolean, note?: string) => void; className?: string }) {
  const [step, setStep] = useState<"ask" | "why" | "done">("ask");
  const [note, setNote] = useState("");
  const finish = (helpful: boolean, text?: string) => {
    onAnswer?.(helpful, text);
    setStep("done");
    toast(helpful ? "Thanks for telling us" : "Thanks, your note is with the team", { tone: "success", demo });
  };
  return (
    <div className={cn("border-t border-line pt-6", className)} aria-live="polite">
      {step === "ask" && (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
          <p className="text-ui font-medium text-ink">{question}</p>
          <div className="flex gap-2">
            <Button size="sm" variant="secondary" icon={<ThumbsUp size={14} />} onClick={() => finish(true)}>Yes</Button>
            <Button size="sm" variant="secondary" icon={<ThumbsDown size={14} />} onClick={() => setStep("why")}>No</Button>
          </div>
        </div>
      )}
      {step === "why" && (
        <form className="grid max-w-[520px] gap-3" onSubmit={(e) => (e.preventDefault(), finish(false, note.trim() || undefined))}>
          <label htmlFor="sx-docs-feedback" className="text-ui font-medium text-ink">What were you looking for?</label>
          <Textarea id="sx-docs-feedback" rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="A few words help us fix the page" />
          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm" type="submit">Send</Button>
            <Button size="sm" variant="ghost" onClick={() => finish(false)}>Skip</Button>
          </div>
        </form>
      )}
      {step === "done" && (
        <p className="flex flex-wrap items-center gap-2 text-ui text-body">
          Thanks. Every answer helps us improve these pages.
          {demo && <DemoTag />}
        </p>
      )}
    </div>
  );
}
