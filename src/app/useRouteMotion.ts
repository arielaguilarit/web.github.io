import type { MouseEvent } from "react";
import { flushSync } from "react-dom";
import { parsePath, useLocation, useNavigate } from "react-router-dom";
import { allowsMotion, observeMotionPreference } from "./motionPreference";
import { ROUTES } from "./routes";

let transition: ViewTransition | undefined;
let sequence = 0;

export function isOrdinaryLinkClick(event: MouseEvent<HTMLAnchorElement>) {
  const target = event.currentTarget.target;
  return (
    !event.defaultPrevented &&
    event.button === 0 &&
    (!target || target === "_self") &&
    !event.currentTarget.hasAttribute("download") &&
    !event.altKey &&
    !event.ctrlKey &&
    !event.metaKey &&
    !event.shiftKey
  );
}

export function cancelPendingRoute() {
  sequence++;
  transition?.skipTransition();
}

export function observeRouteMotion() {
  const unsubscribe = observeMotionPreference(() => {
    if (!allowsMotion()) transition?.skipTransition();
  });
  window.addEventListener("popstate", cancelPendingRoute);
  return () => {
    unsubscribe();
    window.removeEventListener("popstate", cancelPendingRoute);
    cancelPendingRoute();
  };
}

export function useRouteMotion() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return function animateRoute(
    event: MouseEvent<HTMLAnchorElement>,
    to: string,
    beforeCommit?: () => void,
  ) {
    if (!isOrdinaryLinkClick(event)) return false;
    const destination = new URL(event.currentTarget.href);
    if (destination.origin !== window.location.origin) return false;
    const nextRoute = parsePath(to);

    if (
      nextRoute.pathname === pathname ||
      nextRoute.hash ||
      !allowsMotion() ||
      typeof document.startViewTransition !== "function"
    ) {
      cancelPendingRoute();
      return false;
    }

    event.preventDefault();
    cancelPendingRoute();
    const stamp = sequence;
    const root = document.documentElement;
    root.dataset.portfolioRouteMotion = to === ROUTES.home ? "return" : "outbound";

    function update() {
      if (stamp !== sequence) return;
      flushSync(() => {
        beforeCommit?.();
        void navigate(to);
      });
    }

    function clear() {
      if (transition !== next) return;
      transition = undefined;
      delete root.dataset.portfolioRouteMotion;
    }

    let next: ViewTransition;
    try {
      next = document.startViewTransition(update);
    } catch {
      // Some embedded browsers expose the API without allowing a capture.
      transition = undefined;
      delete root.dataset.portfolioRouteMotion;
      update();
      return true;
    }
    transition = next;
    // A rapid second navigation or live reduced-motion change intentionally skips captures.
    void next.ready.catch(() => undefined);
    void next.finished.then(clear, clear);
    return true;
  };
}
