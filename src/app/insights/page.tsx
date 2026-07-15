import Link from "next/link";
import { InternalPage } from "@/components/internal/InternalPage";
import { insights } from "@/content/insights";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Insights",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <InternalPage
      label="Insights"
      title="Pensamento antes de campanha."
      description="Artigos e análises curtas para discutir posicionamento, oferta, tráfego, criativos e estrutura de crescimento."
    >
      {insights.map((insight) => (
        <section key={insight.slug}>
          <h2>{insight.category}</h2>
          <div>
            <h3>{insight.title}</h3>
            <p>{insight.excerpt}</p>
            <Link href={`/insights/${insight.slug}`}>Ler insight</Link>
          </div>
        </section>
      ))}
    </InternalPage>
  );
}
