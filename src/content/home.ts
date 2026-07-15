import { faqItems } from "@/content/faq";
import { insights } from "@/content/insights";
import { projects } from "@/content/projects";
import { services } from "@/content/services";

export const homeContent = {
  hero: {
    eyebrow: "Melivora Growth",
    title: "Crescimento que não recua.",
    body:
      "A Melivora une estratégia, posicionamento, criatividade e execução para marcas que querem vender mais e ocupar espaço no mercado.",
    primaryCta: "Falar sobre meu projeto",
    secondaryCta: "Entender como pensamos",
  },
  recognition: {
    before: ["movimento", "volume", "postagem", "campanha", "tráfego"],
    after: ["direção", "clareza", "posicionamento", "conversão", "crescimento"],
    title: "Muitas empresas fazem marketing. Poucas constroem crescimento.",
    body:
      "Postam, anunciam e investem, mas continuam sem clareza de posicionamento, oferta ou direção.",
  },
  diagnosis: {
    title: "O problema raramente está em uma única peça.",
    body:
      "Tráfego, oferta, posicionamento, criativo e página precisam funcionar como sistema. Quando uma parte trabalha sozinha, o crescimento fica vulnerável.",
    notes: [
      "verba sem tese vira tentativa",
      "criativo sem oferta vira ruído",
      "página sem narrativa desperdiça atenção",
    ],
  },
  founder: {
    title:
      "Eu não trabalho com marketing decorativo. Trabalho para gerar crescimento.",
    moments: [
      "A Melivora nasce de uma visão simples: marketing precisa assumir responsabilidade comercial sem perder inteligência criativa.",
      "O fundador participa do raciocínio, do diagnóstico e das decisões que definem a direção do projeto.",
      "Bastidor importa porque revela método: entender, executar, medir, ajustar e continuar avançando.",
    ],
  },
  philosophy: {
    title: "Como a Melivora pensa",
    body:
      "A agência não insiste cegamente. Ela diagnostica, escolhe direção, constrói mensagem, executa, mede e ajusta.",
    steps: [
      "entender antes de agir",
      "definir direção",
      "construir mensagem",
      "executar com precisão",
      "medir o que importa",
      "ajustar sem apego",
    ],
  },
  services,
  method: {
    title: "Do diagnóstico ao avanço",
    body:
      "O processo evita empilhar entregáveis. Cada decisão precisa reduzir ruído e aproximar a empresa de conversas mais qualificadas.",
    steps: [
      "mapa do momento",
      "tese de posicionamento",
      "arquitetura de oferta",
      "execução de canais",
      "leitura e ajuste",
    ],
  },
  featuredProject: projects[0],
  insights,
  offer: {
    title: "O que a Melivora resolve",
    items: [
      "marcas com comunicação confusa",
      "campanhas que atraem curiosos, mas não conversas certas",
      "páginas que explicam demais e convertem de menos",
      "conteúdo sem posição clara no mercado",
      "negócios prontos para trocar improviso por estrutura",
    ],
  },
  qualification: {
    ideal: [
      "quer crescer com direção",
      "aceita diagnóstico antes de execução",
      "valoriza marca e venda na mesma mesa",
      "tem disposição para participar do processo",
    ],
    incompatible: [
      "procura milagre rápido",
      "quer apenas movimentar redes sociais",
      "não aceita revisar oferta ou mensagem",
      "prefere volume sem leitura de resultado",
    ],
  },
  finalCta: {
    title: "Sua marca não precisa de mais movimento. Precisa de direção.",
    body:
      "Vamos entender o momento do seu negócio e identificar o próximo passo.",
  },
  faq: faqItems,
};
