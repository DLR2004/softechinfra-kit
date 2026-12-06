// Code a reader copies: a file name or language, a copy button, optional line numbers and highlighted lines. Long
// lines scroll inside the block, never the page. Plain text on ink, no highlighter: the highlighted lines carry the
// point. Mark made-up values with `sample`.
//   <CodeBlock lang="bash" code={`curl https://api.example.com/v1/appointments`} />
//   <CodeBlock filename="response.json" lang="json" highlight="3-5" sample code={json} />
import type { ReactNode } from "react";
import { cn } from "../lib/cn";
import { SampleTag } from "../demo/Honesty";
import { CopyButton } from "./CopyButton";

/** "2-4,7" or [2, 3, 4, 7] → a set of line numbers (from 1) */
function lineSet(h?: string | number[]) {
  const out = new Set<number>();
  if (!h) return out;
  if (Array.isArray(h)) return new Set(h);
  for (const part of h.split(",")) {
    const [a, b] = part.split("-").map((n) => parseInt(n.trim(), 10));
    if (!a) continue;
    for (let i = a; i <= (b || a); i++) out.add(i);
  }
  return out;
}

export function CodeBlock({
  code,
  lang,
  filename,
  highlight,
  lineNumbers = false,
  sample,
  caption,
  className,
}: {
  code: string;
  lang?: string;
  filename?: string;
  highlight?: string | number[];
  lineNumbers?: boolean;
  /** Made-up values: shows the Sample label in the header */
  sample?: boolean;
  caption?: ReactNode;
  className?: string;
}) {
  const lines = code.replace(/\n$/, "").split("\n");
  const hl = lineSet(highlight);
  const name = filename ?? (lang ? `${lang} code` : "Code");
  return (
    <figure data-docs-block className={cn("min-w-0", className)}>
      <div className="overflow-hidden rounded-tile bg-inverse ring-1 ring-black/5">
        <div className="flex h-11 items-center gap-2 border-b border-white/10 pl-4 pr-1 sm:h-10">
          {filename ? (
            <span className="min-w-0 flex-1 truncate font-mono text-caption text-white/75">{filename}</span>
          ) : (
            <span className="flex-1" />
          )}
          {sample && <SampleTag dark />}
          {lang && <span className="text-micro font-medium uppercase tracking-[0.08em] text-white/45">{lang}</span>}
          <CopyButton text={lines.join("\n")} label={`Copy ${filename ?? "the code"}`} done="Code copied" dark />
        </div>
        <pre tabIndex={0} aria-label={name} className="overflow-x-auto py-3 font-mono text-[13px] leading-[1.7] text-white/85 focus-visible:outline-offset-[-2px]">
          <code className="inline-block min-w-full">
            {lines.map((l, i) => (
              <span key={i} className={cn("block pl-4 pr-6", hl.has(i + 1) && "bg-white/[0.07] text-white shadow-[inset_2px_0_0_var(--sx-accent)]")}>
                {lineNumbers && <span aria-hidden className="num mr-4 inline-block w-5 select-none text-right text-white/30">{i + 1}</span>}
                {l || " "}
              </span>
            ))}
          </code>
        </pre>
      </div>
      {caption && <figcaption className="mt-2 text-small text-muted">{caption}</figcaption>}
    </figure>
  );
}
