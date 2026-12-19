import { useEditorialRun } from "./useEditorialRun";

type EditorialChapterProps = {
  label: string;
  className: string;
};

const glyphPairs: Record<string, string> = {
  a: "e",
  b: "d",
  c: "o",
  d: "b",
  e: "a",
  f: "t",
  g: "q",
  h: "n",
  i: "l",
  j: "i",
  k: "r",
  l: "i",
  m: "n",
  n: "m",
  o: "c",
  p: "b",
  q: "g",
  r: "n",
  s: "c",
  t: "f",
  u: "v",
  v: "u",
  w: "v",
  x: "y",
  y: "v",
  z: "s",
};

function substitutions(letters: string[], selected: number[]) {
  return letters
    .map((glyph, index) => {
      if (!selected.includes(index)) return glyph;
      const pair = glyphPairs[glyph.toLowerCase()];
      if (!pair) return glyph;
      return glyph === glyph.toUpperCase() ? pair.toUpperCase() : pair;
    })
    .join("");
}

export default function EditorialChapter({ label, className }: EditorialChapterProps) {
  const letters = Array.from(label);
  const eligible = letters.flatMap((glyph, index) => (/^[a-z]$/i.test(glyph) ? [index] : []));
  const early = eligible[Math.floor(eligible.length * 0.23)];
  const late = eligible[Math.floor(eligible.length * 0.67)];
  const enabled =
    letters.length <= 24 && early !== undefined && late !== undefined && early !== late;
  const { active, finish } = useEditorialRun(enabled);

  return (
    <p
      className={className}
      data-cinema-kicker
      data-editorial-chapter={active ? "decoding" : "ready"}
    >
      <span className="editorial-chapter-ink">
        <span
          className="editorial-chapter-final"
          onAnimationEnd={(event) => {
            if (event.animationName === "editorial-chapter-restored") finish();
          }}
        >
          {label}
        </span>
        {active && enabled && (
          <span className="editorial-chapter-masks" aria-hidden="true">
            <span className="editorial-chapter-mask editorial-chapter-mask-first">
              {substitutions(letters, [early, late])}
            </span>
            <span className="editorial-chapter-mask editorial-chapter-mask-last">
              {substitutions(letters, [late])}
            </span>
          </span>
        )}
      </span>
    </p>
  );
}
