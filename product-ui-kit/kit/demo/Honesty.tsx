// The honest-demo vocabulary. Three labels, used at the point of use, nowhere vaguer:
//   Sample     made-up data: names, numbers, records, AI replies written for the demo
//   Demo mode  a simulated action: "sent", "paid", "booked" that didn't really happen
//   Their data real data from the client (public catalogue, their export), with the date it was read
// A screen with no label on a figure is claiming the figure is real. Don't.
import type { ReactNode } from "react";
import { Database, FlaskConical, PlayCircle } from "lucide-react";
import { cn } from "../lib/cn";

const base = "inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full font-medium uppercase tracking-[0.06em]";

/** Made-up data. Put it beside the figure, record or reply it covers. */
export function SampleTag({ title = "Sample data, made up for this demo", className, dark }: { title?: string; className?: string; dark?: boolean }) {
  return (
    <span title={title} className={cn(base, "h-5 px-2 text-[10px]", dark ? "bg-white/10 text-white/70" : "bg-canvas text-muted ring-1 ring-line", className)}>
      <FlaskConical size={10} aria-hidden /> Sample
    </span>
  );
}

/** A simulated action: nothing was really sent, paid or booked */
export function DemoTag({ title = "Simulated in this demo: nothing real happened", className, dark }: { title?: string; className?: string; dark?: boolean }) {
  return (
    <span title={title} className={cn(base, "h-5 px-2 text-[10px]", dark ? "bg-white/10 text-white/70" : "bg-info-soft text-info-ink", className)}>
      <PlayCircle size={10} aria-hidden /> Demo mode
    </span>
  );
}

/** The client's real data. Always say where it came from and when: "From their public catalogue, read 2 Dec 2026". */
export function TheirDataTag({ source, className }: { source: string; className?: string }) {
  return (
    <span title={source} className={cn(base, "h-5 bg-accent-soft px-2 text-[10px] text-accent-deep", className)}>
      <Database size={10} aria-hidden /> Their data
    </span>
  );
}

/** A quiet sentence for the bottom of a panel or sidebar: what on this screen is sample */
export function SampleNote({ children, className, dark }: { children: ReactNode; className?: string; dark?: boolean }) {
  return (
    <p className={cn("flex items-start gap-2 text-caption", dark ? "text-white/55" : "text-muted", className)}>
      <FlaskConical size={13} className="mt-px shrink-0" aria-hidden />
      <span>{children}</span>
    </p>
  );
}
