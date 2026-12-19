import type { MouseEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { allowsMotion, observeMotionPreference } from "./motionPreference";
import { cancelPendingRoute, isOrdinaryLinkClick } from "./useRouteMotion";

let cancelSmoothJump: (() => void) | undefined;

function scrollToSection(section: HTMLElement) {
  cancelSmoothJump?.();
  if (!allowsMotion()) {
    section.scrollIntoView({ block: "start", behavior: "instant" });
    return;
  }

  // Only during an explicit native jump: release the existing trajectory, without
  // cancelling real wheel/touch events or supplying our own gesture scrolling.
  const capture = { capture: true, passive: true };
  const timeout = window.setTimeout(cleanup, 1400);
  const unsubscribe = observeMotionPreference(() => {
    if (allowsMotion()) return;
    cleanup();
    section.scrollIntoView({ block: "start", behavior: "instant" });
  });

  function cleanup() {
    window.removeEventListener("wheel", interruptGesture, true);
    window.removeEventListener("touchstart", interruptGesture, true);
    window.removeEventListener("popstate", cleanup);
    document.removeEventListener("scrollend", cleanup);
    window.clearTimeout(timeout);
    unsubscribe();
    if (cancelSmoothJump === interrupt) cancelSmoothJump = undefined;
  }

  function interrupt() {
    cleanup();
    window.scrollTo({ top: window.scrollY, left: window.scrollX, behavior: "instant" });
  }

  function interruptGesture(event: Event) {
    if (event.isTrusted) interrupt();
  }

  cancelSmoothJump = interrupt;
  window.addEventListener("wheel", interruptGesture, capture);
  window.addEventListener("touchstart", interruptGesture, capture);
  window.addEventListener("popstate", cleanup);
  document.addEventListener("scrollend", cleanup);
  section.scrollIntoView({ block: "start", behavior: "smooth" });
}

export function useSectionJump() {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();

  return function followSection(
    event: MouseEvent<HTMLAnchorElement>,
    href: `#${string}`,
    beforeJump?: () => void,
  ) {
    if (!isOrdinaryLinkClick(event)) return;
    beforeJump?.();
    const section = document.getElementById(href.slice(1));
    if (!section) return;

    event.preventDefault();
    cancelPendingRoute();
    if (hash !== href) void navigate({ pathname, search, hash: href });
    section.tabIndex = -1;
    section.focus({ preventScroll: true });
    scrollToSection(section);
  };
}
