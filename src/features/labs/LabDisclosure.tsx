import { useEffect, useRef } from "react";
import type { MouseEvent, ReactNode } from "react";
import { allowsMotion, observeMotionPreference } from "../../app/motionPreference";

type Transition = { animation: Animation; open: boolean };

export function LabDisclosure({ label, children }: { label: string; children: ReactNode }) {
  const details = useRef<HTMLDetailsElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const running = useRef<Transition>();

  useEffect(() => {
    const stop = observeMotionPreference(() => {
      const current = running.current;
      if (!current || allowsMotion()) return;
      running.current = undefined;
      if (details.current) details.current.open = current.open;
      current.animation.cancel();
      content.current?.style.removeProperty("overflow");
    });
    return () => {
      stop();
      running.current?.animation.cancel();
      running.current = undefined;
    };
  }, []);

  function toggle(event: MouseEvent<HTMLElement>) {
    const owner = details.current;
    const body = content.current;
    if (!owner || !body || !allowsMotion() || typeof body.animate !== "function") return;

    event.preventDefault();
    const prior = running.current;
    const open = !(prior?.open ?? owner.open);
    const height = owner.open ? body.getBoundingClientRect().height : 0;
    const opacity = owner.open ? Number(getComputedStyle(body).opacity) : 0;

    prior?.animation.cancel();
    owner.open = true;
    body.style.overflow = "hidden";
    const targetHeight = open ? body.scrollHeight : 0;
    const animation = body.animate(
      [
        { height: `${height}px`, opacity },
        { height: `${targetHeight}px`, opacity: open ? 1 : 0 },
      ],
      { duration: open ? 240 : 180, easing: "cubic-bezier(.2, .7, .25, 1)", fill: "both" },
    );
    running.current = { animation, open };

    animation.onfinish = () => {
      if (running.current?.animation !== animation) return;
      running.current = undefined;
      owner.open = open;
      body.style.removeProperty("overflow");
      animation.cancel();
    };
  }

  return (
    <details ref={details}>
      <summary onClick={toggle}>{label}</summary>
      <div ref={content}>{children}</div>
    </details>
  );
}
