import Link from "next/link";
import Image from "next/image";
import { navigationItems } from "@/content/navigation";
import { services } from "@/content/services";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import { Container } from "@/components/ui/Container";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <Container className={styles.inner}>
        <div className={styles.statement}>
          <div className={styles.footerBrand}>
            <Image src="/media/melivora-mark-clean.png" alt="" width={512} height={512} aria-hidden="true" />
            <p className={styles.name}>Melivora Growth</p>
          </div>
          <h2>Crescimento que não recua.</h2>
        </div>

        <div className={styles.columns}>
          <div>
            <span>Navegação</span>
            {navigationItems.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </div>

          <div>
            <span>Serviços</span>
            {services.map((service) => (
              <Link key={service.slug} href={`/servicos/${service.slug}`}>
                {service.title}
              </Link>
            ))}
          </div>

          <div>
            <span>Contato</span>
            <a href={createWhatsAppUrl()} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
            <a href="mailto:contato@melivoragrowth.com.br">
              contato@melivoragrowth.com.br
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>Brasil · Atendimento remoto e estratégico</span>
          <div>
            <Link href="/politica-de-privacidade">Privacidade</Link>
            <Link href="/termos">Termos</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
