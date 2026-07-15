"use client";

import { useRef } from "react";
import { ScrollTrigger, gsap, useGSAP } from "@/lib/gsap";
import styles from "./ScrollProgress.module.css";

export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement | null>(null);

  useGSAP(() => {
    const bar = barRef.current;

    if (!bar) {
      return;
    }

    gsap.set(bar, { scaleX: 0, transformOrigin: "left center" });
    const setProgress = gsap.quickTo(bar, "scaleX", {
      duration: 0.12,
      ease: "none",
    });

    const trigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        setProgress(self.progress);
      },
    });

    return () => {
      trigger.kill();
      gsap.killTweensOf(bar);
    };
  }, []);

  return (
    <div className={styles.track} aria-hidden="true">
      <div ref={barRef} className={styles.bar} />
    </div>
  );
}
