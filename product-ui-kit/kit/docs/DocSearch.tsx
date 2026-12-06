"use client";
// Search the docs: a field-like button in the top bar (an icon on phones) and a dialog that opens with it, with
// ⌘ K / Ctrl K, or with / when nobody is typing. Type to filter the pages, move with the arrow keys, open with Enter,
// close with Escape. It searches the page list it's given (titles, groups, excerpts, keywords); a real help centre
// can pass the results of its own search instead. openDocSearch() opens it from anywhere (a tour, demo controls).
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { CornerDownLeft, FileText, Search, SearchX } from "lucide-react";
import { cn } from "../lib/cn";
import { Kbd } from "./Kbd";

export type DocSearchItem = { id: string; title: string; group?: string; excerpt?: string; keywords?: string; href?: string };

const openers = new Set<() => void>();
export function openDocSearch() {
  openers.forEach((fn) => fn());
}

function rank(items: DocSearchItem[], q: string) {
  const s = q.trim().toLowerCase();
  if (!s) return items;
  const score = (it: DocSearchItem) => {
    const t = it.title.toLowerCase();
    if (t.startsWith(s)) return 0;
    if (t.includes(s)) return 1;
    if (`${it.group ?? ""} ${it.keywords ?? ""}`.toLowerCase().includes(s)) return 2;
    if ((it.excerpt ?? "").toLowerCase().includes(s)) return 3;
    return 9;
  };
  return items.map((it) => [score(it), it] as const).filter(([n]) => n < 9).sort((a, b) => a[0] - b[0]).map(([, it]) => it);
}

function Marked({ text, q }: { text: string; q: string }) {
  const i = q.trim() ? text.toLowerCase().indexOf(q.trim().toLowerCase()) : -1;
  if (i < 0) return <>{text}</>;
  const n = q.trim().length;
  return (
    <>
      {text.slice(0, i)}
      <mark className="rounded-[3px] bg-accent-soft text-accent-deep">{text.slice(i, i + n)}</mark>
      {text.slice(i + n)}
    </>
  );
}

