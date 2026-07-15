import { InternalPage } from "@/components/internal/InternalPage";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Termos",
  path: "/termos",
});

export default function TermsPage() {
  return (
    <InternalPage
      label="Termos"
      title="Termos de uso."
      description="Conteúdo institucional preparado para evoluir com as condições comerciais e legais definitivas da Melivora Growth."
    >
      <section>
        <h2>Uso do site</h2>
        <div>
          <p>
            As informações do site têm finalidade institucional e comercial. Uma
            proposta formal deve definir escopo, prazos, responsabilidades e
            investimento.
          </p>
        </div>
      </section>
    </InternalPage>
  );
}
