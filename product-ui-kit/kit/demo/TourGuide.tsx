"use client";
// Runs a guided tour: spotlights the step's target and shows the step card. The page stays usable underneath (the
// spotlight lets clicks through), so people try each thing as they read about it. The target is brought into the
// room between the bars at the top (demo bar, top bar) and the card, so neither covers it.
import { useEffect, useRef, useState, type CSSProperties, type Ref } from "react";
import { ArrowLeft, ArrowRight, Compass, X } from "lucide-react";
import { endTour, goToStep, useTourState, type Tour, type TourStep } from "../lib/tours";
import { cn } from "../lib/cn";

type Box = { top: number; left: number; width: number; height: number };
const PAD = 8;
const vw = () => document.documentElement.clientWidth;
const vh = () => document.documentElement.clientHeight;
const shown = (el: HTMLElement) => el.getClientRects().length > 0;

function find(s: TourStep): HTMLElement | null {
  if (!s.target) return null;
  return [...document.querySelectorAll<HTMLElement>(s.target)].find(shown) ?? null;
}

// Fixed or sticky bars across the top of the screen (the demo bar, the app's top bar), not the tour's own parts
function topBarsBottom(): number {
  let bottom = 0;
  for (const el of document.body.querySelectorAll<HTMLElement>("header, nav, div, section")) {
    const cs = getComputedStyle(el);
    if ((cs.position !== "fixed" && cs.position !== "sticky") || el.closest("[data-tour-ui]")) continue;
    const r = el.getBoundingClientRect();
    if (r.width < vw() / 2 || r.height > vh() / 3) continue;
    const at = cs.position === "sticky" ? Math.min(r.top, parseFloat(cs.top) || r.top) : r.top;
    if (at < vh() / 3) bottom = Math.max(bottom, at + r.height);
  }
  return bottom;
}

// A target inside a fixed or sticky bar moves with the screen, so scrolling can't help
function inBar(el: HTMLElement): boolean {
  for (let e: HTMLElement | null = el; e; e = e.parentElement) {
    const p = getComputedStyle(e).position;
    if (p === "fixed" || p === "sticky") return true;
  }
  return false;
}

export function TourGuide({ tours, pathname, navigate, onFinish }: { tours: Tour[]; pathname?: string; navigate?: (path: string) => void; onFinish?: () => void }) {
  const { id, step: n } = useTourState();
  const tour = tours.find((t) => t.id === id);
  const step = tour?.steps[n];
  const here = !!step && (!step.path || !pathname || step.path.split("?")[0] === pathname);
  const card = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<Box | null>(null);
  const prepared = useRef<string | null>(null);

  // Put the demo into the step's state, once per step
  useEffect(() => {
    if (!tour || !step) return;
    const k = `${tour.id}:${n}`;
    if (prepared.current === k) return;
    prepared.current = k;
    step.prepare?.();
  }, [tour, step, n]);

  // Escape ends the tour (unless a dialog is open; then it's that dialog's)
  useEffect(() => {
    if (!tour) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && !document.querySelector("dialog[open]") && endTour();
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [tour]);

  // Find the target (pages render in stages), bring it into view, keep the spotlight on it
  useEffect(() => {
    if (!step || !here || !step.target) return;
    let el: HTMLElement | null = null;
    let raf = 0;
    let timer = 0;
    let tries = 0;
    const track = () => {
      if (el?.isConnected) {
        const r = el.getBoundingClientRect();
        setBox((b) => (b && b.top === r.top && b.left === r.left && b.width === r.width && b.height === r.height ? b : { top: r.top, left: r.left, width: r.width, height: r.height }));
      } else el = null;
      raf = requestAnimationFrame(track);
    };
    const look = () => {
      el = find(step);
      if (!el) {
        if (++tries < 40) timer = window.setTimeout(look, 150);
        return;
      }
      if (!inBar(el)) {
        const r = el.getBoundingClientRect();
        const top = topBarsBottom() + 12;
        const floor = (card.current?.getBoundingClientRect().top ?? vh()) - 12;
        const room = floor - top;
        // Phones: just under the bars (the card sits at the bottom); wider screens: centred in the room
        const y = vw() < 640 || r.height > room ? r.top - top : r.top - top - (room - r.height) / 2;
        window.scrollTo({ top: Math.max(0, window.scrollY + y), behavior: "smooth" });
      }
      raf = requestAnimationFrame(track);
    };
    look();
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      setBox(null);
    };
  }, [step, here]);

  if (!tour || !step) return null;

  const last = n === tour.steps.length - 1;
  const go = (to: number) => {
    const next = tour.steps[to];
    if (!next) return;
    goToStep(to);
    if (next.path && navigate && next.path.split("?")[0] !== pathname) navigate(next.path);
  };
  const finish = () => {
    endTour();
    onFinish?.();
  };

  return (
    <>
      {here && box && (
        <div
          aria-hidden
          data-tour-ui
          className="pointer-events-none fixed z-[85] rounded-[18px] ring-2 ring-white transition-all duration-300 ease-out"
          style={{ top: box.top - PAD, left: box.left - PAD, width: box.width + PAD * 2, height: box.height + PAD * 2, boxShadow: "0 0 0 9999px rgba(11,12,14,0.42)" }}
        />
      )}
      <TourCard
        ref={card}
        tourTitle={tour.title}
        n={n}
        total={tour.steps.length}
        title={step.title}
        body={step.body}
        onEnd={endTour}
        onBack={n > 0 ? () => go(n - 1) : undefined}
        onNext={() => (last ? finish() : go(n + 1))}
        last={last}
        away={!here && !!step.path && !!navigate ? () => navigate(step.path!) : undefined}
        className="fixed inset-x-3 z-[90] animate-rise sm:inset-x-auto sm:right-5 sm:w-[380px]"
        style={{ bottom: "calc(var(--sx-tabs) + 12px + env(safe-area-inset-bottom))" }}
      />
    </>
  );
}

