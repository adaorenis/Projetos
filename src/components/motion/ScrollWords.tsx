"use client";

import clsx from "clsx";
import {
  type CSSProperties,
  type ElementType,
  type HTMLAttributes,
  useMemo,
  useRef,
} from "react";
import { ScrollTrigger, gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion-config";
import styles from "./ScrollWords.module.css";
import { useReducedMotion } from "./useReducedMotion";

type ScrollWordsProps = HTMLAttributes<HTMLElement> & {
  text: string;
  as?: ElementType;
  highlight?: string[];
  mode?: "type" | "rise";
  start?: string;
  end?: string;
};

export function ScrollWords({
  text,
  as: Tag = "p",
  className,
  highlight = [],
  mode,
  start = "top 112%",
  end = "top 34%",
  style,
  ...props
}: ScrollWordsProps) {
  const root = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();
  const resolvedMode = mode ?? (Tag === "h1" || Tag === "h2" ? "type" : "rise");
  const highlighted = useMemo(
    () => new Set(highlight.map((word) => word.toLowerCase())),
    [highlight],
  );
  const initialWordStyle =
    resolvedMode === "type"
      ? ({
          "--reveal": "0%",
          opacity: 0.04,
          filter: "blur(8px)",
        } as CSSProperties & Record<"--reveal", string>)
      : ({
          opacity: 0,
          filter: "blur(7px)",
          transform: "translate3d(0, 42%, 0)",
        } as CSSProperties);

  useGSAP(
    () => {
      const element = root.current;
      const words = Array.from(element?.querySelectorAll<HTMLElement>("[data-word]") ?? []);

      if (!words.length || !element) {
        return;
      }

      let timeline: gsap.core.Timeline | null = null;
      let rebuildFrame: number | null = null;
      let disposed = false;

      const setInitialState = () => {
        if (resolvedMode === "type") {
          gsap.set(words, {
            "--reveal": "0%",
            opacity: 0.04,
            filter: "blur(8px)",
            yPercent: 0,
          });
        } else {
          gsap.set(words, {
            opacity: 0,
            filter: "blur(7px)",
            yPercent: 42,
          });
        }
      };

      const setFinalState = () => {
        gsap.set(words, {
          "--reveal": "122%",
          opacity: 1,
          filter: "blur(0px)",
          yPercent: 0,
        });
      };

      if (reducedMotion || prefersReducedMotion()) {
        setFinalState();
        return;
      }

      const getLines = () => {
        const lineMap = new Map<number, HTMLElement[]>();

        words.forEach((word) => {
          const lineTop = Math.round(word.offsetTop / 4) * 4;
          lineMap.set(lineTop, [...(lineMap.get(lineTop) ?? []), word]);
        });

        return Array.from(lineMap.entries())
          .sort(([topA], [topB]) => topA - topB)
          .map(([, lineWords]) => lineWords);
      };

      const killTimeline = () => {
        timeline?.scrollTrigger?.kill();
        timeline?.kill();
        timeline = null;
      };

      const buildTimeline = (refreshAfterBuild = false) => {
        const previousProgress = timeline?.progress() ?? null;

        killTimeline();
        gsap.killTweensOf(words);

        if (previousProgress === null) {
          setInitialState();
        }

        timeline = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: {
            trigger: element,
            start,
            end,
            scrub: resolvedMode === "type" ? 1.95 : 1.35,
            invalidateOnRefresh: true,
          },
        });

        getLines().forEach((lineWords, lineIndex) => {
          timeline?.to(
            lineWords,
            resolvedMode === "type"
              ? {
                  "--reveal": "122%",
                  opacity: 1,
                  filter: "blur(0px)",
                  duration: 1.55,
                  stagger: {
                    each: 0.055,
                    ease: "power2.out",
                  },
                }
              : {
                  opacity: 1,
                  filter: "blur(0px)",
                  yPercent: 0,
                  duration: 0.95,
                  stagger: {
                    each: 0.035,
                    ease: "power2.out",
                  },
                },
            lineIndex * (resolvedMode === "type" ? 0.76 : 0.44),
          );
        });

        if (previousProgress !== null) {
          timeline.progress(previousProgress, false);
        }

        if (refreshAfterBuild) {
          ScrollTrigger.refresh();
          timeline.scrollTrigger?.update();
        }
      };

      const scheduleRebuild = () => {
        if (rebuildFrame !== null) {
          return;
        }

        rebuildFrame = window.requestAnimationFrame(() => {
          rebuildFrame = null;

          if (!disposed) {
            buildTimeline(true);
          }
        });
      };

      buildTimeline();

      const resizeObserver =
        typeof ResizeObserver !== "undefined"
          ? new ResizeObserver(scheduleRebuild)
          : null;

      resizeObserver?.observe(element);
      document.fonts?.ready.then(scheduleRebuild);

      return () => {
        disposed = true;

        if (rebuildFrame !== null) {
          window.cancelAnimationFrame(rebuildFrame);
        }

        resizeObserver?.disconnect();
        killTimeline();
        gsap.killTweensOf(words);
      };
    },
    { scope: root, dependencies: [text, start, end, resolvedMode, reducedMotion] },
  );

  const parts = text.split(/(\s+)/);

  return (
    <Tag
      ref={root}
      className={clsx(styles.root, className)}
      data-scroll-words
      data-mode={resolvedMode}
      aria-label={text}
      style={style}
      {...props}
    >
      {parts.map((part, index) => {
        if (/^\s+$/.test(part)) {
          return part;
        }

        const normalized = part.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

        return (
          <span
            key={`${part}-${index}`}
            className={clsx(styles.word, highlighted.has(normalized) && styles.highlight)}
            data-word
            data-mode={resolvedMode}
            style={initialWordStyle}
            aria-hidden="true"
          >
            {part}
          </span>
        );
      })}
    </Tag>
  );
}
