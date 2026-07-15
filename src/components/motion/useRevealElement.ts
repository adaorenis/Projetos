"use client";

import { type RefObject } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion-config";
import { useReducedMotion } from "./useReducedMotion";

type RevealKind = "text" | "media";

type RevealOptions = {
  scope: RefObject<HTMLElement | null>;
  kind?: RevealKind;
  parallaxMedia?: boolean;
};

export function useRevealElement({
  scope,
  kind = "text",
  parallaxMedia = false,
}: RevealOptions) {
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const element = scope.current;

      if (!element) {
        return;
      }

      const media = element.querySelector<HTMLElement>("img, video");

      const setFinalState = () => {
        gsap.set(element, {
          clipPath: "inset(0% 0 0% 0)",
          opacity: 1,
          scale: 1,
          rotateX: 0,
          rotateY: 0,
          y: 0,
          yPercent: 0,
          filter: "blur(0px)",
        });

        if (media) {
          gsap.set(media, {
            yPercent: 0,
            scale: 1,
          });
        }
      };

      if (reducedMotion || prefersReducedMotion()) {
        setFinalState();
        return;
      }

      const createReveal = (isMobile: boolean) => {
        if (kind === "media") {
          gsap.fromTo(
            element,
            {
              clipPath: isMobile ? "inset(30% 0 30% 0)" : "inset(50% 0 50% 0)",
              opacity: 0,
              scale: isMobile ? 1.04 : 1.1,
              rotateX: isMobile ? -10 : -22,
              rotateY: isMobile ? 0 : 4,
              y: isMobile ? 48 : 82,
              transformPerspective: 1100,
              transformOrigin: "center top",
            },
            {
              clipPath: "inset(0% 0 0% 0)",
              opacity: 1,
              scale: 1,
              rotateX: 0,
              rotateY: 0,
              y: 0,
              ease: "power3.out",
              scrollTrigger: {
                trigger: element,
                start: isMobile ? "top 106%" : "top 112%",
                end: isMobile ? "top 48%" : "top 44%",
                scrub: isMobile ? 0.92 : 1.18,
                invalidateOnRefresh: true,
              },
            },
          );

          if (media && parallaxMedia) {
            gsap.fromTo(
              media,
              {
                yPercent: isMobile ? -4 : -8,
                scale: isMobile ? 1.06 : 1.12,
              },
              {
                yPercent: isMobile ? 4 : 8,
                scale: isMobile ? 1.02 : 1.04,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: element,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: isMobile ? 0.75 : 1,
                  invalidateOnRefresh: true,
                },
              },
            );
          }

          return;
        }

        gsap.fromTo(
          element,
          {
            yPercent: isMobile ? 9 : 14,
            opacity: 0,
            clipPath: "inset(0 0 0% 0)",
            filter: isMobile ? "blur(4px)" : "blur(6px)",
          },
          {
            yPercent: 0,
            opacity: 1,
            clipPath: "inset(0 0 0% 0)",
            filter: "blur(0px)",
            ease: "power2.out",
            scrollTrigger: {
              trigger: element,
              start: isMobile ? "top 104%" : "top 108%",
              end: isMobile ? "top 50%" : "top 46%",
              scrub: isMobile ? 0.88 : 1.08,
              invalidateOnRefresh: true,
            },
          },
        );
      };

      const matchMedia = gsap.matchMedia();

      matchMedia.add("(max-width: 47.99rem)", () => {
        createReveal(true);
      });

      matchMedia.add("(min-width: 48rem)", () => {
        createReveal(false);
      });

      return () => {
        matchMedia.revert();
        gsap.killTweensOf(media ? [element, media] : element);
      };
    },
    { scope, dependencies: [kind, parallaxMedia, reducedMotion] },
  );
}
