// A procedure: numbered steps in the order they're done, one action each, with what the reader should see after it
// when that helps ("Result: the patient moves to Waiting"). Numbers come from CSS, so steps can be added or removed
// without renumbering.
//   <Steps><Step title="Open Today">…</Step><Step title="Select New appointment" result="The form opens">…</Step></Steps>
import type { ReactNode } from "react";
import { CircleCheck } from "lucide-react";
import { cn } from "../lib/cn";

export function Steps({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <ol role="list" data-docs-block className={cn("grid [counter-reset:sx-step]", className)}>
      {children}
    </ol>
  );
}

export function Step({ title, result, children }: { title: ReactNode; /** What the reader sees when the step worked */ result?: ReactNode; children?: ReactNode }) {
  return (
    <li className="group/step relative grid grid-cols-[28px_minmax(0,1fr)] gap-x-4 pb-7 [counter-increment:sx-step] last:pb-0">
      <span aria-hidden className="num relative z-[1] flex size-7 items-center justify-center rounded-full bg-accent-soft text-small font-semibold text-accent-deep before:content-[counter(sx-step)]" />
      <span aria-hidden className="absolute bottom-1 left-[13.5px] top-9 w-px bg-line group-last/step:hidden" />
      <div className="min-w-0 pt-[3px]">
        <p className="text-read font-semibold text-ink">{title}</p>
        {children && <div className="mt-1 text-read leading-[1.65] text-body [&>*+*]:mt-3">{typeof children === "string" ? <p>{children}</p> : children}</div>}
        {result && (
          <p className="mt-3 flex gap-2 rounded-tile bg-canvas px-3 py-2 text-small text-body ring-1 ring-line">
            <CircleCheck size={15} className="mt-0.5 shrink-0 text-success" aria-hidden />
            <span><span className="font-medium text-ink">Result: </span>{result}</span>
          </p>
        )}
      </div>
    </li>
  );
}
