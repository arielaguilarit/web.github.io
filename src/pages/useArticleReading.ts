import { useEffect } from "react";
import type { RefObject } from "react";
import { useLocation } from "react-router-dom";
import { allowsMotion, observeMotionPreference } from "../app/motionPreference";

export function articleSectionId(heading: string) {
  return heading
    .normalize("NFD")
    .replace(/\p{Mark}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function useArticleReading(article: RefObject<HTMLElement>, slug: string) {
  const { hash } = useLocation();

  useEffect(() => {
    const reading = article.current;
    if (!reading || typeof IntersectionObserver !== "function") return;
    const blocks = Array.from(reading.querySelectorAll<HTMLElement>("[data-article-reveal]"));
    const seen = new WeakSet<HTMLElement>();
    let observer: IntersectionObserver | undefined;

    const settle = (block: HTMLElement) => {
      observer?.unobserve(block);
      seen.add(block);
      delete block.dataset.articleArrival;
    };

    function start() {
      observer?.disconnect();
      blocks.forEach((block) => delete block.dataset.articleArrival);
      if (!allowsMotion()) return;

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting || !(entry.target instanceof HTMLElement)) continue;
            const block = entry.target;
            if (seen.has(block)) continue;
            seen.add(block);
            observer?.unobserve(block);
            block.dataset.articleArrival = "entered";
          }
        },
        { rootMargin: "0px 0px -8% 0px" },
      );

      for (const block of blocks) {
        if (seen.has(block)) continue;
        if (block.getBoundingClientRect().top < window.innerHeight) {
          settle(block);
        } else {
          observer.observe(block);
        }
      }
    }

    const focusBlock = (event: FocusEvent) => {
      if (!(event.target instanceof Element)) return;
      const block =
        event.target.closest<HTMLElement>("[data-article-reveal]") ??
        event.target.querySelector<HTMLElement>("[data-article-reveal]");
      if (block) settle(block);
    };

    start();
    reading.addEventListener("focusin", focusBlock);
    const stopWatching = observeMotionPreference(start);
    return () => {
      stopWatching();
      reading.removeEventListener("focusin", focusBlock);
      observer?.disconnect();
      blocks.forEach((block) => delete block.dataset.articleArrival);
    };
  }, [article, slug]);

  useEffect(() => {
    if (!hash) return;
    try {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (!target || !article.current?.contains(target)) return;
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: "start", behavior: "instant" });
    } catch {
      // Invalid URL fragments have no target.
    }
  }, [article, hash, slug]);
}
