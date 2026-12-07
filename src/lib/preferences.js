"use client";

import { useSyncExternalStore } from "react";

/**
 * Tiny store for the user's theme preference saved in localStorage.
 *
 * It is read with React's useSyncExternalStore so the server-rendered HTML
 * (always light) hydrates without errors, and then the page switches
 * to the saved preference right away.
 */

const DEFAULTS = { theme: "light" };
const KEYS = { theme: "btc.theme" };
const listeners = new Set();

function read(name) {
  try {
    const saved = window.localStorage.getItem(KEYS[name]);
    if (saved) return saved;
  } catch {
    /* storage disabled */
  }
  if (name === "theme" && window.matchMedia?.("(prefers-color-scheme: dark)").matches) return "dark";
  return DEFAULTS[name];
}

function subscribe(callback) {
  listeners.add(callback);
  window.addEventListener("storage", callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

export function setPreference(name, value) {
  try {
    window.localStorage.setItem(KEYS[name], value);
  } catch {
    /* storage disabled */
  }
  listeners.forEach((callback) => callback());
}

export function usePreference(name) {
  return useSyncExternalStore(
    subscribe,
    () => read(name),
    () => DEFAULTS[name],
  );
}

/**
 * Script injected in <head> that applies the saved theme before the first paint, so there's no flash of the wrong colours.
 */
export const PREFERENCES_SCRIPT = `(function(){try{
var d=document.documentElement;
var t=localStorage.getItem('${KEYS.theme}');
if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches)){d.dataset.theme='dark';}
}catch(e){}})();`;
