"use client";
// The frame for help centres, guides and API references. A top bar with search; the page list on the left from
// 1024 px (a menu drawer below it); the page in a reading column of about 68 characters; and "On this page" on the
// right from 1280 px, following the reader as they scroll (a collapsible list above the page below 1280 px).
// Breadcrumbs, previous and next pages and the feedback question are filled in from the page list unless you pass
// your own. Navigation is passed in, as with AppShell: `href`s for real links, `onNavigate` for a router, or both.
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { cn } from "../lib/cn";
import { TurnMark } from "../demo/TurnMark";
import { DocSearch, type DocSearchItem } from "./DocSearch";
import { Breadcrumbs, Feedback, PrevNext, type DocsLink } from "./DocsNav";

export type DocsPage = { slug: string; title: string; href?: string; /** A short word beside it in the menu: "New", "Beta" */ badge?: string; excerpt?: string; keywords?: string };
export type DocsNavGroup = { group?: string; pages: DocsPage[] };
export type TocItem = { id: string; title: string; level: 2 | 3 };

const BARS = "calc(var(--sx-bar) + 56px)";

function OnThisPage({ items, active, onPick }: { items: TocItem[]; active?: string; onPick?: () => void }) {
  return (
    <ul className="grid border-l border-line">
      {items.map((t) => (
        <li key={t.id}>
          <a
            href={`#${t.id}`}
            onClick={onPick}
            aria-current={t.id === active ? "location" : undefined}
            className={cn(
              "-ml-px flex min-h-11 items-center border-l-2 py-1.5 pr-2 text-small leading-snug transition-colors xl:block xl:min-h-0",
              t.level === 3 ? "pl-6" : "pl-4",
              t.id === active ? "border-accent-line font-medium text-ink" : "border-transparent text-muted hover:text-ink",
            )}
          >
            {t.title}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function DocsShell({
  product,
  section = "Help centre",
  logo,
  homeHref,
  nav,
  current,
  onNavigate,
  actions,
  breadcrumbs,
  prev,
  next,
  toc = "auto",
  search = true,
  searchPlaceholder,
  feedback = true,
  updated,
  sidebarFooter,
  children,
}: {
  product: string;
  /** What this set of pages is: "Help centre", "API reference", "Guide" */
  section?: string;
  /** Replaces our Turn mark (a client's real logo file only) */
  logo?: ReactNode;
  homeHref?: string;
  nav: DocsNavGroup[];
  /** The current page's slug */
  current: string;
  onNavigate?: (slug: string) => void;
  /** Right of the top bar: "Back to the app", a sign-in */
  actions?: ReactNode;
  /** Defaults to section › group */
  breadcrumbs?: DocsLink[] | false;
  /** Default to the pages before and after this one in the menu */
  prev?: DocsLink | false;
  next?: DocsLink | false;
  /** "auto" lists the page's h2 and h3 headings that have ids */
  toc?: "auto" | TocItem[] | false;
  search?: boolean;
  searchPlaceholder?: string;
  feedback?: boolean | ReactNode;
  /** "6 Dec 2026": shown at the end of the page */
  updated?: ReactNode;
  /** Bottom of the menu: usually a <SampleNote /> */
  sidebarFooter?: ReactNode;
  children: ReactNode;
}) {
  const [drawer, setDrawer] = useState(false);
  const [items, setItems] = useState<TocItem[]>(Array.isArray(toc) ? toc : []);
  const [active, setActive] = useState<string>();
  const dlg = useRef<HTMLDialogElement>(null);
  const article = useRef<HTMLDivElement>(null);
  const details = useRef<HTMLDetailsElement>(null);

  const pages = nav.flatMap((g) => g.pages.map((p) => ({ ...p, group: g.group })));
  const at = pages.findIndex((p) => p.slug === current);
  const page = pages[at];
  const linkTo = (p?: (typeof pages)[number]): DocsLink | undefined =>
    p && { label: p.title, href: p.href, onClick: onNavigate ? () => onNavigate(p.slug) : undefined };
  const crumbs =
    breadcrumbs === false
      ? null
      : breadcrumbs ?? [{ label: section, href: homeHref, onClick: homeHref ? undefined : pages[0] && onNavigate ? () => onNavigate(pages[0]!.slug) : undefined }, ...(page?.group ? [{ label: page.group }] : [])];
  const before = prev === false ? undefined : prev ?? linkTo(pages[at - 1]);
  const after = next === false ? undefined : next ?? linkTo(pages[at + 1]);
  const searchItems: DocSearchItem[] = pages.map((p) => ({ id: p.slug, title: p.title, group: p.group, excerpt: p.excerpt, keywords: p.keywords, href: p.href }));

  // The page's headings, read from the page itself after each navigation
  useEffect(() => {
    if (Array.isArray(toc)) return setItems(toc);
    if (toc === false || !article.current) return setItems([]);
    const found = [...article.current.querySelectorAll<HTMLElement>("h2[id], h3[id]")]
      .filter((h) => h.dataset.toc !== "false")
      .map((h) => ({ id: h.id, title: h.dataset.tocTitle || (h.textContent ?? "").trim(), level: (h.tagName === "H3" ? 3 : 2) as 2 | 3 }));
    setItems(found);
    if (details.current) details.current.open = false;
  }, [current, toc]);

  // Scroll-spy: the last heading above the reading line is the current one
  useEffect(() => {
    if (!items.length) return;
    let raf = 0;
    const spy = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const bar = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--sx-bar")) || 0;
        // The page's scroll-padding (bar + 72) plus a heading's 24 px scroll margin, and a little more
        const line = bar + 72 + 24 + 16;
        let cur = items[0]!.id;
        for (const it of items) {
          const el = document.getElementById(it.id);
          if (el && el.getBoundingClientRect().top - line <= 0) cur = it.id;
        }
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = items[items.length - 1]!.id;
        setActive(cur);
      });
    };
    spy();
    window.addEventListener("scroll", spy, { passive: true });
    window.addEventListener("resize", spy);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", spy);
      window.removeEventListener("resize", spy);
    };
  }, [items]);

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (drawer && !d.open) d.showModal();
    if (!drawer && d.open) d.close();
  }, [drawer]);

  const go = (p: DocsPage) => (e: MouseEvent) => {
    setDrawer(false);
    if (!onNavigate) return;
    if (p.href && (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)) return;
    e.preventDefault();
    onNavigate(p.slug);
  };

  const menu = (
    <nav aria-label={`${section} pages`} className="px-3 pb-6">
      {nav.map((g, i) => (
        <div key={i} className={cn(i > 0 && "mt-6")}>
          {g.group && <p className="mb-1.5 px-2.5 text-micro font-medium uppercase tracking-[0.1em] text-muted">{g.group}</p>}
          <ul className="grid gap-0.5">
            {g.pages.map((p) => {
              const on = p.slug === current;
              return (
                <li key={p.slug}>
                  <a
                    href={p.href ?? `#${p.slug}`}
                    onClick={go(p)}
                    aria-current={on ? "page" : undefined}
                    className={cn(
                      "flex min-h-11 items-center gap-2 rounded-[10px] px-2.5 py-1.5 text-ui leading-snug transition-colors lg:min-h-9",
                      on ? "bg-accent-soft font-medium text-accent-deep" : "text-body hover:bg-sand hover:text-ink",
                    )}
                  >
                    <span className="min-w-0 flex-1">{p.title}</span>
                    {p.badge && <span className="shrink-0 rounded-full bg-ink px-1.5 text-[10px] font-semibold leading-4 text-white">{p.badge}</span>}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );

  const brand = (
    <a
      href={homeHref ?? pages[0]?.href ?? "#"}
      onClick={pages[0] && !homeHref ? go(pages[0]) : undefined}
      className="flex min-h-11 min-w-0 items-center gap-2.5 rounded-[8px]"
    >
      <span className="flex h-5 shrink-0 items-center text-accent">{logo ?? <TurnMark size={20} />}</span>
      <span className="hidden truncate text-ui font-semibold tracking-[-0.01em] text-ink sm:inline">{product}</span>
      <span aria-hidden className="hidden text-line-strong sm:inline">/</span>
      <span className="truncate text-ui text-body">{section}</span>
    </a>
  );

  return (
    <div className="min-h-[calc(100dvh-var(--sx-bar))] bg-surface">
      {/* Top bar */}
      <header className="sticky z-20 border-b border-line bg-surface/90 backdrop-blur-md" style={{ top: "var(--sx-bar)" }}>
        <div className="mx-auto flex h-14 max-w-[1440px] items-center gap-3 px-4 sm:px-6 lg:px-8">
          <button type="button" onClick={() => setDrawer(true)} aria-label="Open the page list" className="-ml-1.5 flex size-11 shrink-0 items-center justify-center rounded-full text-ink hover:bg-sand lg:hidden">
            <Menu size={20} />
          </button>
          <div className="min-w-0 flex-1 lg:w-[232px] lg:flex-none">{brand}</div>
          <div className="flex min-w-0 items-center justify-end gap-2 sm:flex-1 lg:justify-between">
            {search && (
              <div data-tour="docs-search" className="flex min-w-0 sm:w-full sm:max-w-[300px]">
                <DocSearch items={searchItems} placeholder={searchPlaceholder ?? `Search the ${section.toLowerCase()}`} onSelect={(it) => (onNavigate ? onNavigate(it.id) : it.href && (location.href = it.href))} />
              </div>
            )}
            {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1440px] lg:grid lg:grid-cols-[264px_minmax(0,1fr)] xl:grid-cols-[264px_minmax(0,1fr)_248px]">
        {/* Page list, 1024 px and up */}
        <aside className="sticky hidden flex-col self-start border-r border-line lg:flex" style={{ top: BARS, height: `calc(100dvh - ${BARS})` }}>
          <div className="min-h-0 flex-1 overflow-y-auto pt-7">{menu}</div>
          {sidebarFooter && <div className="border-t border-line px-5 py-4">{sidebarFooter}</div>}
        </aside>

        <main id="main" className="min-w-0 px-4 pt-6 sm:px-8 lg:px-12 lg:pt-10" style={{ paddingBottom: "calc(var(--sx-tabs) + 96px)" }}>
          <div className="mx-auto max-w-[68ch] text-read">
            {crumbs && <Breadcrumbs items={crumbs} className="mb-5" />}
            {items.length > 1 && (
              <details ref={details} className="group/toc mb-7 rounded-tile ring-1 ring-line xl:hidden">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 px-4 text-small font-medium text-ink [&::-webkit-details-marker]:hidden">
                  On this page
                  <ChevronDown size={16} aria-hidden className="text-muted transition-transform duration-200 group-open/toc:rotate-180" />
                </summary>
                <div className="border-t border-line px-4 py-3">
                  <OnThisPage items={items} active={active} onPick={() => details.current && (details.current.open = false)} />
                </div>
              </details>
            )}
            <div ref={article}>{children}</div>
            {feedback && <div className="mt-14">{feedback === true ? <Feedback key={current} /> : feedback}</div>}
            {(before || after) && <PrevNext prev={before} next={after} className="mt-8" />}
            {updated && <p className="num mt-8 text-caption text-muted">Last updated {updated}</p>}
          </div>
        </main>

        {/* On this page, 1280 px and up */}
        <aside className="sticky hidden self-start overflow-y-auto pb-10 pr-6 pt-10 xl:block" style={{ top: BARS, maxHeight: `calc(100dvh - ${BARS})` }} aria-label="On this page">
          {items.length > 0 && (
            <>
              <p className="mb-3 text-micro font-medium uppercase tracking-[0.1em] text-muted">On this page</p>
              <OnThisPage items={items} active={active} />
            </>
          )}
        </aside>
      </div>

      {/* Page list, below 1024 px */}
      <dialog
        ref={dlg}
        onClose={() => setDrawer(false)}
        onClick={(e) => e.target === e.currentTarget && setDrawer(false)}
        aria-label="Pages"
        className="fixed inset-0 m-0 h-[100dvh] max-h-none w-screen max-w-none border-0 bg-[rgba(11,12,14,0.42)] p-0 open:block lg:hidden"
      >
        <div className="absolute bottom-0 left-0 flex w-[min(300px,86vw)] flex-col bg-surface shadow-float animate-[sx-drawer_320ms_var(--sx-ease-out)_both]" style={{ top: "var(--sx-bar)" }}>
          <div className="flex h-14 shrink-0 items-center justify-between gap-2 border-b border-line pl-5 pr-2">
            {brand}
            <button type="button" onClick={() => setDrawer(false)} aria-label="Close the page list" className="flex size-11 shrink-0 items-center justify-center rounded-full text-muted hover:bg-sand">
              <X size={18} />
            </button>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto pt-5">{menu}</div>
          {sidebarFooter && <div className="border-t border-line px-5 py-4">{sidebarFooter}</div>}
        </div>
      </dialog>
    </div>
  );
}
