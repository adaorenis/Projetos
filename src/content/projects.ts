import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "estrutura-de-crescimento",
    title: "Estrutura de crescimento",
    status: "Modelo de estudo",
    excerpt:
      "Área preparada para documentar projetos reais quando houver autorização de publicação, sem criar prova artificial.",
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
