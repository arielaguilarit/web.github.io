import { useEffect } from "react";
import type { RefObject } from "react";
import { useLocation } from "react-router-dom";
import { allowsMotion, observeMotionPreference } from "../app/motionPreference";

export function useCaseCopyReveal(reading: RefObject<HTMLDivElement>) {
  const { hash } = useLocation();

  useEffect(() => {
    const host = reading.current;
    if (hash || !host || typeof IntersectionObserver !== "function") return;
    const paragraphs = [...host.querySelectorAll<HTMLParagraphElement>("p[data-case-copy]")];
    const seen = new WeakSet<Element>();
    let observer: IntersectionObserver | undefined;

    function clear() {
      observer?.disconnect();
      paragraphs.forEach((paragraph) => delete paragraph.dataset.caseCopyState);
    }

    function start() {
      clear();
      if (!allowsMotion()) return;
      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || !(entry.target instanceof HTMLParagraphElement)) continue;
          observer?.unobserve(entry.target);
          seen.add(entry.target);
          entry.target.dataset.caseCopyState = "entered";
        }
      });
      for (const paragraph of paragraphs) {
        if (seen.has(paragraph)) continue;
        if (paragraph.getBoundingClientRect().top < window.innerHeight) {
          seen.add(paragraph);
        } else {
          paragraph.dataset.caseCopyState = "pending";
          observer.observe(paragraph);
        }
      }
    }

    function exposeFocused(event: FocusEvent) {
      if (!(event.target instanceof Element)) return;
      const paragraph = event.target.closest<HTMLParagraphElement>("p[data-case-copy]");
      if (!paragraph) return;
      seen.add(paragraph);
      observer?.unobserve(paragraph);
      delete paragraph.dataset.caseCopyState;
    }

    function restore(event: PageTransitionEvent) {
      if (event.persisted) clear();
    }

    // Measure after the browser has had a frame to restore its scroll position.
    const scheduled = requestAnimationFrame(start);
    const stopWatching = observeMotionPreference(start);
    host.addEventListener("focusin", exposeFocused);
    window.addEventListener("pageshow", restore);
    return () => {
      cancelAnimationFrame(scheduled);
      stopWatching();
      host.removeEventListener("focusin", exposeFocused);
      window.removeEventListener("pageshow", restore);
      clear();
    };
  }, [hash, reading]);
}
