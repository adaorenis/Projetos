"use client";

import clsx from "clsx";
import { type HTMLAttributes, useRef } from "react";
import { useScrollScene } from "./useScrollScene";

export function SectionTransition({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLElement>) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useScrollScene({ scope: sectionRef });

  return (
    <section ref={sectionRef} className={clsx(className)} data-scroll-scene {...props}>
      <div data-scene-shell>{children}</div>
    </section>
  );
}
