import Link from "next/link";
import { InternalPage } from "@/components/internal/InternalPage";
import { services } from "@/content/services";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Serviços",
  path: "/servicos",
});

export default function ServicesPage() {
  return (
    <InternalPage
      label="Serviços"
      title="Entregáveis só importam quando resolvem o sistema."
      description="A Melivora trabalha em três frentes conectadas: direção estratégica, execução de performance e páginas preparadas para conversão."
    >
      {services.map((service) => (
        <section key={service.slug}>
          <h2>{service.shortTitle}</h2>
          <div>
            <h3>{service.title}</h3>
            <p>{service.excerpt}</p>
            <Link href={`/servicos/${service.slug}`}>Abrir serviço</Link>
          </div>
        </section>
      ))}
    </InternalPage>
  );
}
