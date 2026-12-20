import { useState, type AnimationEvent, type CSSProperties } from "react";
import { useEditorialRun } from "./useEditorialRun";
import { editorialGraphemes, editorialPace } from "../../app/editorialTitlePlans";

type EditorialHeadingProps = {
  title: string;
  as?: "h1" | "h2";
  className?: string;
  titleEntry?: string | undefined;
  editorialPath?: string | undefined;
};

export default function EditorialHeading({
  title,
  as: Heading = "h1",
  className,
  titleEntry,
  editorialPath,
}: EditorialHeadingProps) {
  const [entry] = useState(titleEntry);
  const { active: writing, finish: finishWriting } = useEditorialRun();
  const parts = editorialGraphemes(title);
  const total = parts.filter((part) => !/^\s$/.test(part)).length;
  const [originalOnset] = useState(() => {
    if (typeof document === "undefined") return 115;
    const route = document.documentElement.dataset.portfolioRouteMotion;
    return route === "return" ? 313 : route === "outbound" ? 193 : 115;
  });
  const { start, pace } = editorialPath
    ? { start: entry === "/" ? 420 : 110, pace: editorialPace(total) }
    : {
        start: originalOnset,
        pace: Math.min(31, Math.floor((650 - originalOnset) / Math.max(1, total - 1))),
      };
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
      data-title-entry={entry}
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
