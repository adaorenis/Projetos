import { InternalPage } from "@/components/internal/InternalPage";
import { QualificationForm } from "@/components/sections/QualificationForm";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Contato",
  path: "/contato",
});

export default function ContactPage() {
  return (
    <InternalPage
      label="Contato"
      title="Vamos entender o momento do seu negócio."
      description="Preencha o briefing para chegar ao WhatsApp com contexto suficiente para uma primeira leitura."
    >
      <section>
        <h2>Briefing completo</h2>
        <div>
          <QualificationForm mode="full" />
        </div>
      </section>
    </InternalPage>
  );
}
