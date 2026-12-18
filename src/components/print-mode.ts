import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

// Components that show one section at a time (tabs, steps) lay out every
// section while the browser prints, so a PDF export contains the whole lesson.
let printing = false;
const listeners = new Set<() => void>();

function update(next: boolean) {
  if (printing === next) return;
  printing = next;
  // The browser lays out the print snapshot right after beforeprint returns.
  flushSync(() => listeners.forEach((listener) => listener()));
}
const start = () => update(true);
const stop = () => update(false);

function subscribe(listener: () => void) {
  if (!listeners.size) {
    window.addEventListener("beforeprint", start);
    window.addEventListener("afterprint", stop);
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size) return;
    window.removeEventListener("beforeprint", start);
    window.removeEventListener("afterprint", stop);
  };
}

export function usePrinting() {
  return useSyncExternalStore(subscribe, () => printing, () => false);
}
