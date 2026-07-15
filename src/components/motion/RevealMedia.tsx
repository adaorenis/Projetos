"use client";

import clsx from "clsx";
import { type HTMLAttributes, useRef } from "react";
import styles from "./RevealMedia.module.css";
import { useRevealElement } from "./useRevealElement";

export function RevealMedia({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  const root = useRef<HTMLDivElement | null>(null);

  useRevealElement({ scope: root, kind: "media", parallaxMedia: true });

  return (
    <div ref={root} className={clsx(styles.root, className)} data-reveal {...props}>
      {children}
    </div>
  );
}
