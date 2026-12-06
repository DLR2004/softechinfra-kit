"use client";
// Demo state that lives in this browser tab only (sessionStorage), so no mode ever sticks: closing the tab or pressing
// "Reset the demo" brings everything back to its start. One store per concern, all reset together.
import { useSyncExternalStore } from "react";

type Store = { reset: () => void };
const stores = new Set<Store>();

/** Clears every demo store (and the tour), e.g. from DemoControls' "Reset the demo" */
export function resetDemo() {
  for (const s of stores) s.reset();
}

export function createDemoState<T extends object>(key: string, initial: T) {
  const storageKey = `sx-demo:${key}`;
  let state: T = initial;
  let loaded = false;
  const listeners = new Set<() => void>();

  const load = () => {
    if (loaded || typeof window === "undefined") return;
    loaded = true;
    try {
      const raw = sessionStorage.getItem(storageKey);
      if (raw) state = { ...initial, ...JSON.parse(raw) };
    } catch {
      /* private mode or blocked storage: start fresh */
    }
  };
  const emit = () => listeners.forEach((l) => l());
  const save = () => {
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
      /* not saved; the demo still works for this page */
    }
  };

  const get = () => (load(), state);
  const set = (patch: Partial<T> | ((s: T) => Partial<T>)) => {
    load();
    const next = typeof patch === "function" ? patch(state) : patch;
    state = { ...state, ...next };
    save();
    emit();
  };
  const reset = () => {
    state = initial;
    try {
      sessionStorage.removeItem(storageKey);
    } catch {
      /* ignore */
    }
    emit();
  };
  const subscribe = (l: () => void) => {
    listeners.add(l);
    return () => listeners.delete(l);
  };
  stores.add({ reset });

  /** Reads the state in a component. The server and the first render see `initial`, so markup always matches. */
  function use(): T;
  function use<S>(select: (s: T) => S): S;
  function use<S>(select?: (s: T) => S) {
    return useSyncExternalStore(
      subscribe,
      () => (select ? select(get()) : get()),
      () => (select ? select(initial) : initial),
    );
  }

  return { use, get, set, reset, subscribe };
}
