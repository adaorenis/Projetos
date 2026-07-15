"use client";

import clsx from "clsx";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { navigationItems } from "@/content/navigation";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import styles from "./MobileMenu.module.css";

type MobileMenuProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <div
      id="mobile-menu"
      className={clsx(styles.menu, isOpen && styles.open)}
      aria-hidden={!isOpen}
      data-lenis-prevent
    >
      <div className={styles.topline}>
        <span>Menu</span>
        <button ref={closeButtonRef} type="button" onClick={onClose}>
          Fechar
        </button>
      </div>

      <nav className={styles.nav} aria-label="Navegação mobile">
        {navigationItems.map((item) => (
          <Link key={item.href} href={item.href} onClick={onClose}>
            {item.label}
          </Link>
        ))}
      </nav>

      <a
        className={styles.cta}
        href={createWhatsAppUrl()}
        target="_blank"
        rel="noreferrer"
        onClick={onClose}
      >
        Conversar com a Melivora
      </a>
    </div>
  );
}
