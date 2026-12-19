import { useEffect } from "react";
import { allowsMotion, observeMotionPreference } from "./motionPreference";

const pointerSelector = "[data-decision-pointer]";

export function useDecisionPointer(pathname: string) {
  useEffect(() => {
    const fine = window.matchMedia?.("(hover: hover) and (pointer: fine)");
    if (!fine) return;
    let active: HTMLElement | undefined;
    let animationFrame = 0;
    let pointerX = 0;
    let pointerY = 0;

    function paint() {
      animationFrame = 0;
      if (!active) return;
      const bounds = active.getBoundingClientRect();
      const unit = (value: number) => Math.max(-1, Math.min(1, value));
      const x = unit(((pointerX - bounds.left) / Math.max(1, bounds.width)) * 2 - 1);
      const y = unit(((pointerY - bounds.top) / Math.max(1, bounds.height)) * 2 - 1);
      active.style.setProperty("--decision-x", x.toFixed(3));
      active.style.setProperty("--decision-y", y.toFixed(3));
    }

    function track(event: PointerEvent) {
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!animationFrame) animationFrame = requestAnimationFrame(paint);
    }

    function reset() {
      if (animationFrame) cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      if (!active) return;
      active.removeEventListener("pointermove", track);
      active.removeEventListener("pointerleave", reset);
      active.removeEventListener("pointercancel", reset);
      active.style.removeProperty("--decision-x");
      active.style.removeProperty("--decision-y");
      delete active.dataset.decisionOver;
      active = undefined;
    }

    function activate(event: PointerEvent) {
      if (event.pointerType !== "mouse" || !fine?.matches || !allowsMotion()) return;
      const surface =
        event.target instanceof Element ? event.target.closest<HTMLElement>(pointerSelector) : null;
      if (!surface || surface === active) return;
      reset();
      active = surface;
      surface.dataset.decisionOver = "";
      surface.addEventListener("pointermove", track, { passive: true });
      surface.addEventListener("pointerleave", reset);
      surface.addEventListener("pointercancel", reset);
      track(event);
    }

    document.addEventListener("pointerover", activate, { passive: true });
    window.addEventListener("blur", reset);
    const unobserve = observeMotionPreference(reset);
    return () => {
      reset();
      unobserve();
      document.removeEventListener("pointerover", activate);
      window.removeEventListener("blur", reset);
    };
  }, [pathname]);
}