export function DocSearch({ items, onSelect, placeholder = "Search the docs", className }: { items: DocSearchItem[]; onSelect: (item: DocSearchItem) => void; placeholder?: string; className?: string }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const [mod, setMod] = useState("Ctrl");
  const dlg = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const uid = useId();
  const results = useMemo(() => rank(items, q).slice(0, 8), [items, q]);

  useEffect(() => {
    setMod(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent) ? "⌘" : "Ctrl");
    const show = () => setOpen(true);
    openers.add(show);
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement)?.closest?.("input, textarea, select, [contenteditable='true']");
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
      } else if (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      openers.delete(show);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      setQ("");
      setActive(0);
      requestAnimationFrame(() => input.current?.focus());
    }
    if (!open && d.open) d.close();
  }, [open]);

  useEffect(() => setActive(0), [q]);
  useEffect(() => {
    if (open) document.getElementById(`${uid}-o${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active, open, uid]);

  const choose = (it?: DocSearchItem) => {
    if (!it) return;
    setOpen(false);
    onSelect(it);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={placeholder}
        aria-keyshortcuts="Control+K Meta+K /"
        className={cn("hidden h-10 w-full min-w-0 max-w-[300px] items-center gap-2.5 rounded-full bg-canvas pl-3.5 pr-2 text-small text-muted ring-1 ring-line transition-colors hover:text-body hover:ring-line-strong sm:flex", className)}
      >
        <Search size={15} aria-hidden className="shrink-0" />
        <span className="min-w-0 flex-1 truncate text-left">
          <span className="lg:hidden">Search</span>
          <span className="hidden lg:inline">{placeholder}</span>
        </span>
        <Kbd keys={[mod, "K"]} sep="" className="shrink-0 text-[13px]" />
      </button>
      <button type="button" onClick={() => setOpen(true)} aria-label={placeholder} className="flex size-11 shrink-0 items-center justify-center rounded-full bg-surface text-body ring-1 ring-line hover:text-ink sm:hidden">
        <Search size={18} aria-hidden />
      </button>

      <dialog
        ref={dlg}
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === e.currentTarget && setOpen(false)}
        aria-label="Search"
        className="fixed inset-x-0 bottom-auto top-[max(10vh,56px)] mx-auto my-0 w-[min(620px,calc(100vw-24px))] max-w-none overflow-hidden rounded-sheet bg-surface p-0 shadow-float ring-1 ring-line backdrop:bg-[rgba(11,12,14,0.42)] open:animate-[sx-fade_200ms_var(--sx-ease-out)_both]"
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search size={18} aria-hidden className="shrink-0 text-muted" />
          <input
            ref={input}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") (e.preventDefault(), setActive((a) => Math.min(a + 1, results.length - 1)));
              else if (e.key === "ArrowUp") (e.preventDefault(), setActive((a) => Math.max(a - 1, 0)));
              else if (e.key === "Enter") (e.preventDefault(), choose(results[active]));
            }}
            role="combobox"
            aria-expanded="true"
            aria-controls={`${uid}-list`}
            aria-activedescendant={results.length ? `${uid}-o${active}` : undefined}
            aria-autocomplete="list"
            aria-label={placeholder}
            placeholder={placeholder}
            spellCheck={false}
            autoComplete="off"
            className="h-14 min-w-0 flex-1 bg-transparent text-read text-ink outline-none placeholder:text-muted"
          />
          <button type="button" onClick={() => setOpen(false)} className="shrink-0 rounded-full px-2 py-2 text-caption text-muted hover:text-ink">
            <span className="hidden sm:inline"><Kbd>Esc</Kbd></span>
            <span className="sm:hidden">Close</span>
          </button>
        </div>

        <div className="max-h-[min(56vh,440px)] overflow-y-auto overscroll-contain p-2">
          {results.length ? (
            <>
              <p className="px-3 pb-1.5 pt-2 text-micro font-medium uppercase tracking-[0.1em] text-muted">{q.trim() ? `${results.length} ${results.length === 1 ? "page" : "pages"}` : "Pages"}</p>
              <ul role="listbox" id={`${uid}-list`} aria-label="Pages">
                {results.map((it, i) => (
                  <li
                    key={it.id}
                    id={`${uid}-o${i}`}
                    role="option"
                    aria-selected={i === active}
                    onMouseMove={() => setActive(i)}
                    onClick={() => choose(it)}
                    className="flex min-h-12 cursor-pointer items-center gap-3 rounded-tile px-3 py-2.5 aria-selected:bg-accent-tint"
                  >
                    <FileText size={16} aria-hidden className={cn("shrink-0", i === active ? "text-accent-text" : "text-muted")} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-ui font-medium text-ink"><Marked text={it.title} q={q} /></span>
                      {it.excerpt && <span className="block truncate text-small text-muted">{it.excerpt}</span>}
                    </span>
                    {it.group && <span className="hidden shrink-0 text-caption text-muted sm:block">{it.group}</span>}
                    {i === active && <CornerDownLeft size={14} aria-hidden className="hidden shrink-0 text-muted sm:block" />}
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <div className="flex flex-col items-center px-6 py-10 text-center">
              <SearchX size={22} aria-hidden className="text-muted" />
              <p className="mt-3 text-read font-semibold text-ink">No pages match “{q.trim()}”</p>
              <p className="mt-1 text-ui text-body">Try a shorter word, or browse the menu.</p>
            </div>
          )}
        </div>

        <div className="hidden items-center gap-4 border-t border-line bg-canvas px-4 py-2.5 text-caption text-muted sm:flex">
          <span className="flex items-center gap-1.5"><Kbd>↑</Kbd><Kbd>↓</Kbd> to move</span>
          <span className="flex items-center gap-1.5"><Kbd>Enter</Kbd> to open</span>
          <span className="flex items-center gap-1.5"><Kbd>Esc</Kbd> to close</span>
        </div>
      </dialog>
    </>
  );
}
