import { useEffect, useState } from "react";
import { allowsMotion, observeMotionPreference } from "../../app/motionPreference";

export function useEditorialRun(enabled = true) {
  const [active, setActive] = useState(
    () => enabled && typeof window !== "undefined" && allowsMotion(),
  );

  useEffect(
    () =>
      observeMotionPreference(() => {
        if (!allowsMotion()) setActive(false);
      }),
    [],
  );

  return { active, finish: () => setActive(false) };
}
