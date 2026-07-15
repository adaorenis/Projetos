"use client";

import { type PointerEvent, useEffect, useRef } from "react";
import Image from "next/image";
import { ScrollWords } from "@/components/motion/ScrollWords";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { KineticPortraitStack } from "@/components/sections/KineticPortraitStack";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { WhatsAppCTA } from "@/components/ui/WhatsAppCTA";
import { homeContent } from "@/content/home";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion-config";
import styles from "./HomeSections.module.css";

export function HeroSection() {
  const root = useRef<HTMLElement | null>(null);
  const media = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const section = root.current;
      const visual = media.current;

      if (!section || !visual) {
        return;
      }

      const copy = section.querySelector<HTMLElement>("[data-hero-copy]");
      const thread = section.querySelector<HTMLElement>("[data-hero-thread]");
      const masks = gsap.utils.toArray<HTMLElement>(
        "[data-hero-mask]:not([data-scroll-words])",
        section,
      );

      if (reducedMotion || prefersReducedMotion()) {
        gsap.set(copy, { y: 0, opacity: 1 });
        gsap.set(visual, { x: 0, y: 0, scale: 1 });
        gsap.set(thread, { scaleX: 1, transformOrigin: "left center" });
        gsap.set(masks, {
          yPercent: 0,
          opacity: 1,
          clipPath: "inset(0 0 0% 0)",
        });
        return;
      }

      gsap.set(copy, { y: 0, opacity: 1 });
      gsap.set(masks, {
        yPercent: 0,
        opacity: 1,
        clipPath: "inset(0 0 0% 0)",
      });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });

      timeline
        .fromTo(
          copy,
          { y: 0, opacity: 1 },
          { y: -72, opacity: 0.28, ease: "none" },
          0,
        )
        .fromTo(visual, { scale: 1.03 }, { scale: 0.94, ease: "none" }, 0)
        .fromTo(
          thread,
          { scaleX: 0, transformOrigin: "left center" },
          { scaleX: 1, ease: "none" },
          0.05,
        );

      if (masks.length > 0) {
        gsap.fromTo(
          masks,
          { yPercent: 18, opacity: 0, clipPath: "inset(0 0 100% 0)" },
          {
            yPercent: 0,
            opacity: 1,
            clipPath: "inset(0 0 0% 0)",
            duration: 0.9,
            stagger: 0.06,
            ease: "power3.out",
          },
        );
      }
    },
    { scope: root, dependencies: [reducedMotion] },
  );

  useEffect(() => {
    const visual = media.current;

    return () => {
      if (visual) {
        gsap.killTweensOf(visual);
      }
    };
  }, []);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const visual = media.current;
    const precise = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (!visual || !precise || reducedMotion || prefersReducedMotion()) {
      return;
    }

    const rect = visual.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;

    gsap.to(visual, {
      x: relX * 10,
      y: relY * 10,
      duration: 0.45,
      ease: "power3.out",
      overwrite: true,
    });
  };

  const handlePointerLeave = () => {
    if (media.current && !reducedMotion && !prefersReducedMotion()) {
      gsap.to(media.current, { x: 0, y: 0, duration: 0.45, ease: "power3.out" });
    }
  };

  return (
    <section ref={root} className={styles.hero}>
      <Container className={styles.heroGrid}>
        <div className={styles.heroCopy} data-hero-copy>
          <ScrollWords
            as="p"
            className={styles.eyebrow}
            text={homeContent.hero.eyebrow}
            data-hero-mask
          />
          <ScrollWords
            as="h1"
            text="Crescimento que não recua."
            highlight={["recua"]}
            data-hero-mask
          />
          <div className={styles.heroThread} data-hero-thread aria-hidden="true" />
          <ScrollWords
            className={styles.heroBody}
            text={homeContent.hero.body}
            data-hero-mask
          />
          <div className={styles.heroActions} data-hero-mask>
            <WhatsAppCTA eventName="hero_whatsapp_click">
              {homeContent.hero.primaryCta}
            </WhatsAppCTA>
            <Button href="#pensamento" variant="ghost">
              {homeContent.hero.secondaryCta}
            </Button>
          </div>
        </div>

        <div
          ref={media}
          className={styles.heroMedia}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          data-hero-mask
        >
          <div className={styles.heroPulse} aria-hidden="true" />
          <Image
            className={styles.heroBeast}
            src="/media/melivora-mark-clean.png"
            alt=""
            width={1280}
            height={1280}
            aria-hidden="true"
            priority
          />
          <KineticPortraitStack />
          <div className={styles.heroSignal}>
            <span>Diagnóstico</span>
            <span>Execução</span>
            <span>Ajuste</span>
          </div>
        </div>
      </Container>
    </section>
  );
}
