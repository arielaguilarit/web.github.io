import { useEffect } from "react";
import { allowsMotion, observeMotionPreference } from "./motionPreference";

const sectionCopy = "[data-section-rise] > h2 + p";
const selector =
  '[data-card-reveal], [data-editorial-lead], [data-component-rise="highlight"], ' + sectionCopy;

export function useCardAppearance(pathname: string) {
  useEffect(() => {
    if (typeof IntersectionObserver !== "function") return;
    const root = document.getElementById("main-content");
    if (!root) return;
    let observer: IntersectionObserver | undefined;
    let mutations: MutationObserver | undefined;

    function clear() {
      observer?.disconnect();
      mutations?.disconnect();
      root?.querySelectorAll<HTMLElement>("[data-reveal-state]").forEach((card) => {
        delete card.dataset.revealState;
      });
    }

    function start() {
      clear();
      if (!root || !allowsMotion()) return;
      const seen = new WeakSet<Element>();
      const margin = Math.round(window.innerHeight * 0.16);
      const boundary = () => window.innerHeight - margin;
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting || !(entry.target instanceof HTMLElement)) continue;
            entry.target.dataset.revealState = "entered";
            observer?.unobserve(entry.target);
          }
        },
        { rootMargin: `0px 0px -${margin}px 0px` },
      );
      const scan = () => {
        root.querySelectorAll<HTMLElement>(selector).forEach((card) => {
          if (seen.has(card)) return;
          seen.add(card);
          if (card.matches(sectionCopy) && card.querySelector("a, button, input, select, textarea"))
            return;
          if (card.getBoundingClientRect().top < boundary()) return;
          card.dataset.revealState = "pending";
          observer?.observe(card);
        });
      };
      scan();
      if (typeof MutationObserver === "function") {
        mutations = new MutationObserver(scan);
        mutations.observe(root, { childList: true, subtree: true });
      }
    }

    const settleFocused = (event: FocusEvent) => {
      if (!(event.target instanceof Element)) return;
      const card = event.target.closest<HTMLElement>("[data-card-reveal][data-reveal-state]");
      if (!card) return;
      card.dataset.revealState = "settled";
      observer?.unobserve(card);
    };

    start();
    root.addEventListener("focusin", settleFocused);
    const unsubscribe = observeMotionPreference(start);
    return () => {
      unsubscribe();
      root.removeEventListener("focusin", settleFocused);
      clear();
    };
  }, [pathname]);
}