/** The step card on its own (the tour uses it; the guide shows it as a preview) */
export function TourCard({
  ref,
  tourTitle,
  n,
  total,
  title,
  body,
  onEnd,
  onBack,
  onNext,
  last,
  away,
  className,
  style,
}: {
  ref?: Ref<HTMLDivElement>;
  tourTitle: string;
  n: number;
  total: number;
  title: string;
  body: string;
  onEnd?: () => void;
  onBack?: () => void;
  onNext?: () => void;
  last?: boolean;
  /** Set when the reader has left the step's page: the card offers the way back */
  away?: () => void;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      ref={ref}
      role="dialog"
      aria-label={`Tour: ${tourTitle}`}
      data-tour-ui
      className={cn("rounded-sheet bg-inverse p-4 text-white shadow-[0_24px_60px_-20px_rgba(0,0,0,0.6)] ring-1 ring-white/10 sm:p-5", className)}
      style={style}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-caption font-medium text-white/60">
          <Compass size={14} aria-hidden /> {tourTitle} · <span className="num">{n + 1} of {total}</span>
        </p>
        <button type="button" onClick={onEnd} aria-label="End the tour" className="-mr-1.5 flex size-10 items-center justify-center rounded-full text-white/60 hover:bg-white/10 hover:text-white sm:size-8">
          <X size={16} />
        </button>
      </div>
      <div className="mt-2 flex gap-1" aria-hidden>
        {Array.from({ length: total }, (_, k) => (
          <span key={k} className={`h-1 flex-1 rounded-full transition-colors ${k <= n ? "bg-white" : "bg-white/15"}`} />
        ))}
      </div>
      <p className="mt-3 text-lead font-semibold">{title}</p>
      <p className="mt-1 text-ui text-white/75">{body}</p>
      <div className="mt-4 flex items-center gap-2">
        {away ? (
          <button type="button" onClick={away} className="tap flex h-10 flex-1 items-center justify-center gap-2 rounded-full bg-white text-ui font-semibold text-ink">
            Back to this step <ArrowRight size={15} aria-hidden />
          </button>
        ) : (
          <>
            {onBack && (
              <button type="button" onClick={onBack} className="flex h-10 items-center gap-1.5 rounded-full px-3 text-ui font-medium text-white/80 hover:bg-white/10">
                <ArrowLeft size={15} aria-hidden /> Back
              </button>
            )}
            <button type="button" onClick={onNext} className="tap ml-auto flex h-10 items-center gap-2 rounded-full bg-white px-5 text-ui font-semibold text-ink">
              {last ? "Finish" : "Next"} {!last && <ArrowRight size={15} aria-hidden />}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
