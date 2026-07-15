"use client";

import { type RefObject } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion-config";
import { useReducedMotion } from "./useReducedMotion";

const parallaxSelector = [
  "img",
  "video",
  "[class*='portrait']",
  "[class*='editorialPhoto']",
  "[class*='wordCloud']",
  "[class*='afterWords']",
].join(",");

type SceneOptions = {
  scope: RefObject<HTMLElement | null>;
};

function getSceneShell(section: HTMLElement) {
  return section.querySelector<HTMLElement>("[data-scene-shell]") ?? section;
}

function setSceneIndex(section: HTMLElement) {
  const scenes = Array.from(document.querySelectorAll<HTMLElement>("[data-scroll-scene]"));
  const index = Math.max(scenes.indexOf(section), 0);

  section.style.setProperty("--scene-z", String(index + 3));
  section.dataset.sceneIndex = String(index + 1);
}

export function useScrollScene({ scope }: SceneOptions) {
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const section = scope.current;

      if (!section) {
        return;
      }

      const shell = getSceneShell(section);
      const parallaxItems = gsap.utils.toArray<HTMLElement>(parallaxSelector, shell);

      setSceneIndex(section);

      const setFinalState = () => {
        gsap.set(section, {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
        });

        gsap.set(shell, {
          autoAlpha: 1,
          y: 0,
          rotateX: 0,
          scale: 1,
          clipPath: "inset(0% 0% 0% 0%)",
          filter: "blur(0px)",
          transformPerspective: 1400,
          transformOrigin: "center bottom",
        });

        gsap.set(parallaxItems, {
          yPercent: 0,
          scale: 1,
        });
      };

      if (reducedMotion || prefersReducedMotion()) {
        setFinalState();
        return;
      }

      const createScene = (isMobile: boolean) => {
        const timeline = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: {
            trigger: section,
            start: isMobile ? "top 104%" : "top 108%",
            end: isMobile ? "top 26%" : "top 18%",
            scrub: isMobile ? 1.05 : 1.38,
            invalidateOnRefresh: true,
          },
        });

        timeline
          .fromTo(
            section,
            {
              autoAlpha: 0,
              y: isMobile ? 22 : 34,
              filter: isMobile ? "blur(4px)" : "blur(7px)",
            },
            {
              autoAlpha: 1,
              y: 0,
              filter: "blur(0px)",
              duration: 0.42,
            },
            0,
          )
          .fromTo(
            shell,
            {
              autoAlpha: 0,
              y: isMobile ? 82 : 142,
              rotateX: isMobile ? -7 : -21,
              scale: isMobile ? 0.985 : 0.94,
              clipPath: isMobile ? "inset(16% 0 5% 0)" : "inset(25% 2% 8% 2%)",
              filter: isMobile ? "blur(9px)" : "blur(18px)",
              transformPerspective: isMobile ? 900 : 1400,
              transformOrigin: "center bottom",
            },
            {
              autoAlpha: 1,
              y: 0,
              rotateX: 0,
              scale: 1,
              clipPath: "inset(0% 0% 0% 0%)",
              filter: "blur(0px)",
              duration: 1,
            },
            0,
          );

        if (parallaxItems.length > 0) {
          gsap.fromTo(
            parallaxItems,
            {
              yPercent: isMobile ? -2 : -6,
              scale: isMobile ? 1.015 : 1.035,
            },
            {
              yPercent: isMobile ? 2 : 7,
              scale: isMobile ? 1.005 : 1.015,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top bottom",
                end: "bottom top",
                scrub: isMobile ? 0.85 : 1.05,
                invalidateOnRefresh: true,
              },
            },
          );
        }
      };

      const matchMedia = gsap.matchMedia();

      matchMedia.add("(max-width: 47.99rem)", () => {
        createScene(true);
      });

      matchMedia.add("(min-width: 48rem)", () => {
        createScene(false);
      });

      return () => {
        matchMedia.revert();
        section.style.removeProperty("--scene-z");
        delete section.dataset.sceneIndex;
        gsap.killTweensOf([section, shell, ...parallaxItems]);
      };
    },
    { scope, dependencies: [reducedMotion] },
  );
}
