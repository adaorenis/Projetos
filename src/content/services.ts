import type { Service } from "@/types";

export const services: Service[] = [
  {
    slug: "estrategia-posicionamento",
    title: "Estratégia e posicionamento",
    shortTitle: "Direção",
    excerpt:
      "Diagnóstico, tese de mercado, narrativa comercial e arquitetura de oferta para parar de comunicar no improviso.",
    detail:
      "A Melivora organiza a base estratégica antes de aumentar o volume: entende o negócio, define diferenciação, escolhe prioridades e transforma clareza em mensagem vendável.",
    outcomes: [
      "posicionamento mais nítido",
      "oferta com menos ruído",
      "mensagem preparada para campanha",
    ],
  },
  {
    slug: "performance-criativos",
    title: "Performance, tráfego e criativos",
    shortTitle: "Execução",
    excerpt:
      "Campanhas, criativos e testes com leitura de funil, não apenas verba rodando atrás de um resultado solto.",
    detail:
      "A operação conecta tráfego pago, criativos, páginas e leitura comercial para ajustar o que realmente trava a conversão.",
    outcomes: [
      "hipóteses de campanha documentadas",
      "criativos alinhados à oferta",
      "rotina de análise e ajuste",
    ],
  },
  {
    slug: "websites-landing-pages",
    title: "Websites e landing pages",
    shortTitle: "Conversão",
    excerpt:
      "Páginas pensadas como parte do sistema de crescimento: narrativa, prova, objeção e próximo passo.",
    detail:
      "Construção de experiências digitais com copy, design, estrutura de conversão, performance e mensuração preparados desde o início.",
    outcomes: [
      "jornada de decisão mais clara",
      "CTAs com intenção comercial",
      "base pronta para otimização",
    ],
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}
