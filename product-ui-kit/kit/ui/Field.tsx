"use client";
// Form fields: every input has a visible label, an optional hint, and an error that says how to fix it. 44 px tall on
// phones, 40 px from tablet up. Inputs use 15 px text on phones so iOS doesn't zoom.
import { createContext, useContext, useId, type ComponentProps, type ReactNode } from "react";
import { Check, ChevronDown, Search } from "lucide-react";
import { cn } from "../lib/cn";

const FieldCtx = createContext<{ id: string; describedBy?: string; invalid: boolean } | null>(null);

export function Field({ label, hint, error, required, optional, children, className }: { label: ReactNode; hint?: ReactNode; error?: ReactNode; required?: boolean; optional?: boolean; children: ReactNode; className?: string }) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errId = error ? `${id}-err` : undefined;
  return (
    <FieldCtx.Provider value={{ id, describedBy: [errId, hintId].filter(Boolean).join(" ") || undefined, invalid: !!error }}>
      <div className={cn("grid gap-1.5", className)}>
        <label htmlFor={id} className="flex items-baseline justify-between gap-2 text-small font-medium text-ink">
          <span>
            {label}
            {required && <span className="text-error" aria-hidden> *</span>}
          </span>
          {optional && <span className="text-caption font-normal text-muted">Optional</span>}
        </label>
        {children}
        {error ? (
          <p id={errId} className="text-caption text-error-ink">{error}</p>
        ) : hint ? (
          <p id={hintId} className="text-caption text-muted">{hint}</p>
        ) : null}
      </div>
    </FieldCtx.Provider>
  );
}

const box =
  "w-full rounded-field bg-surface text-read text-ink ring-1 ring-line-strong/70 placeholder:text-muted transition-[box-shadow] duration-200 hover:ring-line-strong focus:outline-none focus-visible:outline-none focus:ring-2 focus:ring-accent-text sm:text-ui disabled:bg-canvas disabled:text-muted aria-[invalid=true]:ring-error";

function useField(id?: string) {
  const ctx = useContext(FieldCtx);
  return { id: id ?? ctx?.id, "aria-describedby": ctx?.describedBy, "aria-invalid": ctx?.invalid || undefined };
}

export function Input({ className, leading, trailing, id, ...rest }: ComponentProps<"input"> & { leading?: ReactNode; trailing?: ReactNode }) {
  const f = useField(id);
  if (!leading && !trailing) return <input {...f} className={cn(box, "h-11 px-3.5 sm:h-10", className)} {...rest} />;
  return (
    <span className={cn("relative flex items-center", className)}>
      {leading && <span className="pointer-events-none absolute left-3.5 flex items-center text-muted">{leading}</span>}
      <input {...f} className={cn(box, "h-11 sm:h-10", leading ? "pl-10" : "pl-3.5", trailing ? "pr-10" : "pr-3.5")} {...rest} />
      {trailing && <span className="absolute right-3 flex items-center text-muted">{trailing}</span>}
    </span>
  );
}

export function SearchInput({ label = "Search", ...rest }: ComponentProps<"input"> & { label?: string }) {
  return <Input type="search" aria-label={label} leading={<Search size={16} aria-hidden />} {...rest} />;
}

export function Select({ className, children, id, ...rest }: ComponentProps<"select">) {
  const f = useField(id);
  return (
    <span className={cn("relative flex items-center", className)}>
      <select {...f} className={cn(box, "h-11 appearance-none pl-3.5 pr-10 sm:h-10")} {...rest}>
        {children}
      </select>
      <ChevronDown size={16} className="pointer-events-none absolute right-3 text-muted" aria-hidden />
    </span>
  );
}

export function Textarea({ className, id, rows = 3, ...rest }: ComponentProps<"textarea">) {
  const f = useField(id);
  return <textarea {...f} rows={rows} className={cn(box, "min-h-[88px] resize-y px-3.5 py-2.5", className)} {...rest} />;
}

/** A checkbox with its label; the whole row is the target */
export function Checkbox({ label, hint, className, ...rest }: Omit<ComponentProps<"input">, "type"> & { label: ReactNode; hint?: ReactNode }) {
  return (
    <label className={cn("group flex min-h-11 items-start gap-3 py-2 sm:min-h-0", className)}>
      <span className="relative mt-0.5 flex size-5 shrink-0">
        <input type="checkbox" className="peer absolute inset-0 m-0 size-5 appearance-none rounded-[6px] bg-surface ring-1 ring-line-strong transition-colors checked:bg-accent-line checked:ring-accent-line focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text" {...rest} />
        <Check size={14} strokeWidth={3} className="pointer-events-none absolute left-[3px] top-[3px] text-white opacity-0 transition-opacity peer-checked:opacity-100" aria-hidden />
      </span>
      <span className="min-w-0">
        <span className="block text-ui text-ink">{label}</span>
        {hint && <span className="block text-caption text-muted">{hint}</span>}
      </span>
    </label>
  );
}

/** An on/off setting. `label` is what it switches; the row is the target. */
export function Switch({ checked, onChange, label, hint, disabled, className }: { checked: boolean; onChange: (v: boolean) => void; label: ReactNode; hint?: ReactNode; disabled?: boolean; className?: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={cn("flex w-full min-h-11 items-center gap-3 rounded-field py-2 text-left disabled:opacity-50", className)}
    >
      <span className="min-w-0 flex-1">
        <span className="block text-ui text-ink">{label}</span>
        {hint && <span className="block text-caption text-muted">{hint}</span>}
      </span>
      <span aria-hidden className={cn("relative h-6 w-10 shrink-0 rounded-full transition-colors duration-200", checked ? "bg-accent-line" : "bg-line-strong")}>
        <span className={cn("absolute top-0.5 size-5 rounded-full bg-white shadow-[0_1px_3px_rgba(18,19,23,0.25)] transition-transform duration-200 ease-out", checked ? "translate-x-[18px]" : "translate-x-0.5")} />
      </span>
    </button>
  );
}
