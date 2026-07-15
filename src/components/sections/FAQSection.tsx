"use client";

import { useState } from "react";
import { ScrollWords } from "@/components/motion/ScrollWords";
import type { FAQItem } from "@/types";
import styles from "./FAQSection.module.css";

type FAQSectionProps = {
  items: FAQItem[];
};

export function FAQSection({ items }: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className={styles.accordion}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-panel-${index}`;

        return (
          <div className={styles.item} key={item.question}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
            >
              <ScrollWords as="span" text={item.question} />
              <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
            </button>
            <div id={panelId} className={styles.panel} hidden={!isOpen}>
              <ScrollWords text={item.answer} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
