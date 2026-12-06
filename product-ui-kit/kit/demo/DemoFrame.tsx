"use client";
// The whole honest-demo frame in one component: the demo bar (with the role switch and demo controls for our own
// people), the accent setting (kept for this tab, reset with the demo), the toasts and the tour. Wrap a demo's
// screens in it:
//   <DemoFrame product="Softech Clinic" client="a sample clinic" internal tours={TOURS} jumps={…}>…</DemoFrame>
import { useEffect, type ReactNode } from "react";
import { ACCENT_PRESETS, applyAccent, type AccentPreset } from "../lib/accent";
import { createDemoState, resetDemo } from "../lib/demo-state";
import type { Tour } from "../lib/tours";
import { Toaster } from "../ui/Toast";
import { ConceptBar } from "./ConceptBar";
import { DemoControls, type DemoJump, type DemoToggle } from "./DemoControls";
import { TourGuide } from "./TourGuide";

const accentState = createDemoState<{ hex: string | null }>("accent", { hex: null });

/** The accent currently set in the demo controls (or the demo's default) */
export function useDemoAccent(fallback: string = ACCENT_PRESETS[0]!.hex) {
  return accentState.use((s) => s.hex) ?? fallback;
}

export function DemoFrame({
  product,
  client,
  note,
  href,
  internal = true,
  accent = ACCENT_PRESETS[0]!.hex,
  presets,
  roles,
  role,
  onRole,
  toggles,
  jumps,
  onReset,
  tours = [],
  pathname,
  navigate,
  children,
}: {
  product: string;
  client: string;
  note?: string;
  href?: string;
  /** Our own people: show the role switch and demo controls. A client exploring alone: false. */
  internal?: boolean;
  /** The demo's starting accent: ours (Evergreen) or the client's colour */
  accent?: string;
  presets?: AccentPreset[];
  roles?: { id: string; label: string }[];
  role?: string;
  onRole?: (id: string) => void;
  toggles?: DemoToggle[];
  jumps?: { title: string; items: DemoJump[] }[];
  /** Anything the demo keeps outside the kit's stores; the kit's own stores reset anyway */
  onReset?: () => void;
  tours?: Tour[];
  pathname?: string;
  navigate?: (path: string) => void;
  children: ReactNode;
}) {
  const hex = useDemoAccent(accent);
  useEffect(() => {
    applyAccent(hex);
  }, [hex]);

  return (
    <>
      <ConceptBar
        product={product}
        client={client}
        note={note}
        href={href}
        internal={internal}
        roles={roles}
        role={role}
        onRole={onRole}
        controls={
          <DemoControls
            accent={hex}
            onAccent={(h) => accentState.set({ hex: h })}
            presets={presets}
            toggles={toggles}
            jumps={jumps}
            onReset={() => {
              resetDemo();
              onReset?.();
            }}
          />
        }
      />
      {children}
      <Toaster />
      <TourGuide tours={tours} pathname={pathname} navigate={navigate} />
    </>
  );
}
