"use client";
// Small, polite confirmations instead of browser alerts. Call toast() anywhere; <Toaster /> (ui/Toast.tsx) shows them.
// A simulated action says so: toast("Reminder sent", { demo: true }) adds a "Demo mode" tag.
export type ToastTone = "success" | "info" | "error";
export type ToastItem = { id: number; text: string; tone: ToastTone; demo?: boolean; action?: { label: string; onClick: () => void } };

const listeners = new Set<(t: ToastItem) => void>();
let n = 0;

export function toast(text: string, opts: { tone?: ToastTone; demo?: boolean; action?: ToastItem["action"] } = {}) {
  const item: ToastItem = { id: ++n, text, tone: opts.tone ?? "success", demo: opts.demo, action: opts.action };
  listeners.forEach((l) => l(item));
}

export function onToast(fn: (t: ToastItem) => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}
