import { publicRoutes } from "./pageLocations";

const titleRoutes: ReadonlySet<string> = new Set(publicRoutes);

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

export function editorialPace(glyphs: number) {
  return Math.min(54, 1200 / Math.max(1, glyphs - 1));
}
