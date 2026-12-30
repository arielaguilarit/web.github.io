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
    document.removeEventListener("scrollend", finishAtLanding);
    window.clearTimeout(timeout);
    unsubscribe();
    if (cancelSmoothJump === interrupt) cancelSmoothJump = undefined;
  }

  function finishAtLanding() {
    const scroller = document.scrollingElement;
    if (!scroller) return;

    // A document scrollend may belong to a preceding scroll, not this jump.
    // Only release the interruption handlers at the actual native alignment,
    // including targets whose requested position is clamped at either end.
    const position = scroller.scrollTop;
    const margin = Number.parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
    const padding = Number.parseFloat(getComputedStyle(scroller).scrollPaddingTop) || 0;
    const destination = position + section.getBoundingClientRect().top - margin - padding;
    const max = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
    const landing = Math.max(0, Math.min(max, destination));
    if (Math.abs(position - landing) <= 2) cleanup();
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
  document.addEventListener("scrollend", finishAtLanding);
  section.scrollIntoView({ block: "start", behavior: "smooth" });
}

export function focusSection(section: HTMLElement) {
  section.tabIndex = -1;
  section.focus({ preventScroll: true });
  scrollToSection(section);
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
    focusSection(section);
  };
}
