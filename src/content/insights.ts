import type { Insight } from "@/types";

export const insights: Insight[] = [
  {
    slug: "trafego-nao-salva-oferta-fraca",
    title: "Tráfego não salva oferta fraca",
    category: "Performance",
    excerpt:
      "Antes de aumentar mídia, vale entender se a oferta sustenta a promessa, a prova e o próximo passo.",
  },
  {
    slug: "marketing-bonito-sem-direcao",
    title: "Marketing bonito sem direção é decoração",
    category: "Posicionamento",
    excerpt:
      "A estética precisa servir à disputa de mercado. Sem tese, o visual chama atenção e perde a venda.",
  },
  {
    slug: "crescimento-vem-de-estrutura",
    title: "Crescimento vem de estrutura",
    category: "Growth",
    excerpt:
      "Campanha, página, criativo, oferta e análise precisam operar como sistema, não como peças isoladas.",
  },
];

export function getInsightBySlug(slug: string) {
  return insights.find((insight) => insight.slug === slug);
}
