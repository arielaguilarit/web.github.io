import { useSyncExternalStore } from "react";

const motionQuery = "(prefers-reduced-motion: no-preference)";

export function observeMotionPreference(listener: () => void) {
  const media = window.matchMedia?.(motionQuery);
  if (typeof media?.addEventListener === "function") {
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }
  media?.addListener?.(listener);
  return () => media?.removeListener?.(listener);
}

export function allowsMotion() {
  return window.matchMedia?.(motionQuery).matches ?? false;
}

export function useAllowsMotion() {
  return useSyncExternalStore(observeMotionPreference, allowsMotion, () => false);
}
