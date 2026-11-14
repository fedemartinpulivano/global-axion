import { useSyncExternalStore } from "react";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribe(onChange) {
  const media = window.matchMedia(REDUCED_MOTION);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function getPreference() {
  return window.matchMedia(REDUCED_MOTION).matches;
}

function getServerPreference() {
  return false;
}

export function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribe, getPreference, getServerPreference);
}
