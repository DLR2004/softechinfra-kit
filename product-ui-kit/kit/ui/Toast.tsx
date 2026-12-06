"use client";
// Shows the toasts from lib/toast.ts: bottom centre on phones (above the tabs), bottom left on wider screens, so they
// never cover the assistant launcher on the right. Each stays about 3 seconds; a hover keeps it.
import { useEffect, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";
import { onToast, type ToastItem } from "../lib/toast";
import { cn } from "../lib/cn";
import { DemoTag } from "../demo/Honesty";

export function ToastView({ item, onClose }: { item: ToastItem; onClose?: () => void }) {
  const Icon = item.tone === "error" ? AlertCircle : item.tone === "info" ? Info : CheckCircle2;
  const color = item.tone === "error" ? "text-[#F4A59C]" : item.tone === "info" ? "text-[#9DBBF5]" : "text-[#7FD3A6]";
  return (
    <div className="flex w-full items-center gap-3 rounded-[14px] bg-inverse py-2.5 pl-3.5 pr-2 text-white shadow-float ring-1 ring-white/10 sm:w-auto sm:min-w-[300px] sm:max-w-[420px]">
      <Icon size={18} className={cn("shrink-0", color)} aria-hidden />
      <p className="min-w-0 flex-1 text-ui">
        {item.text}
        {item.demo && <DemoTag dark className="ml-2 align-[1px]" />}
      </p>
      {item.action && (
        <button type="button" onClick={item.action.onClick} className="min-h-10 shrink-0 rounded-full px-3 text-small font-semibold text-white hover:bg-white/10 sm:min-h-8 sm:px-2.5">
          {item.action.label}
        </button>
      )}
      {onClose && (
        <button type="button" onClick={onClose} aria-label="Dismiss" className="flex size-10 shrink-0 items-center justify-center rounded-full text-white/60 hover:bg-white/10 hover:text-white sm:size-8">
          <X size={15} />
        </button>
      )}
    </div>
  );
}

export function Toaster({ duration = 3200 }: { duration?: number }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const timers = useRef(new Map<number, number>());
  const close = (id: number) => {
    window.clearTimeout(timers.current.get(id));
    timers.current.delete(id);
    setItems((xs) => xs.filter((x) => x.id !== id));
  };
  const arm = (id: number) => timers.current.set(id, window.setTimeout(() => close(id), duration));
  useEffect(
    () =>
      onToast((t) => {
        setItems((xs) => [...xs.slice(-2), t]);
        arm(t.id);
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );
  return (
    <div
      aria-live="polite"
      role="status"
      className="pointer-events-none fixed inset-x-3 z-[80] flex flex-col items-center gap-2 sm:inset-x-auto sm:left-5 sm:items-start"
      style={{ bottom: "calc(var(--sx-tabs) + 16px + env(safe-area-inset-bottom))" }}
    >
      {items.map((t) => (
        <div key={t.id} className="pointer-events-auto w-full animate-rise sm:w-auto" onMouseEnter={() => window.clearTimeout(timers.current.get(t.id))} onMouseLeave={() => arm(t.id)}>
          <ToastView item={t} onClose={() => close(t.id)} />
        </div>
      ))}
    </div>
  );
}
