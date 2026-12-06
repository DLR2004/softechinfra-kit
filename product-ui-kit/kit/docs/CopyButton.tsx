"use client";
// A small copy button for code, URLs and anything a reader pastes elsewhere. It confirms with a toast and a tick, and
// says plainly when the browser won't allow copying (put <Toaster /> on the page once; DemoFrame does).
import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "../lib/cn";
import { toast } from "../lib/toast";

export async function copyText(text: string, done = "Copied") {
  try {
    await navigator.clipboard.writeText(text);
    toast(done, { tone: "info" });
    return true;
  } catch {
    toast("This browser won't copy from here. Select the text and copy it instead.", { tone: "error" });
    return false;
  }
}

export function CopyButton({ text, label = "Copy", done = "Copied", dark, className }: { text: string; label?: string; done?: string; dark?: boolean; className?: string }) {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    if (!ok) return;
    const t = setTimeout(() => setOk(false), 1600);
    return () => clearTimeout(t);
  }, [ok]);
  return (
    <button
      type="button"
      aria-label={label}
      onClick={async () => setOk(await copyText(text, done))}
      className={cn(
        "flex size-11 shrink-0 items-center justify-center rounded-full transition-colors sm:size-9",
        dark ? "text-white/60 hover:bg-white/10 hover:text-white" : "text-muted hover:bg-sand hover:text-ink",
        className,
      )}
    >
      {ok ? <Check size={15} aria-hidden /> : <Copy size={15} aria-hidden />}
    </button>
  );
}
