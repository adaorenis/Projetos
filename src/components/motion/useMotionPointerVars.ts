"use client";

import { useEffect } from "react";
import { prefersReducedMotion } from "@/lib/motion-config";

const pointerForces = [
  { x: 14, y: 10, r: 3 },
  { x: 24, y: 16, r: 5 },
  { x: 36, y: 23, r: 7 },
  { x: 50, y: 32, r: 10 },
] as const;

export function useMotionPointerVars() {
  useEffect(() => {
    const root = document.documentElement;
    const precise = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (!precise) {
      root.dataset.cursorState = "default";
      return;
    }

    const setAmbientForces = (relX: number, relY: number, enabled: boolean) => {
      pointerForces.forEach((force, index) => {
        const level = index + 1;
        root.style.setProperty(`--pointer-x-${level}`, `${enabled ? relX * force.x : 0}px`);
        root.style.setProperty(`--pointer-y-${level}`, `${enabled ? relY * force.y : 0}px`);
        root.style.setProperty(`--pointer-r-${level}`, `${enabled ? relX * force.r : 0}deg`);
      });
    };

    const updatePointer = (clientX: number, clientY: number) => {
      const relX = clientX / window.innerWidth - 0.5;
      const relY = clientY / window.innerHeight - 0.5;
      const target = document.elementFromPoint(clientX, clientY);
      const interactive = target?.closest("a, button, input, textarea, select, [data-cursor]");
      const ambientEnabled = !prefersReducedMotion();

      root.style.setProperty("--mouse-x", `${clientX}px`);
      root.style.setProperty("--mouse-y", `${clientY}px`);
      root.style.setProperty("--pointer-nx", relX.toFixed(4));
      root.style.setProperty("--pointer-ny", relY.toFixed(4));
      root.dataset.cursorState = interactive ? "active" : "default";
      setAmbientForces(relX, relY, ambientEnabled);
    };

    const onPointerMove = (event: PointerEvent) => {
      updatePointer(event.clientX, event.clientY);
    };

    const onMouseMove = (event: MouseEvent) => {
      updatePointer(event.clientX, event.clientY);
    };

    const onPointerLeave = () => {
      root.dataset.cursorState = "default";
      root.style.setProperty("--pointer-nx", "0");
      root.style.setProperty("--pointer-ny", "0");
      setAmbientForces(0, 0, false);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerover", onPointerMove, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerover", onPointerMove);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      onPointerLeave();
    };
  }, []);
}
