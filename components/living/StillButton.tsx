"use client";

import { useSyncExternalStore } from "react";
import { useLanguage } from "@/lib/i18n";
import { isStill, onStill, setStill } from "./still";

/** Stops the rain and the leaves, and remembers it (WCAG 2.2.2). Hidden under reduced motion,
 *  where nothing starts. */
export function StillButton() {
  const { strings } = useLanguage();
  const still = useSyncExternalStore(onStill, isStill, () => false);
  return (
    <button type="button" onClick={() => setStill(!still)} className="still-button">
      {still ? strings.home.playMotion : strings.home.pauseMotion}
    </button>
  );
}
