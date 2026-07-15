"use client";

import clsx from "clsx";
import { type HTMLAttributes, useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { motionConfig, prefersReducedMotion } from "@/lib/motion-config";
import styles from "./InteractivePanel.module.css";
import { useReducedMotion } from "./useReducedMotion";

export function InteractivePanel({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  const root = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const element = root.current;
    const precise = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (!element || !precise || reducedMotion || prefersReducedMotion()) {
      return;
    }

    const rotateX = gsap.quickTo(element, "rotateX", { duration: 0.5, ease: "power3.out" });
    const rotateY = gsap.quickTo(element, "rotateY", { duration: 0.5, ease: "power3.out" });
    const x = gsap.quickTo(element, "x", { duration: 0.5, ease: "power3.out" });
    const y = gsap.quickTo(element, "y", { duration: 0.5, ease: "power3.out" });

    const onPointerMove = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect();
      const relX = (event.clientX - rect.left) / rect.width - 0.5;
      const relY = (event.clientY - rect.top) / rect.height - 0.5;

      rotateX(gsap.utils.clamp(-motionConfig.maxPanelRotate, motionConfig.maxPanelRotate, relY * -6));
      rotateY(gsap.utils.clamp(-motionConfig.maxPanelRotate, motionConfig.maxPanelRotate, relX * 6));
      x(gsap.utils.clamp(-motionConfig.maxPanelTranslate, motionConfig.maxPanelTranslate, relX * 14));
      y(gsap.utils.clamp(-motionConfig.maxPanelTranslate, motionConfig.maxPanelTranslate, relY * 14));
      element.style.setProperty("--pointer-x", `${relX * 100 + 50}%`);
      element.style.setProperty("--pointer-y", `${relY * 100 + 50}%`);
    };

    const onPointerLeave = () => {
      rotateX(0);
      rotateY(0);
      x(0);
      y(0);
      element.style.setProperty("--pointer-x", "50%");
      element.style.setProperty("--pointer-y", "50%");
    };

    element.addEventListener("pointermove", onPointerMove);
    element.addEventListener("pointerleave", onPointerLeave);

    return () => {
      element.removeEventListener("pointermove", onPointerMove);
      element.removeEventListener("pointerleave", onPointerLeave);
      gsap.killTweensOf(element);
    };
  }, [reducedMotion]);

  return (
    <div ref={root} className={clsx(styles.panel, className)} {...props}>
      {children}
    </div>
  );
}
