import { useSyncExternalStore } from "react";

const listeners = new Set<() => void>();

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

const getSnapshot = () => document.documentElement.classList.contains("dark");

/** True while the dark theme is active. The server always renders dark. */
export function useIsDark() {
  return useSyncExternalStore(subscribe, getSnapshot, () => true);
}

export function setDark(dark: boolean) {
  document.documentElement.classList.toggle("dark", dark);
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {
    // Storage can be unavailable (private mode); the theme still applies for this visit.
  }
  listeners.forEach((l) => l());
}

/** Runs before first paint so a saved light preference never flashes dark. */
export const themeInitScript =
  "try{if(localStorage.getItem('theme')==='light')document.documentElement.classList.remove('dark')}catch(e){}";
