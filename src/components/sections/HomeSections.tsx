import Link from "next/link";
import Image from "next/image";
import { homeContent } from "@/content/home";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { VideoPlayer } from "@/components/ui/VideoPlayer";
import { WhatsAppCTA } from "@/components/ui/WhatsAppCTA";
import { InteractivePanel } from "@/components/motion/InteractivePanel";
import { RevealMedia } from "@/components/motion/RevealMedia";
import { RevealText } from "@/components/motion/RevealText";
import { ScrollWords } from "@/components/motion/ScrollWords";
import { SectionTransition } from "@/components/motion/SectionTransition";
import { FAQSection } from "./FAQSection";
import { HeroSection } from "./HeroSection";
import { QualificationForm } from "./QualificationForm";
import styles from "./HomeSections.module.css";

export function HomeSections() {
  return (
    <>
      <HeroSection />

      <SectionTransition id="problema" className={styles.recognition}>
        <Container className={styles.recognitionInner}>
          <div className={styles.wordCloud} aria-hidden="true">
            {homeContent.recognition.before.map((word) => (
              <span key={word}>{word}</span>
            ))}
          </div>
          <ScrollWords
            as="h2"
            className={styles.recognitionTitle}
            text={homeContent.recognition.title}
            mode="type"
          />
          <ScrollWords
            className={styles.recognitionBody}
            text={homeContent.recognition.body}
          />
          <div className={styles.afterWords}>
            {homeContent.recognition.after.map((word) => (
              <span key={word}>{word}</span>
            ))}
          </div>
        </Container>
      </SectionTransition>

      <SectionTransition className={styles.diagnosis}>
        <Container className={styles.twoColumn}>
          <RevealMedia>
            <VideoPlayer title="Diagnóstico Melivora" />
          </RevealMedia>
          <RevealText className={styles.copyBlock}>
            <SectionLabel>Diagnóstico</SectionLabel>
            <ScrollWords
              as="h2"
              text={homeContent.diagnosis.title}
              highlight={["problema", "peça"]}
            />
            <ScrollWords
              text={homeContent.diagnosis.body}
              highlight={["tráfego", "oferta", "sistema", "crescimento"]}
            />
            <ul className={styles.lineList}>
              {homeContent.diagnosis.notes.map((note) => (
                <ScrollWords as="li" key={note} text={note} />
              ))}
            </ul>
          </RevealText>
        </Container>
      </SectionTransition>

      <SectionTransition className={styles.founder}>
        <Container className={styles.founderGrid}>
          <RevealMedia className={styles.founderMedia}>
            <div className={styles.portrait} role="img" aria-label="Retrato editorial abstrato do fundador">
              <Image src="/media/founder-direct.png" alt="Retrato frontal do fundador da Melivora Growth" fill sizes="(max-width: 768px) 100vw, 40vw" />
              <span />
              <span />
              <span />
            </div>
          </RevealMedia>
          <div className={styles.founderCopy}>
            <SectionLabel>Fundador</SectionLabel>
            <ScrollWords
              as="h2"
              text={homeContent.founder.title}
              highlight={["decorativo", "crescimento"]}
            />
            <div className={styles.moments}>
              {homeContent.founder.moments.map((moment, index) => (
                <RevealText key={moment} className={styles.moment}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <ScrollWords text={moment} />
                </RevealText>
              ))}
            </div>
          </div>
        </Container>
      </SectionTransition>

      <SectionTransition className={styles.photoManifesto}>
        <Container className={styles.photoManifestoGrid}>
          <div className={styles.photoCopy}>
            <SectionLabel>Presença</SectionLabel>
            <ScrollWords
              as="h2"
              text="Rosto, método e bastidor no mesmo sistema."
              highlight={["método", "sistema"]}
            />
            <ScrollWords
              text="As imagens entram como parte da autoridade: direção no olhar, controle na estética e energia no ponto certo de ataque."
              highlight={["autoridade", "direção", "controle", "ataque"]}
            />
          </div>
          <div className={styles.editorialPhotos}>
            <RevealMedia className={styles.editorialPhoto}>
              <Image src="/media/founder-cap.png" alt="Retrato escuro com boné preto" fill sizes="(max-width: 768px) 90vw, 28vw" />
              <span>leitura</span>
            </RevealMedia>
            <RevealMedia className={styles.editorialPhoto}>
              <Image src="/media/founder-amber.png" alt="Retrato com luz dourada e óculos" fill sizes="(max-width: 768px) 90vw, 28vw" />
              <span>ataque</span>
            </RevealMedia>
          </div>
        </Container>
      </SectionTransition>

      <SectionTransition id="pensamento" className={styles.philosophy}>
        <Container className={styles.stickyGrid}>
          <div className={styles.stickyIntro}>
            <SectionLabel>Pensamento</SectionLabel>
            <ScrollWords
              as="h2"
              text={homeContent.philosophy.title}
              highlight={["pensa"]}
            />
            <ScrollWords
              text={homeContent.philosophy.body}
              highlight={["diagnostica", "direção", "executa", "ajusta"]}
            />
          </div>
          <ol className={styles.timeline}>
            {homeContent.philosophy.steps.map((step, index) => (
              <li key={step}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <ScrollWords as="strong" text={step} />
              </li>
            ))}
          </ol>
        </Container>
      </SectionTransition>

      <SectionTransition className={styles.services}>
        <Container>
          <div className={styles.sectionHeader}>
            <SectionLabel>Serviços</SectionLabel>
            <ScrollWords
              as="h2"
              text="Estrutura para crescer sem desperdiçar atenção."
              highlight={["crescer", "atenção"]}
            />
          </div>
          <div className={styles.servicePanels}>
            {homeContent.services.map((service) => (
              <InteractivePanel className={styles.servicePanel} key={service.slug} data-cursor="abrir">
                <ScrollWords as="span" text={service.shortTitle} />
                <ScrollWords as="h3" text={service.title} />
                <ScrollWords text={service.excerpt} />
                <Link href={`/servicos/${service.slug}`}>Explorar serviço</Link>
              </InteractivePanel>
            ))}
          </div>
        </Container>
      </SectionTransition>

      <SectionTransition className={styles.method}>
        <Container className={styles.methodGrid}>
          <RevealText>
            <SectionLabel>Método</SectionLabel>
            <ScrollWords
              as="h2"
              text={homeContent.method.title}
              highlight={["diagnóstico", "avanço"]}
            />
          </RevealText>
          <div>
            <ScrollWords
              text={homeContent.method.body}
              highlight={["ruído", "conversas", "qualificadas"]}
            />
            <ol className={styles.methodSteps}>
              {homeContent.method.steps.map((step, index) => (
                <li key={step}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <ScrollWords as="span" text={step} />
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </SectionTransition>

      <SectionTransition className={styles.featured}>
        <Container className={styles.featuredGrid}>
          <div>
            <SectionLabel>Projetos</SectionLabel>
            <ScrollWords
              as="h2"
              text="Prova real não se inventa."
              highlight={["real", "inventa"]}
            />
            <ScrollWords
              text={homeContent.featuredProject.excerpt}
              highlight={["projetos", "reais", "autorização"]}
            />
            <Link href={`/projetos/${homeContent.featuredProject.slug}`}>
              Ver estrutura preparada
            </Link>
          </div>
          <InteractivePanel className={styles.casePanel} data-cursor="explorar">
            <Image src="/media/founder-cap.png" alt="" fill sizes="(max-width: 768px) 100vw, 42vw" aria-hidden="true" />
            <ScrollWords as="span" text={homeContent.featuredProject.status} />
            <ScrollWords as="strong" text={homeContent.featuredProject.title} />
            <div className={styles.caseLines} aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
          </InteractivePanel>
        </Container>
      </SectionTransition>

      <SectionTransition className={styles.education}>
        <Container className={styles.educationGrid}>
          <div>
            <SectionLabel>Insights</SectionLabel>
            <ScrollWords
              as="h2"
              text="Conteúdo para pensar antes de acelerar."
              highlight={["pensar", "acelerar"]}
            />
          </div>
          <div className={styles.insightList}>
            {homeContent.insights.map((insight) => (
              <Link href={`/insights/${insight.slug}`} key={insight.slug}>
                <ScrollWords as="span" text={insight.category} />
                <ScrollWords as="strong" text={insight.title} />
                <ScrollWords text={insight.excerpt} />
              </Link>
            ))}
          </div>
        </Container>
      </SectionTransition>

      <SectionTransition className={styles.offer}>
        <Container className={styles.offerGrid}>
          <div>
            <SectionLabel>Oferta</SectionLabel>
            <ScrollWords
              as="h2"
              text={homeContent.offer.title}
              highlight={["resolve"]}
            />
          </div>
          <ul className={styles.offerList}>
            {homeContent.offer.items.map((item) => (
              <ScrollWords as="li" key={item} text={item} />
            ))}
          </ul>
        </Container>
      </SectionTransition>

      <SectionTransition className={styles.qualification}>
        <Container className={styles.qualificationGrid}>
          <div>
            <SectionLabel>Compatibilidade</SectionLabel>
            <ScrollWords
              as="h2"
              text="Crescer exige encaixe."
              highlight={["Crescer", "encaixe"]}
            />
          </div>
          <div className={styles.compatibility}>
            <div>
              <ScrollWords as="span" text="Faz sentido quando" />
              {homeContent.qualification.ideal.map((item) => (
                <ScrollWords key={item} text={item} />
              ))}
            </div>
            <div>
              <ScrollWords as="span" text="Não faz sentido quando" />
              {homeContent.qualification.incompatible.map((item) => (
                <ScrollWords key={item} text={item} />
              ))}
            </div>
          </div>
        </Container>
      </SectionTransition>

      <SectionTransition className={styles.briefing}>
        <Container className={styles.briefingGrid}>
          <div>
            <SectionLabel>Briefing</SectionLabel>
            <ScrollWords
              as="h2"
              text="Entre com contexto, não com chute."
              highlight={["contexto", "chute"]}
            />
            <ScrollWords
              text="Um formulário curto organiza a conversa e abre o WhatsApp com o essencial para uma análise inicial."
              highlight={["conversa", "WhatsApp", "análise"]}
            />
          </div>
          <QualificationForm />
        </Container>
      </SectionTransition>

      <SectionTransition className={styles.faq}>
        <Container className={styles.faqGrid}>
          <div>
            <SectionLabel>FAQ</SectionLabel>
            <ScrollWords
              as="h2"
              text="Antes da conversa."
              highlight={["conversa"]}
            />
          </div>
          <FAQSection items={homeContent.faq} />
        </Container>
      </SectionTransition>

      <SectionTransition className={styles.finalCta}>
        <Container className={styles.finalInner}>
          <ScrollWords
            as="h2"
            className={styles.finalTitle}
            text={homeContent.finalCta.title}
            mode="type"
          />
          <ScrollWords
            text={homeContent.finalCta.body}
            highlight={["negócio", "próximo", "passo"]}
          />
          <div className={styles.finalActions}>
            <WhatsAppCTA eventName="final_whatsapp_click">
              Falar com a Melivora no WhatsApp
            </WhatsAppCTA>
            <Link href="/contato">Enviar briefing</Link>
          </div>
          <a className={styles.hiddenWhatsapp} href={createWhatsAppUrl()}>
            Conversar com a Melivora
          </a>
        </Container>
      </SectionTransition>
    </>
  );
}
