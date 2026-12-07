"use client";

import { useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};

/**
 * False while the static HTML is being rendered/hydrated, true afterwards.
 * Use it for anything that depends on the visitor's clock or browser, so the
 * server HTML and the first browser render always match.
 */
export function useHydrated() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}

/** The current time in ms, or null before hydration (see useHydrated). */
export function useNow() {
  const hydrated = useHydrated();
  return hydrated ? Date.now() : null;
}
