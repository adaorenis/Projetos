"use client";

import type { CSSProperties } from "react";
import styles from "./AmbientField.module.css";

const shapeKinds = ["dot", "square", "diamond", "ellipse", "line", "ring"] as const;

type ShapeKind = (typeof shapeKinds)[number];
type ShapeStyle = CSSProperties & Record<`--${string}`, string>;

const shapes = Array.from({ length: 56 }, (_, index) => {
  const kind = shapeKinds[index % shapeKinds.length] as ShapeKind;
  const force = String((index % 4) + 1);
  const isLine = kind === "line";
  const isEllipse = kind === "ellipse";
  const isRing = kind === "ring";
  const width = isLine
    ? `${4 + (index % 7) * 0.62}rem`
    : isEllipse
      ? `${1.8 + (index % 6) * 0.62}rem`
      : isRing
        ? `${1.25 + (index % 5) * 0.48}rem`
        : `${1.05 + (index % 7) * 0.34}rem`;
  const height = isLine
    ? `${1 + (index % 2)}px`
    : isEllipse
      ? `${0.36 + (index % 4) * 0.22}rem`
      : width;
  const left = ((index * 17 + (index % 5) * 11) % 108) - 4;
  const staticTop = ((index * 13 + (index % 6) * 7) % 96) + 2;
  const duration = 8.5 + (index % 13) * 1.15;
  const delay = -((index * 1.73) % duration);
  const driftStart = `${((index % 7) - 3) * 0.9}rem`;
  const driftEnd = `${(((index + 3) % 9) - 4) * 1.35}rem`;
  const tone = index % 8 === 0 ? "gold" : "bone";

  return {
    force,
    kind,
    tone,
    style: {
      "--delay": `${delay}s`,
      "--drift-end": driftEnd,
      "--drift-start": driftStart,
      "--duration": `${duration}s`,
      "--height": height,
      "--left": `${left}%`,
      "--opacity": `${0.38 + (index % 6) * 0.07}`,
      "--static-top": `${staticTop}%`,
      "--width": width,
    } as ShapeStyle,
  };
});

export function AmbientField() {
  return (
    <div className={styles.field} aria-hidden="true">
      {shapes.map((shape, index) => (
        <span
          key={`${shape.kind}-${index}`}
          className={styles.shape}
          data-force={shape.force}
          data-kind={shape.kind}
          data-tone={shape.tone}
          style={shape.style}
        >
          <span className={styles.shapeInner} />
        </span>
      ))}
    </div>
  );
}
