import clsx from "clsx";
import type { HTMLAttributes } from "react";
import { ScrollWords } from "@/components/motion/ScrollWords";
import styles from "./SectionLabel.module.css";

export function SectionLabel({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  if (typeof children === "string") {
    return (
      <ScrollWords
        as="p"
        className={clsx(styles.label, className)}
        text={children}
        {...props}
      />
    );
  }

  return <p className={clsx(styles.label, className)} {...props}>{children}</p>;
}
