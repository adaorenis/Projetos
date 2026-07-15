"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { ScrollTrigger, gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion-config";
import styles from "./Preloader.module.css";

const LOGO_SRC = "/media/melivora-growth-vetor.svg";

const CHARGE_STOPS = [
  { right: 86, x: 0.14, duration: 0.27 },
  { right: 73, x: 0.27, duration: 0.27 },
  { right: 62, x: 0.38, duration: 0.22 },
  { right: 55, x: 0.45, duration: 0.16 },
  { right: 42, x: 0.58, duration: 0.28 },
  { right: 29, x: 0.71, duration: 0.28 },
  { right: 16, x: 0.84, duration: 0.28 },
  { right: 0, x: 1, duration: 0.36 },
] as const;

const GLITCH_TIMES = [
  { at: 0.74, offset: 8 },
  { at: 1.36, offset: 12 },
  { at: 2.03, offset: 9 },
  { at: 2.42, offset: 6 },
] as const;

export function Preloader() {
  const [shouldRender, setShouldRender] = useState(true);
  const root = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || prefersReducedMotion()) {
      const frame = requestAnimationFrame(() => setShouldRender(false));

      return () => cancelAnimationFrame(frame);
    }

    document.documentElement.dataset.loading = "true";

    return () => {
      delete document.documentElement.dataset.loading;
      delete document.documentElement.dataset.preloaderExiting;
    };
  }, [reducedMotion]);

  useGSAP(
    () => {
      if (!shouldRender || !root.current || reducedMotion || prefersReducedMotion()) {
        return;
      }

      const element = root.current;
      const stage = element.querySelector<HTMLElement>("[data-preload-stage]");
      const logoShell = element.querySelector<HTMLElement>("[data-preload-logo]");
      const baseLogo = element.querySelector<HTMLElement>("[data-preload-base]");
      const charge = element.querySelector<HTMLElement>("[data-preload-charge]");
      const chargeGlow = element.querySelector<HTMLElement>("[data-preload-charge-glow]");
      const exitBloom = element.querySelector<HTMLElement>("[data-preload-exit-bloom]");
      const scan = element.querySelector<HTMLElement>("[data-preload-scan]");
      const progress = element.querySelector<HTMLElement>("[data-preload-progress]");
      const glitchTop = element.querySelector<HTMLElement>("[data-glitch-top]");
      const glitchBottom = element.querySelector<HTMLElement>("[data-glitch-bottom]");
      const glitchLine = element.querySelector<HTMLElement>("[data-glitch-line]");
      const pageTargets = Array.from(
        document.querySelectorAll<HTMLElement>("body > a.skip-link, header, main, footer"),
      );

      if (
        !stage ||
        !logoShell ||
        !baseLogo ||
        !charge ||
        !chargeGlow ||
        !exitBloom ||
        !scan ||
        !progress ||
        !glitchTop ||
        !glitchBottom ||
        !glitchLine
      ) {
        setShouldRender(false);
        return;
      }

      gsap.set(pageTargets, {
        autoAlpha: 0.62,
        filter: "blur(18px)",
        scale: 1.012,
        transformOrigin: "center top",
      });
      gsap.set(stage, { autoAlpha: 0, y: 12, scale: 0.99, filter: "blur(7px)" });
      gsap.set(baseLogo, { autoAlpha: 0.34, filter: "grayscale(1) brightness(0.42)" });
      gsap.set(charge, {
        autoAlpha: 1,
        clipPath: "inset(0 100% 0 0)",
        filter: "blur(7px) brightness(0.9)",
      });
      gsap.set(chargeGlow, { autoAlpha: 0, x: -36, scale: 0.72 });
      gsap.set([glitchTop, glitchBottom, glitchLine], { autoAlpha: 0, x: 0, y: 0 });
      gsap.set(scan, { autoAlpha: 0, xPercent: -140 });
      gsap.set(progress, { scaleX: 0, transformOrigin: "left center" });
      gsap.set(exitBloom, { autoAlpha: 0, scale: 0.42 });

      const timeline = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: () => {
          delete document.documentElement.dataset.loading;
          delete document.documentElement.dataset.preloaderExiting;
          gsap.set(pageTargets, { clearProps: "filter,opacity,visibility,transform" });
          setShouldRender(false);
        },
      });

      timeline
        .to(
          stage,
          { autoAlpha: 1, y: 0, scale: 1, filter: "blur(0px)", duration: 0.32 },
          0,
        )
        .to(progress, { scaleX: 1, duration: 2.6, ease: "power1.inOut" }, 0.28)
        .to(chargeGlow, { autoAlpha: 0.88, duration: 0.18, ease: "power2.out" }, 0.34)
        .to(
          scan,
          { autoAlpha: 0.95, xPercent: 690, duration: 2.12, ease: "power2.out" },
          0.34,
        )
        .to(scan, { autoAlpha: 0, duration: 0.26, ease: "power2.out" }, 2.34);

      let revealStart = 0.42;

      CHARGE_STOPS.forEach((stop, index) => {
        const blur = Math.max(0, 5.8 - index * 0.82);
        const brightness = 0.94 + index * 0.022;

        timeline
          .to(
            charge,
            {
              clipPath: `inset(0 ${stop.right}% 0 0)`,
              filter: `blur(${blur}px) brightness(${brightness})`,
              duration: stop.duration,
              ease: "power1.inOut",
            },
            revealStart,
          )
          .to(
            chargeGlow,
            {
              x: () => logoShell.offsetWidth * stop.x,
              scale: 0.8 + stop.x * 0.34,
              duration: stop.duration,
              ease: "power1.inOut",
            },
            revealStart,
          );

        revealStart += stop.duration;
      });

      GLITCH_TIMES.forEach(({ at, offset }) => {
        timeline
          .set([glitchTop, glitchBottom, glitchLine], { autoAlpha: 1 }, at)
          .to(
            glitchTop,
            { x: -offset, y: -3, filter: "brightness(1.45) contrast(1.28)", duration: 0.045, ease: "none" },
            at,
          )
          .to(
            glitchBottom,
            { x: offset, y: 3, filter: "brightness(1.32) contrast(1.22)", duration: 0.045, ease: "none" },
            at,
          )
          .to(
            glitchLine,
            { scaleX: 1, autoAlpha: 0.84, duration: 0.045, ease: "none" },
            at,
          )
          .to(logoShell, { x: offset > 10 ? -1.6 : 1.2, duration: 0.035, yoyo: true, repeat: 1 }, at)
          .to(
            [glitchTop, glitchBottom, glitchLine],
            { x: 0, y: 0, autoAlpha: 0, filter: "brightness(1) contrast(1)", duration: 0.09, ease: "power2.out" },
            at + 0.075,
          );
      });

      timeline
        .to(baseLogo, { autoAlpha: 0.08, duration: 0.42, ease: "power2.out" }, 1.7)
        .to(charge, { filter: "blur(0px) brightness(1.08)", duration: 0.28 }, 2.48)
        .to(chargeGlow, { autoAlpha: 0, scale: 1.18, duration: 0.26, ease: "power2.out" }, 2.64)
        .call(() => {
          delete document.documentElement.dataset.loading;
          document.documentElement.dataset.preloaderExiting = "true";
          ScrollTrigger.refresh();
        }, undefined, 2.86)
        .to(
          exitBloom,
          {
            autoAlpha: 0.64,
            scale: 1.18,
            duration: 0.42,
            ease: "power2.out",
          },
          2.86,
        )
        .to(
          pageTargets,
          {
            autoAlpha: 1,
            filter: "blur(0px)",
            scale: 1,
            duration: 1.5,
            ease: "power3.out",
          },
          2.86,
        )
        .to(
          logoShell,
          {
            y: -8,
            scale: 1.1,
            filter: "blur(12px)",
            autoAlpha: 0,
            duration: 0.72,
            ease: "power2.inOut",
          },
          3,
        )
        .to(
          element,
          {
            autoAlpha: 0,
            scale: 1.035,
            filter: "blur(16px)",
            duration: 1.5,
            ease: "power3.inOut",
          },
          2.86,
        );

      return () => {
        delete document.documentElement.dataset.loading;
        delete document.documentElement.dataset.preloaderExiting;
        timeline.kill();
        gsap.killTweensOf([
          element,
          stage,
          logoShell,
          baseLogo,
          charge,
          chargeGlow,
          exitBloom,
          scan,
          progress,
          glitchTop,
          glitchBottom,
          glitchLine,
          ...pageTargets,
        ]);
        gsap.set(pageTargets, { clearProps: "filter,opacity,visibility,transform" });
      };
    },
    { scope: root, dependencies: [shouldRender, reducedMotion] },
  );

  if (!shouldRender) {
    return null;
  }

  return (
    <div ref={root} className={styles.preloader} aria-hidden="true">
      <div className={styles.exitBloom} data-preload-exit-bloom />
      <div className={styles.stage} data-preload-stage>
        <div className={styles.logoShell} data-preload-logo>
          <Image
            className={`${styles.logoImage} ${styles.logoBase}`}
            src={LOGO_SRC}
            alt=""
            fill
            priority
            sizes="(max-width: 768px) 82vw, 41rem"
            unoptimized
            data-preload-base
          />
          <span className={styles.logoCharge} data-preload-charge />
          <span className={styles.chargeGlow} data-preload-charge-glow />
          <span className={`${styles.glitchSlice} ${styles.glitchTop}`} data-glitch-top />
          <span className={`${styles.glitchSlice} ${styles.glitchBottom}`} data-glitch-bottom />
          <span className={styles.glitchLine} data-glitch-line />
          <span className={styles.logoScan} data-preload-scan />
        </div>
        <div className={styles.progress}>
          <span data-preload-progress />
        </div>
      </div>
    </div>
  );
}
