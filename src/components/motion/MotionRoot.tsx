"use client";

import Lenis from "lenis";
import { type PropsWithChildren, useEffect, useRef } from "react";
import { PageTransition } from "@/components/layout/PageTransition/PageTransition";
import { ScrollProgress } from "@/components/layout/ScrollProgress/ScrollProgress";
import { Preloader } from "@/components/sections/Preloader";
import { ScrollTrigger, gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion-config";
import { AmbientField } from "./AmbientField";
import { CustomCursor } from "./CustomCursor";
import { ReducedMotionFallback } from "./ReducedMotionFallback";
import { useMotionPointerVars } from "./useMotionPointerVars";
import { useReducedMotion } from "./useReducedMotion";

export function MotionRoot({ children }: PropsWithChildren) {
  const lenisRef = useRef<Lenis | null>(null);
  const reducedMotion = useReducedMotion();

  useMotionPointerVars();

  useEffect(() => {
    document.documentElement.dataset.motion = reducedMotion ? "reduced" : "full";
  }, [reducedMotion]);

  useGSAP(
    () => {
      const refreshFrame = window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });

      if (reducedMotion || prefersReducedMotion()) {
        return () => {
          window.cancelAnimationFrame(refreshFrame);
        };
      }

      const lenis = new Lenis({
        autoRaf: false,
        duration: 0.82,
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: 1,
        touchMultiplier: 1,
      });

      lenisRef.current = lenis;

      const updateScrollTrigger = () => {
        ScrollTrigger.update();
      };

      const raf = (time: number) => {
        lenis.raf(time * 1000);
      };

      lenis.on("scroll", updateScrollTrigger);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);

      return () => {
        window.cancelAnimationFrame(refreshFrame);
        lenis.off("scroll", updateScrollTrigger);
        gsap.ticker.remove(raf);
        lenis.destroy();
        lenisRef.current = null;
      };
    },
    { dependencies: [reducedMotion] },
  );

  return (
    <>
      <ReducedMotionFallback />
      <Preloader />
      <AmbientField />
      <CustomCursor />
      <PageTransition />
      <ScrollProgress />
      {children}
    </>
  );
}
