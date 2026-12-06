"use client";
// Stat tiles: one figure, what it's compared with (always named), a sparkline for shape, and the honesty chip.
// A figure that isn't the client's real data carries <SampleTag /> in `chip`; the tile won't show a number bare.
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { cn } from "../lib/cn";

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(m.matches);
    const f = () => setReduced(m.matches);
    m.addEventListener("change", f);
    return () => m.removeEventListener("change", f);
  }, []);
  return reduced;
}

/** True once the element has been on screen (and stays true): things draw once, when they're seen */
export function useInView<T extends Element>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    if (!("IntersectionObserver" in window)) return setSeen(true);
    const io = new IntersectionObserver(([e]) => e?.isIntersecting && (setSeen(true), io.disconnect()), { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [seen, threshold]);
  return [ref, seen] as const;
}

/** A number that rolls from its previous value (or `from`) to the new one; never from zero for show */
export function Roll({ value, from, format = (n) => Math.round(n).toLocaleString("en-GB"), duration = 420, className }: { value: number; from?: number; format?: (n: number) => string; duration?: number; className?: string }) {
  const [shown, setShown] = useState(from ?? value);
  const last = useRef(from ?? value);
  const [ref, seen] = useInView<HTMLSpanElement>(0.1);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!seen) return;
    const start = last.current;
    if (reduced || start === value) {
      last.current = value;
      setShown(value);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / duration);
      const v = start + (value - start) * (1 - (1 - k) ** 3);
      last.current = v;
      setShown(v);
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value, seen, reduced, duration]);
  return (
    <span ref={ref} className={cn("num", className)}>
      {format(shown)}
    </span>
  );
}

/** A signed change with its baseline named: "+5.2% vs last week". `good` says which direction is good news. */
export function Delta({ value, kind = "rel", good = "up", baseline, className }: { value: number; kind?: "rel" | "pts" | "abs"; good?: "up" | "down"; baseline?: string; className?: string }) {
  const size = kind === "rel" ? value * 100 : value;
  const flat = Math.abs(size) < 0.05;
  const up = value > 0;
  const isGood = flat ? null : up ? good === "up" : good === "down";
  const txt = kind === "rel" ? `${up ? "+" : ""}${size.toFixed(1)}%` : kind === "pts" ? `${up ? "+" : ""}${value.toFixed(1)} pts` : `${up ? "+" : ""}${value.toLocaleString("en-GB")}`;
  const Icon = up ? ArrowUpRight : ArrowDownRight;
  return (
    <span className={cn("inline-flex flex-wrap items-center gap-1 text-caption", className)}>
      <span className={cn("num inline-flex items-center gap-0.5 rounded-full px-1.5 font-medium", isGood === null ? "bg-canvas text-body" : isGood ? "bg-success-soft text-success-ink" : "bg-error-soft text-error-ink")}>
        {!flat && <Icon size={12} aria-hidden />}
        {flat ? "No change" : txt}
      </span>
      {baseline && <span className="text-muted">{baseline}</span>}
    </span>
  );
}

/** A small line for shape, not reading: the last point marked. Draws in once when seen. */
export function Sparkline({ data, width = 120, height = 32, className, tone = "accent", label }: { data: number[]; width?: number; height?: number; className?: string; tone?: "accent" | "success" | "warning" | "error" | "info" | "muted"; label?: string }) {
  const id = useId();
  const [ref, seen] = useInView<SVGSVGElement>(0.2);
  if (data.length < 2) return null;
  const min = Math.min(...data), max = Math.max(...data);
  const span = max - min || 1;
  const pts = data.map((v, i) => [(i / (data.length - 1)) * (width - 6) + 3, height - 4 - ((v - min) / span) * (height - 8)] as const);
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const area = `${d} L${pts[pts.length - 1]![0].toFixed(1)} ${height} L${pts[0]![0].toFixed(1)} ${height} Z`;
  const color = { accent: "var(--sx-accent-line)", success: "var(--sx-success)", warning: "var(--sx-warning)", error: "var(--sx-error)", info: "var(--sx-info)", muted: "var(--sx-muted)" }[tone];
  const [lx, ly] = pts[pts.length - 1]!;
  return (
    <svg ref={ref} width={width} height={height} viewBox={`0 0 ${width} ${height}`} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} className={cn("block max-w-full overflow-visible", className)}>
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity="0.16" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${id})`} />
      <path d={d} fill="none" stroke={color} strokeWidth="1.75" strokeLinejoin="round" strokeLinecap="round" pathLength={400} className={seen ? "draw" : "opacity-0"} style={{ ["--len" as string]: 400 }} />
      <circle cx={lx} cy={ly} r="2.75" fill={color} stroke="var(--sx-surface)" strokeWidth="1.5" />
    </svg>
  );
}

/** A sparkline that fills its container's width (measured, so the dot and stroke never stretch) */
export function FluidSparkline({ height = 34, className, ...rest }: Omit<Parameters<typeof Sparkline>[0], "width">) {
  const ref = useRef<HTMLSpanElement>(null);
  const [w, setW] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setW(Math.round(e!.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <span ref={ref} className={cn("block w-full", className)} style={{ height }}>
      {w > 0 && <Sparkline {...rest} width={w} height={height} />}
    </span>
  );
}

export function StatTile({
  label,
  value,
  format,
  from,
  unit,
  delta,
  trend,
  trendTone,
  chip,
  note,
  selected,
  onClick,
  className,
  ...rest
}: {
  label: ReactNode;
  /** A number rolls; a string shows as is */
  value: number | string;
  format?: (n: number) => string;
  from?: number;
  unit?: ReactNode;
  delta?: { value: number; kind?: "rel" | "pts" | "abs"; good?: "up" | "down"; baseline?: string };
  trend?: number[];
  trendTone?: "accent" | "success" | "warning" | "error" | "info" | "muted";
  /** The honesty chip: <SampleTag /> for made-up figures */
  chip?: ReactNode;
  note?: ReactNode;
  selected?: boolean;
  onClick?: () => void;
  className?: string;
  "data-tour"?: string;
}) {
  const Tag = onClick ? "button" : "div";
  return (
    <Tag
      type={onClick ? "button" : undefined}
      onClick={onClick}
      aria-pressed={onClick ? selected : undefined}
      className={cn(
        "flex min-w-0 flex-col rounded-card bg-surface p-4 text-left shadow-card ring-1 transition-[box-shadow] duration-200",
        selected ? "ring-2 ring-accent-line" : "ring-line",
        onClick && "tap hover:shadow-lift",
        className,
      )}
      {...rest}
    >
      <span className="flex items-start justify-between gap-2">
        <span className="text-small text-muted">{label}</span>
        {chip}
      </span>
      <span className="mt-1.5 flex items-baseline gap-1 text-display font-semibold text-ink">
        {typeof value === "number" ? <Roll value={value} from={from} format={format} /> : <span className="num">{value}</span>}
        {unit && <span className="text-ui font-medium text-muted">{unit}</span>}
      </span>
      {(delta || note) && (
        <span className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1">
          {delta && <Delta {...delta} />}
          {note && <span className="text-caption text-muted">{note}</span>}
        </span>
      )}
      {trend && <FluidSparkline data={trend} tone={trendTone} height={34} className="mt-3" />}
    </Tag>
  );
}
