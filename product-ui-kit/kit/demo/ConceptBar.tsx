"use client";
// The demo bar: says what this is on every screen ("Demo by Softechinfra, configured for <client>"), always. Our own
// people (internal) also get the role switch and the demo controls in it; a client exploring alone gets the label only.
import type { ReactNode } from "react";
import { TurnMark } from "./TurnMark";
import { cn } from "../lib/cn";

export function ConceptBar({
  product,
  client,
  note = "sample data, labelled where shown",
  href,
  internal = false,
  roles,
  role,
  onRole,
  controls,
  preview = false,
}: {
  product: string;
  /** Who it's configured for, as you'd say it: "a sample clinic", "Harbour Pharmacy" */
  client: string;
  /** What's sample, in a few words */
  note?: string;
  /** Where the product name goes (the demo's cover) */
  href?: string;
  /** Show the presenter's tools: only for Softechinfra's own logins */
  internal?: boolean;
  /** "View as" options, e.g. [{ id: "desk", label: "Front desk" }, { id: "doctor", label: "Doctor" }] */
  roles?: { id: string; label: string }[];
  role?: string;
  onRole?: (id: string) => void;
  /** Usually <DemoControls /> */
  controls?: ReactNode;
  /** Not sticky and takes no room from the page: for showing the bar inside a guide */
  preview?: boolean;
}) {
  const name = (
    <>
      <TurnMark size={16} className="shrink-0 text-white" />
      <span className="hidden shrink-0 text-small font-semibold tracking-[-0.01em] sm:inline">{product}</span>
    </>
  );
  return (
    <div data-sx-bar={preview ? undefined : ""} role="region" aria-label="About this demo" className={cn("bg-inverse text-white", preview ? "relative" : "sticky top-0 z-[60]")}>
      <div className="mx-auto flex h-10 max-w-[1600px] items-center gap-2.5 px-3 sm:gap-3 sm:px-5">
        {href ? (
          <a href={href} className="flex shrink-0 items-center gap-2 rounded-[6px]" aria-label={`${product}: start`}>
            {name}
          </a>
        ) : (
          <span className="flex shrink-0 items-center gap-2">{name}</span>
        )}
        <span className="min-w-0 flex-1 truncate text-caption text-white/60">
          <span className="hidden lg:inline">Demo by Softechinfra, configured for {client} · {note}</span>
          <span className="hidden sm:inline lg:hidden">Demo by Softechinfra · {note}</span>
          <span className="sm:hidden">Demo · sample data</span>
        </span>
        {internal && (roles?.length || controls) && (
          <div className="flex shrink-0 items-center gap-2">
            {roles && roles.length > 1 && (
              <div role="radiogroup" aria-label="View as" className="flex rounded-full bg-white/[0.08] p-0.5 text-caption">
                {roles.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    role="radio"
                    aria-checked={role === r.id}
                    onClick={() => onRole?.(r.id)}
                    className={cn("whitespace-nowrap rounded-full px-2 py-1 font-medium transition-colors sm:px-3", role === r.id ? "bg-white text-ink" : "text-white/70 hover:text-white")}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            )}
            {controls}
          </div>
        )}
      </div>
    </div>
  );
}
