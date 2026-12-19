import { ROUTES } from "./routes";

const titleRoutes: ReadonlySet<string> = new Set(Object.values(ROUTES));

export function hasEditorialTitle(path: string | undefined) {
  return path !== undefined && titleRoutes.has(path);
}

export function getActiveTitleEntry(path: string) {
  if (typeof document === "undefined") return undefined;
  return document.documentElement.dataset.editorialTitleRoute === path ? path : undefined;
}

export function editorialGraphemes(text: string) {
  if (typeof Intl.Segmenter === "function") {
    return Array.from(
      new Intl.Segmenter("es", { granularity: "grapheme" }).segment(text),
      (item) => item.segment,
    );
  }
  return Array.from(text.normalize("NFC"));
}

export function editorialTiming(text: string, path: string) {
  const glyphs = editorialGraphemes(text).filter((part) => !/^\s$/.test(part)).length;
  const duration = Math.min(1200, Math.max(650, (glyphs - 1) * 48));
  const start = path === ROUTES.home ? 205 : 125;
  return {
    start,
    pace: duration / Math.max(1, glyphs - 1),
    leadDelay: Math.round(start + duration * 0.62),
  };
}
