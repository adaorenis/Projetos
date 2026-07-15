"use client";

import { useReducedMotion } from "./useReducedMotion";

export function ReducedMotionFallback() {
  const reduced = useReducedMotion();

  if (!reduced) {
    return null;
  }

  return <p className="screen-reader-only">Modo reduzido de animacoes ativo neste site.</p>;
}
