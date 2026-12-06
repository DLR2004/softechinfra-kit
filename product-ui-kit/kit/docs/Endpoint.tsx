// API reference parts. Endpoint: the method and path at the top of a reference section, with path parameters picked
// out and a copy button. ParamTable: a parameter list that's a table from 768 px and rows on phones (no sideways
// scrolling), with what's required said in words, not colour.
import type { ReactNode } from "react";
import { cn } from "../lib/cn";
import { CopyButton } from "./CopyButton";

export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export function Endpoint({ method, path, base, className }: { method: HttpMethod; path: string; /** e.g. "https://api.example.com" */ base?: string; className?: string }) {
  const parts = path.split(/(\{[^}]+\}|:[a-z_]+)/gi).filter(Boolean);
  return (
    <div data-docs-block className={cn("flex min-w-0 items-center gap-3 rounded-tile bg-surface py-1.5 pl-2 pr-1 ring-1 ring-line", className)}>
      <span className="shrink-0 rounded-[8px] bg-ink px-2 py-1 font-mono text-micro font-semibold tracking-[0.04em] text-white">{method}</span>
      <code data-plain className="rail min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-small text-ink">
        {base && <span className="hidden text-muted sm:inline">{base}</span>}
        {parts.map((p, i) => (/^(\{|:)/.test(p) ? <span key={i} className="text-accent-text">{p}</span> : <span key={i}>{p}</span>))}
      </code>
      <CopyButton text={`${base ?? ""}${path}`} label={`Copy ${method} ${path}`} done="Address copied" />
    </div>
  );
}

export type Param = { name: string; type: string; required?: boolean; description: ReactNode; /** The value used when it's left out */ default?: string };

// Inline code in a description, for when the table sits outside <Prose>
const desc = "[&_code:not([data-plain])]:rounded-[5px] [&_code:not([data-plain])]:bg-[color-mix(in_srgb,var(--sx-ink)_6%,transparent)] [&_code:not([data-plain])]:px-[0.35em] [&_code:not([data-plain])]:font-mono [&_code:not([data-plain])]:text-[0.92em] [&_code:not([data-plain])]:text-ink";

export function ParamTable({ params, title, className }: { params: Param[]; /** "Query parameters", "Body" */ title?: string; className?: string }) {
  const need = (p: Param) => (p.required ? <span className="text-micro font-medium text-ink">Required</span> : <span className="text-micro text-muted">Optional</span>);
  const fallback = (p: Param) => p.default && <span className="mt-1 block text-caption text-muted">Default: <code data-plain className="font-mono text-ink">{p.default}</code></span>;
  return (
    <div data-docs-block className={cn("min-w-0", className)}>
      {title && <p className="mb-2 text-caption font-medium uppercase tracking-[0.08em] text-muted">{title}</p>}
      <div className="overflow-hidden rounded-tile bg-surface ring-1 ring-line">
        {/* Tablet and desktop */}
        <table className="hidden w-full border-collapse text-small md:table">
          {title && <caption className="sr-only">{title}</caption>}
          <thead>
            <tr className="border-b border-line bg-canvas">
              {["Name", "Type", "Description"].map((h) => (
                <th key={h} scope="col" className="h-9 px-4 text-left text-caption font-medium text-muted">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {params.map((p) => (
              <tr key={p.name} className="border-b border-line align-top last:border-0">
                <td className="w-[30%] px-4 py-3">
                  <code data-plain className="block break-all font-mono font-medium text-ink">{p.name}</code>
                  <span className="mt-0.5 block">{need(p)}</span>
                </td>
                <td className="whitespace-nowrap px-4 py-3 font-mono text-caption text-muted">{p.type}</td>
                <td className={cn("px-4 py-3 leading-[1.55] text-body", desc)}>{p.description}{fallback(p)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {/* Phones: rows */}
        <ul className="divide-y divide-line md:hidden" aria-label={title}>
          {params.map((p) => (
            <li key={p.name} className="px-4 py-3">
              <p className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                <code data-plain className="break-all font-mono text-small font-medium text-ink">{p.name}</code>
                <span className="font-mono text-caption text-muted">{p.type}</span>
                <span className="ml-auto">{need(p)}</span>
              </p>
              <p className={cn("mt-1 text-small leading-[1.55] text-body", desc)}>{p.description}{fallback(p)}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
