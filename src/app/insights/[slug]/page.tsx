import { notFound } from "next/navigation";
import { InternalPage } from "@/components/internal/InternalPage";
import { getInsightBySlug, insights } from "@/content/insights";
import { createMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return insights.map((insight) => ({ slug: insight.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const insight = getInsightBySlug(slug);

  return createMetadata({
    title: insight?.title ?? "Insight",
    path: `/insights/${slug}`,
    description: insight?.excerpt,
  });
}

export default async function InsightPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const insight = getInsightBySlug(slug);

  if (!insight) {
    notFound();
  }

  return (
    <InternalPage label={insight.category} title={insight.title} description={insight.excerpt}>
      <section>
        <h2>Leitura</h2>
        <div>
          <p>
            Este insight está estruturado para evoluir para MDX ou CMS. A primeira
            versão preserva a tese principal sem criar conteúdo artificial demais.
          </p>
        </div>
      </section>
    </InternalPage>
  );
}
