"use client";
// The app frame: a sidebar from 1024 px (light, or ink so an operator's workspace never looks like a customer's
// screen), a quiet top bar, and on smaller screens a menu drawer and/or bottom tabs. Navigation is passed in: pass
// `onNavigate` for in-page switching, or `href` on each item for real routes. The kit never imports a router.
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Menu, X } from "lucide-react";
import { cn } from "../lib/cn";
import { TurnMark } from "../demo/TurnMark";

export type NavItem = { id: string; label: string; icon: LucideIcon; href?: string; badge?: number; tour?: string };
export type NavGroup = { group?: string; items: NavItem[] };

type Shell = {
  product: string;
  /** The line under the product name: "A sample clinic" */
  workspace?: string;
  /** Replaces our Turn mark (e.g. a client's real logo file, as an <img>) */
  logo?: ReactNode;
  nav: NavGroup[];
  current: string;
  onNavigate?: (id: string) => void;
  /** Ids of up to 5 nav items to show as bottom tabs below 1024 px */
  tabs?: string[];
  tone?: "light" | "ink";
  /** Left side of the top bar: a breadcrumb or the screen's name */
  title?: ReactNode;
  /** Right side of the top bar: search, notifications, the user */
  actions?: ReactNode;
  /** Bottom of the sidebar: usually a <SampleNote /> */
  sidebarFooter?: ReactNode;
  /** Content width: "wide" for dense tables, "narrow" for phone-first screens */
  width?: "wide" | "default" | "narrow";
  children: ReactNode;
};

function NavLink({ item, on, tone, onPick }: { item: NavItem; on: boolean; tone: "light" | "ink"; onPick: (it: NavItem) => void }) {
  const Icon = item.icon;
  const cls = cn(
    "group relative flex h-9 w-full items-center gap-2.5 rounded-[10px] px-2.5 text-ui transition-colors",
    tone === "ink"
      ? on ? "bg-white/[0.09] font-medium text-white" : "text-white/65 hover:bg-white/[0.05] hover:text-white"
      : on ? "bg-accent-soft font-medium text-accent-deep" : "text-body hover:bg-sand hover:text-ink",
  );
  const inner = (
    <>
      {on && tone === "ink" && <span aria-hidden className="absolute -left-3 top-2 bottom-2 w-[3px] rounded-r-full bg-white" />}
      <Icon size={17} aria-hidden className={cn("shrink-0", tone === "ink" ? (on ? "text-white" : "text-white/55 group-hover:text-white") : on ? "text-accent-deep" : "text-muted group-hover:text-ink")} />
      <span className="min-w-0 flex-1 truncate text-left">{item.label}</span>
      {!!item.badge && (
        <span className={cn("num rounded-full px-1.5 text-micro font-semibold", tone === "ink" ? "bg-white text-ink" : "bg-ink text-white")}>{item.badge}</span>
      )}
    </>
  );
  return item.href ? (
    <a href={item.href} aria-current={on ? "page" : undefined} className={cls} data-tour={item.tour}>{inner}</a>
  ) : (
    <button type="button" onClick={() => onPick(item)} aria-current={on ? "page" : undefined} className={cls} data-tour={item.tour}>{inner}</button>
  );
}

