"use client";

import Image from "next/image";
import { type PointerEvent, useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion-config";
import styles from "./KineticPortraitStack.module.css";

const portraits = [
  {
    src: "/media/founder-amber.png",
    alt: "Retrato editorial com luz dourada",
    label: "Ataque",
  },
  {
    src: "/media/founder-direct.png",
    alt: "Retrato frontal em preto e branco",
    label: "Controle",
  },
  {
    src: "/media/founder-cap.png",
    alt: "Retrato escuro com boné preto",
    label: "Leitura",
  },
];

export function KineticPortraitStack() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const root = rootRef.current;

      if (!root) {
        return;
      }

      const cards = Array.from(root.querySelectorAll<HTMLElement>("[data-portrait-card]"));

      if (reducedMotion || prefersReducedMotion()) {
        gsap.set(cards, {
          yPercent: 0,
          opacity: 1,
          rotateZ: (index) => [-4, 1.5, 5][index] ?? 0,
          clipPath: "inset(0% 0 0% 0)",
        });
        return;
      }

      gsap.fromTo(
        "[data-portrait-card]",
        {
          yPercent: 24,
          opacity: 0,
          rotateZ: 0,
          clipPath: "inset(18% 0 18% 0)",
        },
        {
          yPercent: 0,
          opacity: 1,
          rotateZ: (index) => [-4, 1.5, 5][index] ?? 0,
          clipPath: "inset(0% 0 0% 0)",
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
        },
      );

      gsap.to("[data-portrait-card]", {
        y: (index) => [-42, 24, -18][index] ?? 0,
        rotateZ: (index) => [-8, 0, 8][index] ?? 0,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 76%",
          end: "bottom top",
          scrub: 0.9,
          invalidateOnRefresh: true,
        },
      });
    },
    { scope: rootRef, dependencies: [reducedMotion] },
  );

  useEffect(() => {
    const root = rootRef.current;

    return () => {
      const cards = root?.querySelectorAll<HTMLElement>("[data-portrait-card]");

      if (cards) {
        gsap.killTweensOf(cards);
      }
    };
  }, []);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const root = rootRef.current;
    const precise = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (!root || !precise || reducedMotion || prefersReducedMotion()) {
      return;
    }

    const rect = root.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;

    root.querySelectorAll<HTMLElement>("[data-portrait-card]").forEach((card, index) => {
      const force = index + 1;
      gsap.to(card, {
        x: relX * 20 * force,
        y: relY * -14 * force,
        rotateY: relX * 6,
        rotateX: relY * -5,
        duration: 0.45,
        ease: "power3.out",
        overwrite: true,
      });
    });
  };

  const handlePointerLeave = () => {
    if (reducedMotion || prefersReducedMotion()) {
      return;
    }

    rootRef.current?.querySelectorAll<HTMLElement>("[data-portrait-card]").forEach((card) => {
      gsap.to(card, {
        x: 0,
        y: 0,
        rotateX: 0,
        rotateY: 0,
        duration: 0.55,
        ease: "power3.out",
      });
    });
  };

  return (
    <div
      ref={rootRef}
      className={styles.stack}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className={styles.orbit} aria-hidden="true" />
      {portraits.map((portrait, index) => (
        <figure
          key={portrait.src}
          className={styles.card}
          data-portrait-card
          data-index={index}
        >
          <Image src={portrait.src} alt={portrait.alt} fill priority={index === 0} sizes="(max-width: 768px) 78vw, 32vw" />
          <figcaption>
            <span>{portrait.label}</span>
          </figcaption>
        </figure>
      ))}
      <div className={styles.readout} aria-hidden="true">
        <span>01</span>
        <span>Resistência estratégica</span>
      </div>
    </div>
  );
}
