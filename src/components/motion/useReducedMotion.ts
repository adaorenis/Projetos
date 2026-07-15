"use client";

import { useEffect, useState } from "react";
import { getProjectMotionMode } from "@/lib/motion-config";

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const updateMotionMode = () => {
      setReduced(getProjectMotionMode() === "reduced");
    };

    updateMotionMode();
    window.addEventListener("storage", updateMotionMode);
    window.addEventListener("melivora:motion-mode", updateMotionMode);

    return () => {
      window.removeEventListener("storage", updateMotionMode);
      window.removeEventListener("melivora:motion-mode", updateMotionMode);
    };
  }, []);

  return reduced;
}
