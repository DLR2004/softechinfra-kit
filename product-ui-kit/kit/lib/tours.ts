"use client";
// Guided tours: a tour is a list of steps; each step can open a page and spotlights one thing on it. Progress lives in
// this tab only (it never outlives the tab) and "Reset the demo" ends it. <TourGuide /> shows the active step.
import { createDemoState } from "./demo-state";

export type TourStep = {
  /** The page the step happens on (the demo's own route); omit to stay where you are */
  path?: string;
  /** What to spotlight: a CSS selector. Mark targets with data-tour="name" and use '[data-tour="name"]'. */
  target?: string;
  title: string;
  body: string;
  /** Runs before the step shows, to put the demo into the state the step talks about */
  prepare?: () => void;
};

export type Tour = { id: string; title: string; line: string; minutes: number; steps: TourStep[] };

const tourState = createDemoState<{ id: string | null; step: number }>("tour", { id: null, step: 0 });

export const useTourState = tourState.use;

export function startTour(id: string) {
  tourState.set({ id, step: 0 });
}
export function endTour() {
  tourState.set({ id: null, step: 0 });
}
export function goToStep(step: number) {
  tourState.set({ step });
}
