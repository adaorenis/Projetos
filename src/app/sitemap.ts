import type { MetadataRoute } from "next";
import { insights } from "@/content/insights";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/agencia",
    "/fundador",
    "/servicos",
    "/projetos",
    "/insights",
    "/contato",
    "/politica-de-privacidade",
    "/termos",
  ];

  const serviceRoutes = services.map((service) => `/servicos/${service.slug}`);
  const projectRoutes = projects.map((project) => `/projetos/${project.slug}`);
  const insightRoutes = insights.map((insight) => `/insights/${insight.slug}`);

  return [...staticRoutes, ...serviceRoutes, ...projectRoutes, ...insightRoutes].map(
    (route) => ({
      url: `${siteUrl}${route}`,
      lastModified: new Date(),
    }),
  );
}
