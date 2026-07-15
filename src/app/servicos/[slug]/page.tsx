import { notFound } from "next/navigation";
import { InternalPage } from "@/components/internal/InternalPage";
import { getServiceBySlug, services } from "@/content/services";
import { createMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  return createMetadata({
    title: service?.title ?? "Serviço",
    path: `/servicos/${slug}`,
    description: service?.excerpt,
  });
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <InternalPage label="Serviço" title={service.title} description={service.detail}>
      <section>
        <h2>Saídas esperadas</h2>
        <div>
          <ul>
            {service.outcomes.map((outcome) => (
              <li key={outcome}>{outcome}</li>
            ))}
          </ul>
        </div>
      </section>
      <section>
        <h2>Próximo passo</h2>
        <div>
          <p>
            A conversa inicial identifica se este serviço deve ser o começo do
            projeto ou se existe outro ponto mais urgente no sistema.
          </p>
        </div>
      </section>
    </InternalPage>
  );
}
