import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { WhatsAppCTA } from "@/components/ui/WhatsAppCTA";
import styles from "./InternalPage.module.css";

type InternalPageProps = {
  label: string;
  title: string;
  description: string;
  children?: ReactNode;
};

export function InternalPage({
  label,
  title,
  description,
  children,
}: InternalPageProps) {
  return (
    <article className={styles.page}>
      <Container className={styles.hero}>
        <SectionLabel>{label}</SectionLabel>
        <h1>{title}</h1>
        <p>{description}</p>
        <div className={styles.actions}>
          <WhatsAppCTA>Quero uma análise inicial</WhatsAppCTA>
          <Link href="/servicos">Ver serviços</Link>
        </div>
      </Container>
      {children && <Container className={styles.content}>{children}</Container>}
    </article>
  );
}
