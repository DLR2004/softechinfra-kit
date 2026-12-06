// Keys a reader presses: <Kbd>Esc</Kbd>, or a combination with <Kbd keys={["Ctrl", "K"]} />. Name keys as they're
// printed on the keyboard; for shortcuts that differ by system, show both ("⌘ K on a Mac, Ctrl K elsewhere").
import { Fragment, type ReactNode } from "react";
import { cn } from "../lib/cn";

const key =
  "inline-flex h-[1.6em] min-w-[1.6em] items-center justify-center rounded-[5px] bg-surface px-[0.4em] align-[0.08em] font-sans text-[0.8em] font-medium leading-none text-ink ring-1 ring-line-strong shadow-[0_1px_0_0_var(--sx-line-strong)]";

export function Kbd({ children, keys, sep = "+", className }: { children?: ReactNode; keys?: string[]; /** Between keys; "" for none (⌘K) */ sep?: string; className?: string }) {
  if (!keys) return <kbd className={cn(key, className)}>{children}</kbd>;
  return (
    <kbd className={cn("inline-flex items-center gap-[0.25em] align-[0.08em]", className)}>
      {keys.map((k, i) => (
        <Fragment key={`${k}-${i}`}>
          {i > 0 && sep && <span aria-hidden className="text-[0.8em] text-muted">{sep}</span>}
          <kbd className={key}>{k}</kbd>
        </Fragment>
      ))}
    </kbd>
  );
}
