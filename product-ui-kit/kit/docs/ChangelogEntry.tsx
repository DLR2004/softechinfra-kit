// One release in the release notes: the version and date on the left (above on phones), a title that says what the
// release is for, then what was added, changed, fixed and removed, in the reader's words. Newest first. Each version
// is an h2 with an id, so it shows in "On this page" and can be linked to.
import type { ReactNode } from "react";
import { cn } from "../lib/cn";
import { Badge, type Tone } from "../ui/Badge";
import { SampleTag } from "../demo/Honesty";
import { Heading } from "./Prose";

export type ChangeKind = "added" | "changed" | "fixed" | "removed";

const KINDS: [ChangeKind, string, Tone][] = [
  ["added", "Added", "success"],
  ["changed", "Changed", "info"],
  ["fixed", "Fixed", "neutral"],
  ["removed", "Removed", "error"],
];

export function ChangelogEntry({
  version,
  date,
  title,
  summary,
  changes,
  sample,
  id,
  className,
}: {
  version: string;
  date: string;
  title: ReactNode;
  summary?: ReactNode;
  changes: Partial<Record<ChangeKind, ReactNode[]>>;
  /** A made-up release (a demo's own notes): shows the Sample label */
  sample?: boolean;
  id?: string;
  className?: string;
}) {
  return (
    <article data-docs-block className={cn("grid gap-x-8 gap-y-3 border-t border-line pt-8 first:border-t-0 first:pt-0 md:grid-cols-[120px_minmax(0,1fr)]", className)}>
      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 md:block">
        <p className="num text-read font-semibold text-ink">v{version}</p>
        <p className="num text-small text-muted md:mt-0.5">{date}</p>
        {sample && <SampleTag className="md:mt-2.5" />}
      </div>
      <div className="min-w-0">
        <Heading level={2} id={id ?? `v${version.replace(/\./g, "-")}`} toc={`Version ${version}`} className="text-title font-semibold text-ink">
          {title}
        </Heading>
        {summary && <p className="mt-1.5 text-read leading-[1.65] text-body">{summary}</p>}
        <div className="mt-4 grid gap-4">
          {KINDS.filter(([k]) => changes[k]?.length).map(([k, label, tone]) => (
            <div key={k}>
              <Badge tone={tone} size="sm">{label}</Badge>
              <ul className="mt-2 grid gap-1.5 text-read leading-[1.6] text-body">
                {changes[k]!.map((c, i) => (
                  <li key={i} className="flex gap-2.5">
                    <span aria-hidden className="mt-[0.7em] size-1 shrink-0 rounded-full bg-line-strong" />
                    <span className="min-w-0">{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
