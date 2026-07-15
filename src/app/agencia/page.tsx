import { InternalPage } from "@/components/internal/InternalPage";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Agência",
  path: "/agencia",
});

export default function AgencyPage() {
  return (
    <InternalPage
      label="Agência"
      title="Resistência estratégica aplicada ao crescimento."
      description="A Melivora Growth combina diagnóstico, posicionamento, criatividade e execução para negócios que querem disputar mercado com mais clareza."
    >
      <section>
        <h2>Origem</h2>
        <div>
          <p>
            O nome vem do texugo-do-mel como símbolo de resistência, adaptação e
            coragem prática. A marca não trata isso como mascote, mas como uma
            postura: avançar com leitura, não com barulho.
          </p>
        </div>
      </section>
      <section>
        <h2>Manifesto</h2>
        <div>
          <p>
            Marketing que não encara oferta, mensagem, página, campanha e análise
            como sistema tende a gerar movimento sem direção. A Melivora existe
            para organizar essa estrutura.
          </p>
        </div>
      </section>
    </InternalPage>
  );
}
