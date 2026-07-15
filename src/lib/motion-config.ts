export const motionConfig = {
  revealStart: "top 82%",
  revealEnd: "bottom 42%",
  scrub: 0.8,
  ease: "power3.out",
  maxMagneticOffset: 8,
  maxPanelRotate: 2.5,
  maxPanelTranslate: 10,
  maxInnerTranslate: 14,
} as const;

export const reducedMotionMediaQuery = "(prefers-reduced-motion: reduce)" as const;
export const motionModeStorageKey = "melivora-motion-mode" as const;

export type MotionMode = "full" | "reduced";

export function systemPrefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia(reducedMotionMediaQuery).matches
  );
}

export function getProjectMotionMode(): MotionMode {
  if (typeof window === "undefined") {
    return "full";
  }

  const urlMode = new URLSearchParams(window.location.search).get("motion");

  if (urlMode === "full" || urlMode === "reduced") {
    try {
      window.localStorage.setItem(motionModeStorageKey, urlMode);
    } catch {
      // localStorage can be unavailable in restricted browser contexts.
    }

    return urlMode;
  }

  try {
    const storedMode = window.localStorage.getItem(motionModeStorageKey);

    if (storedMode === "reduced") {
      return "reduced";
    }
  } catch {
    return "full";
  }

  return "full";
}

export function prefersReducedMotion() {
  return getProjectMotionMode() === "reduced";
}
