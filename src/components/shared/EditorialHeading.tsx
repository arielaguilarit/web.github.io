import { useState, type AnimationEvent, type CSSProperties } from "react";
import { useEditorialRun } from "./useEditorialRun";

type EditorialHeadingProps = {
  title: string;
  as?: "h1" | "h2";
  className?: string;
};

function graphemes(text: string) {
  if (typeof Intl.Segmenter === "function") {
    return Array.from(
      new Intl.Segmenter("es", { granularity: "grapheme" }).segment(text),
      (item) => item.segment,
    );
  }
  return Array.from(text.normalize("NFC"));
}

export default function EditorialHeading({
  title,
  as: Heading = "h1",
  className,
}: EditorialHeadingProps) {
  const { active: writing, finish: finishWriting } = useEditorialRun();
  const parts = graphemes(title);
  const total = parts.filter((part) => !/^\s$/.test(part)).length;
  const [start] = useState(() => {
    if (typeof document === "undefined") return 115;
    const route = document.documentElement.dataset.portfolioRouteMotion;
    return route === "return" ? 313 : route === "outbound" ? 193 : 115;
  });
  const pace = Math.min(31, Math.floor((650 - start) / Math.max(1, total - 1)));
  let order = 0;

  function finish(event: AnimationEvent<HTMLHeadingElement>) {
    if (
      event.animationName === "editorial-glyph" &&
      event.target instanceof HTMLElement &&
      event.target.dataset.editorialLast === "true"
    ) {
      finishWriting();
    }
  }

  return (
    <Heading
      className={className}
      aria-label={title}
      data-cinema-title
      data-editorial-heading={writing ? "writing" : "ready"}
      onAnimationEnd={finish}
    >
      <span aria-hidden="true">
        {parts.map((part, offset) => {
          if (/^\s$/.test(part)) return part;
          const i = order++;
          return (
            <span
              className="editorial-glyph"
              data-editorial-last={i === total - 1 ? "true" : undefined}
              style={{ "--editorial-delay": `${start + i * pace}ms` } as CSSProperties}
              key={offset}
            >
              {part}
            </span>
          );
        })}
      </span>
    </Heading>
  );
}
