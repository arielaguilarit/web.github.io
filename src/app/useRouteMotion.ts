import type { MouseEvent } from "react";
import { flushSync } from "react-dom";
import { parsePath, useLocation, useNavigate } from "react-router-dom";
import { allowsMotion, observeMotionPreference } from "./motionPreference";
import { ROUTES } from "./routes";
import { hasEditorialTitle } from "./editorialTitlePlans";

let transition: ViewTransition | undefined;
let sequence = 0;
let selectedLink: HTMLAnchorElement | undefined;
let releaseEditorialCapture: (() => void) | undefined;

function waitForEditorialCapture(path: string) {
  const hasDestination = () => document.querySelector(`[data-title-entry="${path}"]`) !== null;
  if (hasDestination()) return;

  // BrowserRouter may schedule its update as a React transition even within
  // flushSync. Hold the native snapshot, not the real navigation, until the
  // new scene commits; otherwise skip a stale capture under heavy load.
  return new Promise<void>((resolve) => {
    const observer = new MutationObserver(() => {
      if (hasDestination()) finish();
    });
    const timeout = window.setTimeout(() => {
      transition?.skipTransition();
      finish();
    }, 150);

    function finish() {
      observer.disconnect();
      window.clearTimeout(timeout);
      if (releaseEditorialCapture === finish) releaseEditorialCapture = undefined;
      resolve();
    }

    releaseEditorialCapture = finish;
    observer.observe(document.body, { childList: true, subtree: true });
  });
}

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

function clearSelectedLink() {
  if (selectedLink) delete selectedLink.dataset.cinemaPicked;
  selectedLink = undefined;
}

export function cancelPendingRoute() {
  clearSelectedLink();
  sequence++;
  releaseEditorialCapture?.();
  transition?.skipTransition();
}

export function observeRouteMotion() {
  const unsubscribe = observeMotionPreference(() => {
    if (!allowsMotion()) {
      releaseEditorialCapture?.();
      transition?.skipTransition();
    }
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
    delete root.dataset.cinemaArrival;
    const fromMasthead = event.currentTarget.closest(".site-masthead");
    const careerEntry =
      fromMasthead && pathname === ROUTES.home && nextRoute.pathname === ROUTES.career;
    const titleRoute = hasEditorialTitle(nextRoute.pathname) ? nextRoute.pathname : undefined;
    if (titleRoute) root.dataset.editorialTitleRoute = titleRoute;
    else delete root.dataset.editorialTitleRoute;
    if (careerEntry) {
      root.dataset.careerEntry = "";
    } else {
      delete root.dataset.careerEntry;
    }
    if (fromMasthead) {
      selectedLink = event.currentTarget;
      selectedLink.dataset.cinemaPicked = "";
    }

    function update() {
      if (stamp !== sequence) return;
      clearSelectedLink();
      if (transition) root.dataset.cinemaArrival = "";
      flushSync(() => {
        beforeCommit?.();
        void navigate(to);
      });
      if (titleRoute && transition) return waitForEditorialCapture(titleRoute);
    }

    function clear() {
      if (transition !== next) return;
      transition = undefined;
      clearSelectedLink();
      delete root.dataset.portfolioRouteMotion;
      delete root.dataset.cinemaArrival;
      delete root.dataset.careerEntry;
      delete root.dataset.editorialTitleRoute;
    }

    let next: ViewTransition;
    try {
      next = document.startViewTransition(update);
    } catch {
      // Some embedded browsers expose the API without allowing a capture.
      transition = undefined;
      clearSelectedLink();
      delete root.dataset.portfolioRouteMotion;
      delete root.dataset.cinemaArrival;
      delete root.dataset.careerEntry;
      delete root.dataset.editorialTitleRoute;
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
