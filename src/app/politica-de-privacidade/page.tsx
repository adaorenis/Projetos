import { InternalPage } from "@/components/internal/InternalPage";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Política de Privacidade",
  path: "/politica-de-privacidade",
});

export default function PrivacyPage() {
  return (
    <InternalPage
      label="Privacidade"
      title="Política de privacidade."
      description="Esta página descreve como informações enviadas pelo formulário e WhatsApp devem ser tratadas."
    >
      <section>
        <h2>Dados</h2>
        <div>
          <p>
            Os dados informados são usados para responder ao contato, entender o
            contexto do projeto e conduzir a conversa comercial solicitada.
          </p>
        </div>
      </section>
    </InternalPage>
  );
}
