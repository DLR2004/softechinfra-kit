"use client";
// The AI assistant's shell: a launcher, then a sheet on phones or a floating panel on wider screens (the page is never
// pushed aside). One-tap examples, a thread, typing dots and a composer. Replies come from `reply`: in a demo that's a
// script, and every scripted reply is labelled "Sample reply". Wire a real assistant by making `reply` call it, and
// drop the label for its real answers. With `available={false}` it shows an honest "not switched on here" note.
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { ArrowUp, ChevronDown, MessageCircle, RotateCcw, X } from "lucide-react";
import { createDemoState } from "../lib/demo-state";
import { cn } from "../lib/cn";
import { TurnMark } from "./TurnMark";
import { IconTile } from "../ui/Card";

export type AssistantExample = { icon: LucideIcon; title: string; prompt: string };
export type AssistantReply = { text: string; chips?: string[] };
type Line = { who: "you" | "ai"; text: string; chips?: string[]; sample?: boolean };

const store = createDemoState<{ open: boolean; thread: Line[] }>("assistant", { open: false, thread: [] });

/** Opens the assistant (from a tour step, a button, a search box), optionally asking something straight away */
export function openAssistant(ask?: string) {
  store.set({ open: true });
  if (ask) window.dispatchEvent(new CustomEvent("sx-assistant-ask", { detail: ask }));
}

function Avatar({ size = 30, live }: { size?: number; live?: boolean }) {
  return (
    <span aria-hidden className={cn("flex shrink-0 items-center justify-center rounded-full bg-white/[0.08] text-white ring-1 ring-white/15", live && "animate-live")} style={{ width: size, height: size }}>
      <TurnMark size={Math.round(size * 0.5)} />
    </span>
  );
}

