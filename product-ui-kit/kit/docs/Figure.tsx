// A screenshot in a quiet frame (a browser window or a phone), with a caption and, when it helps, numbered markers
// that point at parts of the screen and a legend that names them. A screenshot of made-up data carries `sample`.
// Markers are placed in % of the image, so they stay put at any width:
//   <Figure src="/screens/today.png" alt="…" url="app.example.com/today" sample markers={[{ x: 20, y: 27, label: "The morning at a glance" }]} />
import type { ReactNode } from "react";
import { cn } from "../lib/cn";
import { SampleTag } from "../demo/Honesty";

export type FigureMarker = { x: number; y: number; label: ReactNode };

export function Figure({
  src,
  alt,
  caption,
  frame = "browser",
  url,
  sample,
  markers,
  width,
  height,
  className,
}: {
  src: string;
  alt: string;
  caption?: ReactNode;
  frame?: "browser" | "phone" | "none";
  /** The address shown in the browser frame: use example.com, never a real client's domain */
  url?: string;
  /** Made-up data on the screen: true for the Sample label, or your own label */
  sample?: boolean | ReactNode;
  markers?: FigureMarker[];
  width?: number;
  height?: number;
  className?: string;
}) {
  const tag = sample === true ? <SampleTag /> : sample || null;
  const image = (
    <div className="relative">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} width={width} height={height} loading="lazy" className="block h-auto w-full" />
      {markers?.map((m, i) => (
        <span
          key={i}
          aria-hidden
          className="num absolute flex size-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-ink text-micro font-semibold text-white shadow-lift ring-2 ring-white"
          style={{ left: `${m.x}%`, top: `${m.y}%` }}
        >
          {i + 1}
        </span>
      ))}
    </div>
  );

  return (
    <figure data-docs-block className={cn("min-w-0", className)}>
      {frame === "browser" ? (
        <div className="overflow-hidden rounded-tile bg-surface shadow-card ring-1 ring-line">
          <div className="flex h-8 items-center gap-3 border-b border-line bg-canvas px-3">
            <span aria-hidden className="flex shrink-0 gap-1.5">
              {[0, 1, 2].map((i) => <span key={i} className="size-2 rounded-full bg-line-strong" />)}
            </span>
            {url && <span className="mx-auto min-w-0 truncate rounded-full bg-surface px-3 py-0.5 text-micro text-muted ring-1 ring-line">{url}</span>}
            <span aria-hidden className="w-[30px] shrink-0" />
          </div>
          {image}
        </div>
      ) : frame === "phone" ? (
        <div className="mx-auto w-full max-w-[280px] rounded-[30px] bg-surface p-2 shadow-card ring-1 ring-line">
          <div className="overflow-hidden rounded-[22px] ring-1 ring-line">{image}</div>
        </div>
      ) : (
        <div className="overflow-hidden rounded-tile ring-1 ring-line">{image}</div>
      )}
      {(caption || tag) && (
        <figcaption className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-small text-muted">
          {caption && <span>{caption}</span>}
          {tag}
        </figcaption>
      )}
      {markers && markers.length > 0 && (
        <ol role="list" className="mt-3 grid gap-x-6 gap-y-1.5 text-small text-body sm:grid-cols-2">
          {markers.map((m, i) => (
            <li key={i} className="flex items-start gap-2">
              <span aria-hidden className="num mt-px flex size-5 shrink-0 items-center justify-center rounded-full bg-ink text-[10px] font-semibold text-white">{i + 1}</span>
              <span><span className="sr-only">{i + 1}. </span>{m.label}</span>
            </li>
          ))}
        </ol>
      )}
    </figure>
  );
}
