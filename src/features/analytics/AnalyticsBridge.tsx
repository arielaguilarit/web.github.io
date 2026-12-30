import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  hasAnalyticsConsent,
  hasDurableAnalyticsDenial,
  subscribeConsent,
} from "../privacy/consent";
import { analyticsConfigForLocation } from "./config";
import { AnalyticsController } from "./controller";
import { createGtagTransport } from "./gtagTransport";
import { interestActionFromTarget } from "./interest";

let controller: AnalyticsController | undefined;

function getController(): AnalyticsController | undefined {
  const config = analyticsConfigForLocation();
  if (!config) return undefined;
  if (!controller) {
    const allowed = () => Boolean(analyticsConfigForLocation()) && hasAnalyticsConsent();
    controller = new AnalyticsController({
      allowed,
      durableDenial: hasDurableAnalyticsDenial,
      initialReferrer: () => document.referrer,
      reload: () => window.location.reload(),
      transport: createGtagTransport(config, allowed),
    });
  }
  return controller;
}

export function AnalyticsBridge() {
  const { pathname, search } = useLocation();
  const current = getController();

  useLayoutEffect(() => {
    current?.route(pathname, search);
  }, [current, pathname, search]);

  useLayoutEffect(() => {
    if (!current) return;
    const reconcile = () => current.reconcile();
    const unsubscribe = subscribeConsent(reconcile);
    const onClick = (event: MouseEvent) => {
      if (!event.isTrusted || event.button !== 0) return;
      const action = interestActionFromTarget(event.target);
      if (action) current.trackAction(action);
    };
    // Capture the explicit intent before a SPA route change, without delaying
    // or preventing navigation. No keydown/touchend listeners and no replay.
    document.addEventListener("click", onClick, true);
    window.addEventListener("pageshow", reconcile);
    window.addEventListener("focus", reconcile);
    document.addEventListener("visibilitychange", reconcile);
    reconcile();
    // The singleton survives React StrictMode's simulated remount.
    return () => {
      unsubscribe();
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("pageshow", reconcile);
      window.removeEventListener("focus", reconcile);
      document.removeEventListener("visibilitychange", reconcile);
    };
  }, [current]);

  return null;
}