function SidebarBody({ product, workspace, logo, nav, current, tone, onPick, footer }: { product: string; workspace?: string; logo?: ReactNode; nav: NavGroup[]; current: string; tone: "light" | "ink"; onPick: (it: NavItem) => void; footer?: ReactNode }) {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex items-center gap-3 px-5 pb-5 pt-5">
        <span className={cn("flex h-[22px] shrink-0 items-center", tone === "ink" ? "text-white" : "text-accent")}>{logo ?? <TurnMark size={22} />}</span>
        <span className="min-w-0 leading-tight">
          <span className={cn("block truncate text-ui font-semibold tracking-[-0.01em]", tone === "ink" ? "text-white" : "text-ink")}>{product}</span>
          {workspace && <span className={cn("block truncate text-caption", tone === "ink" ? "text-white/55" : "text-muted")}>{workspace}</span>}
        </span>
      </div>
      <nav aria-label="Main" className="min-h-0 flex-1 overflow-y-auto px-3 pb-4">
        {nav.map((g, i) => (
          <div key={i} className={cn(i > 0 && "mt-5")}>
            {g.group && <p className={cn("mb-1.5 px-2.5 text-micro font-medium uppercase tracking-[0.1em]", tone === "ink" ? "text-white/40" : "text-muted")}>{g.group}</p>}
            <ul className="grid gap-0.5">
              {g.items.map((it) => (
                <li key={it.id}>
                  <NavLink item={it} on={it.id === current} tone={tone} onPick={onPick} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      {footer && <div className={cn("border-t px-5 py-4", tone === "ink" ? "border-white/10" : "border-line")}>{footer}</div>}
    </div>
  );
}

export function AppShell({ product, workspace, logo, nav, current, onNavigate, tabs, tone = "light", title, actions, sidebarFooter, width = "default", children }: Shell) {
  const [drawer, setDrawer] = useState(false);
  const dlg = useRef<HTMLDialogElement>(null);
  const all = nav.flatMap((g) => g.items);
  const tabItems = (tabs ?? []).map((id) => all.find((it) => it.id === id)).filter((x): x is NavItem => !!x).slice(0, 5);
  // Phones get the menu button unless the tabs already cover every destination
  const needsMenu = tabItems.length < all.length;
  const pick = (it: NavItem) => {
    setDrawer(false);
    onNavigate?.(it.id);
  };

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (drawer && !d.open) d.showModal();
    if (!drawer && d.open) d.close();
  }, [drawer]);

  const maxW = width === "wide" ? "max-w-[1440px]" : width === "narrow" ? "max-w-[760px]" : "max-w-[1200px]";

  return (
    <div className="min-h-[calc(100dvh-var(--sx-bar))] lg:pl-[var(--sx-sidebar)]">
      {/* Sidebar, 1024 px and up */}
      <aside
        aria-label={`${product} navigation`}
        className={cn("fixed bottom-0 left-0 z-30 hidden w-[var(--sx-sidebar)] lg:block", tone === "ink" ? "bg-inverse" : "border-r border-line bg-surface")}
        style={{ top: "var(--sx-bar)" }}
      >
        <SidebarBody product={product} workspace={workspace} logo={logo} nav={nav} current={current} tone={tone} onPick={pick} footer={sidebarFooter} />
      </aside>

      {/* Top bar */}
      <header className="sticky z-20 border-b border-line bg-canvas/85 backdrop-blur-md" style={{ top: "var(--sx-bar)" }}>
        <div className={cn("mx-auto flex h-14 items-center gap-3 px-4 sm:px-6 lg:px-8", maxW)}>
          {needsMenu && (
            <button type="button" onClick={() => setDrawer(true)} aria-label="Open the menu" className="-ml-1.5 flex size-10 items-center justify-center rounded-full text-ink hover:bg-sand lg:hidden">
              <Menu size={20} />
            </button>
          )}
          <span className={cn("flex items-center gap-2 lg:hidden", needsMenu && "hidden min-[420px]:flex")}>
            <span className="text-accent">{logo ?? <TurnMark size={18} />}</span>
          </span>
          <div className="min-w-0 flex-1 truncate text-ui text-body">{title}</div>
          {actions && <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">{actions}</div>}
        </div>
      </header>

      <main id="main" className={cn("mx-auto px-4 pb-10 pt-6 sm:px-6 lg:px-8 lg:pt-8", maxW)} style={{ paddingBottom: "calc(var(--sx-tabs) + 96px)" }}>
        {children}
      </main>

      {/* Bottom tabs, below 1024 px */}
      {tabItems.length > 0 && (
        <nav
          aria-label="Tabs"
          data-sx-tabs
          className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
        >
          <ul className="mx-auto flex h-16 max-w-xl items-stretch">
            {tabItems.map((it) => {
              const on = it.id === current;
              const Icon = it.icon;
              const cls = cn("relative flex h-full w-full flex-col items-center justify-center gap-1 text-micro font-medium transition-colors", on ? "text-accent-text" : "text-muted hover:text-ink");
              const inner = (
                <>
                  <span className="relative">
                    <Icon size={21} strokeWidth={on ? 2.25 : 1.9} aria-hidden />
                    {!!it.badge && <span className="num absolute -right-2.5 -top-1.5 min-w-4 rounded-full bg-ink px-1 text-center text-[10px] font-semibold leading-4 text-white">{it.badge}</span>}
                  </span>
                  {it.label}
                </>
              );
              return (
                <li key={it.id} className="flex-1">
                  {it.href ? (
                    <a href={it.href} aria-current={on ? "page" : undefined} className={cls} data-tour={it.tour}>{inner}</a>
                  ) : (
                    <button type="button" onClick={() => pick(it)} aria-current={on ? "page" : undefined} className={cls} data-tour={it.tour}>{inner}</button>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      )}

      {/* Menu drawer, below 1024 px */}
      <dialog
        ref={dlg}
        onClose={() => setDrawer(false)}
        onClick={(e) => e.target === e.currentTarget && setDrawer(false)}
        aria-label="Menu"
        className="fixed inset-0 m-0 h-[100dvh] max-h-none w-screen max-w-none border-0 bg-[rgba(11,12,14,0.42)] p-0 open:block lg:hidden"
      >
        <div className={cn("absolute bottom-0 left-0 flex w-[min(300px,86vw)] flex-col animate-[sx-drawer_320ms_var(--sx-ease-out)_both] shadow-float", tone === "ink" ? "bg-inverse" : "bg-surface")} style={{ top: "var(--sx-bar)" }}>
          <button type="button" onClick={() => setDrawer(false)} aria-label="Close the menu" className={cn("absolute right-3 top-4 z-10 flex size-9 items-center justify-center rounded-full", tone === "ink" ? "text-white/70 hover:bg-white/10" : "text-muted hover:bg-sand")}>
            <X size={18} />
          </button>
          <SidebarBody product={product} workspace={workspace} logo={logo} nav={nav} current={current} tone={tone} onPick={pick} footer={sidebarFooter} />
        </div>
      </dialog>
    </div>
  );
}

/** A round icon button for the top bar, with an optional count */
export function TopBarButton({ icon, label, count, onClick }: { icon: ReactNode; label: string; count?: number; onClick?: () => void }) {
  return (
    <button type="button" onClick={onClick} aria-label={count ? `${label}, ${count} new` : label} className="relative flex size-11 items-center justify-center rounded-full bg-surface text-body ring-1 ring-line sm:size-10 transition-colors hover:text-ink hover:ring-line-strong">
      {icon}
      {!!count && <span className="num absolute -right-0.5 -top-0.5 min-w-[18px] rounded-full bg-ink px-1 text-center text-[10px] font-semibold leading-[18px] text-white ring-2 ring-canvas">{count}</span>}
    </button>
  );
}
