import { useEffect } from "react";
import { allowsMotion, observeMotionPreference } from "./motionPreference";

const pointerSelector = "[data-decision-pointer]";

export function useDecisionPointer(pathname: string) {
  useEffect(() => {
    const fine = window.matchMedia?.("(hover: hover) and (pointer: fine)");
    let active: HTMLElement | undefined;
    let animationFrame = 0;
    let pointerX = 0;
    let pointerY = 0;
    let pressed: HTMLElement | undefined;
    let pressTimer = 0;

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

    function releasePress() {
      window.clearTimeout(pressTimer);
      if (pressed) delete pressed.dataset.decisionPressed;
      pressed = undefined;
    }

    function press(event: MouseEvent) {
      if (event.button !== 0 || !allowsMotion() || !(event.target instanceof Element)) return;
      if (event.type === "click" && event.detail !== 0) return;
      const control = event.target.closest<HTMLElement>(
        'a[href][data-decision-pointer="card"], button:not(:disabled)[data-decision-pointer="card"]',
      );
      if (control) flash(control);
    }

    function flash(surface: HTMLElement) {
      if (surface === pressed) return;
      releasePress();
      pressed = surface;
      surface.dataset.decisionPressed = "";
      pressTimer = window.setTimeout(releasePress, 250);
    }

    function touchInfo(event: PointerEvent) {
      if (event.pointerType !== "touch" || !event.isPrimary || !allowsMotion()) return;
      if (!(event.target instanceof Element) || event.target.closest("a, button, input, summary"))
        return;
      const info = event.target.closest<HTMLElement>('[data-card-reveal="info"]');
      if (info) flash(info);
    }

    function clearMotion() {
      reset();
      releasePress();
    }

    document.addEventListener("pointerover", activate, { passive: true });
    document.addEventListener("pointerdown", press, { passive: true });
    document.addEventListener("pointerup", touchInfo, { passive: true });
    document.addEventListener("pointercancel", releasePress, { passive: true });
    document.addEventListener("click", press);
    window.addEventListener("blur", clearMotion);
    const unobserve = observeMotionPreference(clearMotion);
    return () => {
      clearMotion();
      unobserve();
      document.removeEventListener("pointerover", activate);
      document.removeEventListener("pointerdown", press);
      document.removeEventListener("pointerup", touchInfo);
      document.removeEventListener("pointercancel", releasePress);
      document.removeEventListener("click", press);
      window.removeEventListener("blur", clearMotion);
    };
  }, [pathname]);
}