export function AssistantPanel({
  name = "Assistant",
  line = "AI · replies in seconds",
  intro = "Ask in your own words.",
  examples = [],
  reply,
  sample = true,
  available = true,
  poweredBy,
  footnote,
  launcher = { label: "Ask the assistant", line: "In your own words" },
}: {
  name?: string;
  line?: string;
  /** The greeting's second line */
  intro?: string;
  examples?: AssistantExample[];
  reply: (text: string) => AssistantReply | Promise<AssistantReply>;
  /** Label every reply "Sample reply" (on for scripted replies) */
  sample?: boolean;
  available?: boolean;
  /** An optional credit, e.g. the engine behind it. Off by default. */
  poweredBy?: ReactNode;
  /** Under the examples: what's sample here */
  footnote?: ReactNode;
  /** `compact`: an icon-only launcher on phones, for screens with controls along the right edge */
  launcher?: { label: string; line?: string; compact?: boolean };
}) {
  const { open, thread } = store.use();
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [gone, setGone] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);

  const send = async (text: string) => {
    const t = text.trim();
    if (!t || busy) return;
    setInput("");
    store.set((s) => ({ thread: [...s.thread, { who: "you", text: t }] }));
    setBusy(true);
    const started = performance.now();
    let r: AssistantReply;
    try {
      r = await reply(t);
    } catch {
      r = { text: "That didn't go through. Try again in a moment." };
    }
    // A short, human pause, so a scripted reply doesn't look instant and fake
    const wait = Math.max(0, 650 + Math.min(700, r.text.length * 6) - (performance.now() - started));
    await new Promise((res) => setTimeout(res, wait));
    store.set((s) => ({ thread: [...s.thread, { who: "ai", text: r.text, chips: r.chips, sample }] }));
    setBusy(false);
  };

  useEffect(() => {
    const ask = (e: Event) => void send((e as CustomEvent<string>).detail);
    window.addEventListener("sx-assistant-ask", ask);
    return () => window.removeEventListener("sx-assistant-ask", ask);
  });
  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight, behavior: "smooth" });
  }, [thread.length, busy]);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && !document.querySelector("dialog[open]") && store.set({ open: false });
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open]);

  const bottom = "calc(var(--sx-tabs) + 16px + env(safe-area-inset-bottom))";

  if (!available) {
    if (gone) return null;
    return (
      <div role="status" className="fixed inset-x-3 z-[60] flex items-start gap-2.5 rounded-[16px] bg-surface p-3 pr-1.5 shadow-float ring-1 ring-line sm:inset-x-auto sm:right-5 sm:w-[320px]" style={{ bottom }}>
        <IconTile icon={<MessageCircle size={16} />} tone="neutral" size={36} />
        <p className="min-w-0 flex-1 text-small text-body">
          <b className="block font-semibold text-ink">The assistant isn't switched on here</b>
          Everything else in this demo works as usual.
        </p>
        <button type="button" onClick={() => setGone(true)} aria-label="Dismiss" className="flex size-8 shrink-0 items-center justify-center rounded-full text-muted hover:bg-canvas hover:text-ink">
          <X size={14} />
        </button>
      </div>
    );
  }

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => (store.set({ open: true }), setTimeout(() => field.current?.focus(), 50))}
          aria-label={launcher.label}
          data-tour="assistant"
          className={cn("tap fixed right-3 z-[60] flex items-center gap-3 rounded-full bg-inverse py-1.5 pl-1.5 text-left text-white shadow-float ring-1 ring-white/10 transition-transform hover:-translate-y-0.5 sm:right-5 sm:pr-5", launcher.compact ? "pr-1.5" : "pr-5")}
          style={{ bottom }}
        >
          <Avatar size={38} />
          <span className={cn("leading-tight", launcher.compact && "hidden sm:block")}>
            <span className="block text-ui font-semibold">{launcher.label}</span>
            {launcher.line && <span className="hidden text-caption text-white/60 min-[400px]:block">{launcher.line}</span>}
          </span>
        </button>
      )}
      {open && (
        <div
          role="dialog"
          aria-label={name}
          data-tour="assistant-panel"
          className="fixed inset-x-0 bottom-0 top-[calc(var(--sx-bar)+12px)] z-[70] flex animate-sheet-up flex-col overflow-hidden rounded-t-[24px] bg-canvas shadow-[0_-12px_40px_-12px_rgba(18,19,23,0.35)] md:inset-x-auto md:bottom-5 md:right-5 md:top-auto md:h-[min(680px,calc(100dvh-var(--sx-bar)-40px))] md:w-[400px] md:animate-rise md:rounded-[24px] md:shadow-float md:ring-1 md:ring-black/10"
        >
          <header className="flex items-center gap-3 bg-inverse px-4 py-3 text-white">
            <Avatar size={36} />
            <div className="min-w-0 flex-1 leading-tight">
              <p className="truncate text-read font-semibold">{name}</p>
              <p className="truncate text-caption text-white/60">{line}</p>
            </div>
            {thread.length > 0 && (
              <button type="button" onClick={() => store.set({ thread: [] })} disabled={busy} aria-label="Start a new chat" title="New chat" className="flex size-9 items-center justify-center rounded-full text-white/70 hover:bg-white/10 hover:text-white disabled:opacity-30">
                <RotateCcw size={16} />
              </button>
            )}
            <button type="button" onClick={() => store.set({ open: false })} aria-label="Minimise the assistant" title="Minimise" className="flex size-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/15">
              <ChevronDown size={18} />
            </button>
          </header>

          <div ref={list} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4" aria-live="polite">
            {thread.length === 0 ? (
              <div>
                <p className="text-lead font-semibold text-ink">How can I help?</p>
                <p className="mt-1 text-small text-body">{intro}</p>
                {examples.length > 0 && (
                  <div className="mt-4 grid grid-cols-1 gap-2 min-[380px]:grid-cols-2">
                    {examples.map((ex) => {
                      const Icon = ex.icon;
                      return (
                        <button key={ex.title} type="button" onClick={() => void send(ex.prompt)} className="tap flex flex-col items-start gap-2 rounded-[16px] bg-surface p-3 text-left ring-1 ring-line hover:ring-line-strong">
                          <span className="flex items-center gap-2 text-small font-semibold text-ink">
                            <IconTile icon={<Icon size={14} />} size={26} className="rounded-[8px]" /> {ex.title}
                          </span>
                          <span className="text-caption text-body">“{ex.prompt}”</span>
                        </button>
                      );
                    })}
                  </div>
                )}
                {footnote && <p className="mt-4 text-caption text-muted">{footnote}</p>}
              </div>
            ) : (
              <div className="grid gap-3">
                {thread.map((m, i) =>
                  m.who === "you" ? (
                    <p key={i} className="ml-auto max-w-[85%] rounded-[18px] rounded-br-[6px] bg-accent px-4 py-2.5 text-ui text-on-accent">{m.text}</p>
                  ) : (
                    <div key={i} className="max-w-[90%]">
                      <p className="whitespace-pre-line rounded-[18px] rounded-bl-[6px] bg-surface px-4 py-3 text-ui text-ink ring-1 ring-line">{m.text}</p>
                      {m.sample && <p className="mt-1 pl-1 text-micro text-muted">Sample reply, scripted for this demo</p>}
                      {m.chips && m.chips.length > 0 && i === thread.length - 1 && !busy && (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {m.chips.map((c) => (
                            <button key={c} type="button" onClick={() => void send(c)} className="tap rounded-full bg-surface px-3 py-1.5 text-small font-medium text-accent-text ring-1 ring-line hover:ring-line-strong">
                              {c}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ),
                )}
                {busy && (
                  <p className="flex w-fit items-center gap-1 rounded-[18px] rounded-bl-[6px] bg-surface px-4 py-3.5 ring-1 ring-line" aria-label="The assistant is typing">
                    {[0, 1, 2].map((d) => (
                      <span key={d} className="size-1.5 animate-typing rounded-full bg-muted" style={{ animationDelay: `${d * 150}ms` }} />
                    ))}
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="border-t border-line bg-canvas px-3 pb-[max(12px,env(safe-area-inset-bottom))] pt-3">
            <form onSubmit={(e) => (e.preventDefault(), void send(input))} className="flex items-center gap-1.5 rounded-[22px] bg-surface p-1.5 pl-4 ring-1 ring-line focus-within:ring-2 focus-within:ring-accent-text">
              <label className="sr-only" htmlFor="sx-assistant-input">Message the assistant</label>
              <input ref={field} id="sx-assistant-input" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask in your own words" autoComplete="off" className="min-w-0 flex-1 bg-transparent text-read outline-none placeholder:text-muted sm:text-ui" />
              <button type="submit" disabled={busy || !input.trim()} aria-label="Send" className="tap flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent disabled:opacity-35">
                <ArrowUp size={18} />
              </button>
            </form>
            {poweredBy && <div className="mt-2 flex justify-center">{poweredBy}</div>}
          </div>
        </div>
      )}
    </>
  );
}
