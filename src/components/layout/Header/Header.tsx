"use client";

import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navigationItems } from "@/content/navigation";
import { Button } from "@/components/ui/Button";
import { MobileMenu } from "@/components/layout/MobileMenu/MobileMenu";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import styles from "./Header.module.css";

export function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 96);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className={clsx(styles.header, isScrolled && styles.scrolled)}>
        <Link className={styles.brand} href="/" aria-label="Melivora Growth">
          <span className={styles.brandMark} aria-hidden="true">
            <Image src="/media/melivora-mark-clean.png" alt="" width={512} height={512} />
          </span>
          <span className={styles.brandWordmark} aria-hidden="true">
            <Image
              src="/media/melivora-growth-vetor.svg"
              alt=""
              width={1251}
              height={289}
              unoptimized
            />
          </span>
        </Link>

        <nav className={styles.nav} aria-label="Navegação principal">
          {navigationItems.map((item) => (
            <Link
              key={item.href}
              className={clsx(pathname === item.href && styles.active)}
              href={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <Button
            className={styles.desktopCta}
            href={createWhatsAppUrl()}
            target="_blank"
            rel="noreferrer"
            variant="secondary"
          >
            <span>WhatsApp</span>
          </Button>
          <button
            className={styles.menuButton}
            type="button"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsMenuOpen(true)}
          >
            <span />
            <span />
            Menu
          </button>
        </div>
      </header>

      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
}
