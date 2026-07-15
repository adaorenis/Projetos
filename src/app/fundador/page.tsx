import { InternalPage } from "@/components/internal/InternalPage";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Fundador",
  path: "/fundador",
});

export default function FounderPage() {
  return (
    <InternalPage
      label="Fundador"
      title="A operação precisa ter pensamento por trás."
      description="Esta página está preparada para receber história, fotografia, vídeos e bastidores reais do fundador sem inventar autoridade artificial."
    >
      <section>
        <h2>Visão</h2>
        <div>
          <p>
            O fundador participa da leitura estratégica, das decisões de direção
            e da construção de processos. A proposta é unir maturidade comercial
            e execução criativa.
          </p>
        </div>
      </section>
      <section>
        <h2>Bastidores</h2>
        <div>
          <p>
            O conteúdo desta área deve mostrar método: diagnóstico, hipóteses,
            decisões, testes e ajustes. Sem pose vazia, sem promessa impossível.
          </p>
        </div>
      </section>
    </InternalPage>
  );
}
