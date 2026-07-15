"use client";

import { usePathname } from "next/navigation";
import { type MouseEvent, useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import styles from "./PageTransition.module.css";

function isRouteClick(event: MouseEvent | globalThis.MouseEvent) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return false;
  }

  const target = event.target instanceof Element ? event.target : null;
  const anchor = target?.closest<HTMLAnchorElement>("a[href]");

  if (!anchor || anchor.target || anchor.hasAttribute("download")) {
    return false;
  }

  const url = new URL(anchor.href, window.location.href);
  const currentRoute = `${window.location.pathname}${window.location.search}`;
  const nextRoute = `${url.pathname}${url.search}`;

  return url.origin === window.location.origin && currentRoute !== nextRoute;
}

export function PageTransition() {
  const pathname = usePathname();
  const root = useRef<HTMLDivElement | null>(null);
  const pendingRoute = useRef(false);
  const timeline = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const element = root.current;

    if (!element) {
      return;
    }

    gsap.set(element, {
      autoAlpha: 0,
      clipPath: "inset(0 0 100% 0)",
    });

    const showTransition = () => {
      if (pendingRoute.current) {
        return;
      }

      pendingRoute.current = true;
      timeline.current?.kill();
      timeline.current = gsap.timeline({ defaults: { ease: "power3.out" } });

      timeline.current
        .set(element, {
          autoAlpha: 1,
          clipPath: "inset(0 0 0% 0)",
        })
        .fromTo(
          element.querySelectorAll("[data-route-line]"),
          { scaleX: 0 },
          { scaleX: 1, duration: 0.42, stagger: 0.055 },
          0,
        )
        .fromTo(
          element.querySelector("[data-route-progress]"),
          { scaleX: 0 },
          { scaleX: 0.84, duration: 0.5 },
          0.04,
        );
    };

    const onPointerDown = (event: globalThis.MouseEvent) => {
      if (isRouteClick(event)) {
        showTransition();
      }
    };

    const onClick = (event: globalThis.MouseEvent) => {
      if (isRouteClick(event)) {
        showTransition();
      }
    };

    document.addEventListener("pointerdown", onPointerDown, { capture: true });
    document.addEventListener("click", onClick, { capture: true });

    return () => {
      document.removeEventListener("pointerdown", onPointerDown, { capture: true });
      document.removeEventListener("click", onClick, { capture: true });
      timeline.current?.kill();
      gsap.killTweensOf(element);
    };
  }, []);

  useEffect(() => {
    const element = root.current;

    if (!element || !pendingRoute.current) {
      return;
    }

    pendingRoute.current = false;
    timeline.current?.kill();
    timeline.current = gsap.timeline({
      defaults: { ease: "power4.inOut" },
      onComplete: () => {
        gsap.set(element, {
          autoAlpha: 0,
          clipPath: "inset(0 0 100% 0)",
        });
      },
    });

    timeline.current
      .to(element.querySelector("[data-route-progress]"), {
        scaleX: 1,
        duration: 0.18,
      })
      .to(
        element,
        {
          clipPath: "inset(0 0 100% 0)",
          duration: 0.58,
        },
        0.16,
      );
  }, [pathname]);

  return (
    <div ref={root} className={styles.transition} aria-hidden="true">
      <div className={styles.mark}>
        <span data-route-line />
        <span data-route-line />
        <span data-route-line />
      </div>
      <div className={styles.progress}>
        <span data-route-progress />
      </div>
    </div>
  );
}
