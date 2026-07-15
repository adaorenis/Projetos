"use client";

import clsx from "clsx";
import Link from "next/link";
import {
  type AnchorHTMLAttributes,
  type ReactNode,
  useEffect,
  useRef,
} from "react";
import { gsap } from "@/lib/gsap";
import { motionConfig, prefersReducedMotion } from "@/lib/motion-config";
import styles from "./MagneticButton.module.css";
import { useReducedMotion } from "./useReducedMotion";

type MagneticButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
};

export function MagneticButton({
  href,
  children,
  className,
  ...props
}: MagneticButtonProps) {
  const root = useRef<HTMLAnchorElement | null>(null);
  const reducedMotion = useReducedMotion();
  const isExternal = href.startsWith("http") || href.startsWith("mailto:");
  const classNames = clsx(styles.button, className);

  useEffect(() => {
    const element = root.current;
    const precise = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (!element || !precise || reducedMotion || prefersReducedMotion()) {
      return;
    }

    const quickX = gsap.quickTo(element, "x", {
      duration: 0.35,
      ease: "power3.out",
    });
    const quickY = gsap.quickTo(element, "y", {
      duration: 0.35,
      ease: "power3.out",
    });

    const onPointerMove = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect();
      const x = event.clientX - (rect.left + rect.width / 2);
      const y = event.clientY - (rect.top + rect.height / 2);

      quickX(gsap.utils.clamp(-motionConfig.maxMagneticOffset, motionConfig.maxMagneticOffset, x * 0.16));
      quickY(gsap.utils.clamp(-motionConfig.maxMagneticOffset, motionConfig.maxMagneticOffset, y * 0.16));
    };

    const onPointerLeave = () => {
      quickX(0);
      quickY(0);
    };

    element.addEventListener("pointermove", onPointerMove);
    element.addEventListener("pointerleave", onPointerLeave);

    return () => {
      element.removeEventListener("pointermove", onPointerMove);
      element.removeEventListener("pointerleave", onPointerLeave);
      gsap.killTweensOf(element);
    };
  }, [reducedMotion]);

  if (isExternal) {
    return (
      <a ref={root} className={classNames} href={href} {...props}>
        {children}
      </a>
    );
  }

  return (
    <Link ref={root} className={classNames} href={href} {...props}>
      {children}
    </Link>
  );
}
