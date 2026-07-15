import { notFound } from "next/navigation";
import { InternalPage } from "@/components/internal/InternalPage";
import { getProjectBySlug, projects } from "@/content/projects";
import { createMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  return createMetadata({
    title: project?.title ?? "Projeto",
    path: `/projetos/${slug}`,
    description: project?.excerpt,
  });
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <InternalPage label={project.status} title={project.title} description={project.excerpt}>
      <section>
        <h2>Estrutura</h2>
        <div>
          <ol>
            <li>contexto do negócio</li>
            <li>desafio identificado</li>
            <li>diagnóstico estratégico</li>
            <li>execução visual e comercial</li>
            <li>resultados autorizados</li>
            <li>aprendizados</li>
          </ol>
        </div>
      </section>
    </InternalPage>
  );
}
