import Link from "next/link";
import { InternalPage } from "@/components/internal/InternalPage";
import { projects } from "@/content/projects";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Projetos",
  path: "/projetos",
});

export default function ProjectsPage() {
  return (
    <InternalPage
      label="Projetos"
      title="Cases só entram quando podem ser publicados com honestidade."
      description="A área de projetos está preparada para contexto, desafio, diagnóstico, estratégia, execução, resultados autorizados e aprendizados."
    >
      {projects.map((project) => (
        <section key={project.slug}>
          <h2>{project.status}</h2>
          <div>
            <h3>{project.title}</h3>
            <p>{project.excerpt}</p>
            <Link href={`/projetos/${project.slug}`}>Abrir estrutura</Link>
          </div>
        </section>
      ))}
    </InternalPage>
  );
}
