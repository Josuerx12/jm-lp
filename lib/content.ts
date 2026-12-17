/**
 * Conteúdo compartilhado entre as seções da página e os arquivos para
 * buscadores/IA (JSON-LD e llms.txt). Fica fora de módulos "use client"
 * para poder ser lido no servidor.
 */

export type Case = {
  /** Slug da página do case: /cases/<slug> (conteúdo em lib/cases/data). */
  slug: string;
  name: string;
  headline: string;
  imagePath: `/cases/${string}`;
  imagePosition: string;
  /** largura / altura do arquivo original */
  imageAspect: number;
  /** Ano da eleição do case — define a ordem de exibição (mais recente primeiro). */
  year: number;
};

/**
 * Para adicionar um case, basta incluir um item aqui com o `year` da eleição:
 * a ordem exibida é calculada em `cases` (mais recente → mais antigo). Cases
 * do mesmo ano mantêm a ordem em que aparecem nesta lista.
 */
const caseList: Case[] = [
  {
    slug: "kassiano-tavares",
    name: "Kassiano Tavares",
    headline: "De 1.546 a 5.790 votos: o resultado começou antes da campanha.",
    imagePath: "/cases/kassiano.jpg",
    imagePosition: "58% center",
    imageAspect: 1440 / 962,
    year: 2024,
  },
  {
    slug: "thamires-rangel",
    name: "Thamires Rangel",
    headline:
      "Disseram que era cedo demais. Ela se tornou a vereadora mais jovem do Brasil.",
    imagePath: "/cases/thamires.jpg",
    imagePosition: "48% center",
    imageAspect: 1440 / 960,
    year: 2024,
  },
  {
    slug: "thiago-rangel",
    name: "Thiago Rangel",
    headline: "De um mandato recente a uma vitória estadual.",
    imagePath: "/cases/thiago.jpg",
    imagePosition: "50% center",
    imageAspect: 2048 / 1367,
    year: 2022,
  },
  {
    slug: "delegada-madeleine",
    name: "Delegada Madeleine",
    headline: "Nem toda derrota eleitoral significa o fim de uma trajetória.",
    imagePath: "/cases/madeleine.jpg",
    imagePosition: "45% center",
    imageAspect: 1280 / 853,
    year: 2026,
  },
  {
    slug: "mirian-porto",
    name: "Mirian Porto",
    headline:
      "De uma trajetória municipal a um projeto de representação estadual.",
    imagePath: "/cases/mirian.jpg",
    imagePosition: "center top",
    imageAspect: 2731 / 4096,
    year: 2026,
  },
];

export const cases: Case[] = [...caseList].sort((a, b) => b.year - a.year);

export type Ebook = {
  slug: string;
  title: string;
  /** Sinopse curta (2–3 linhas) sempre visível no card. */
  teaser: string;
  /** Detalhes exibidos ao clicar em "Ver mais". */
  description: string;
  idealFor: string;
  imagePath: `/images/e-books/${string}`;
  /** Gratuito (download na página do livro) ou pago (compra). */
  access: "free" | "paid";
  /** Página do livro ou de compra. URLs externas abrem em nova aba. */
  url: string;
};

export const ebooks: Ebook[] = [
  {
    slug: "o-jogo-comeca-antes",
    title: "Pré-campanha: O jogo começa antes",
    teaser:
      "Os 45 dias de campanha não salvam uma candidatura. O que você faz antes, sim. Um guia direto para quem vai disputar vereador ou prefeito.",
    description:
      "O que fazer nos meses antes da campanha, dentro do que a lei permite: em qual público concentrar energia, como construir um discurso que o eleitor repete e um roteiro mês a mês até agosto de 2028.",
    idealFor:
      "pré-candidatos a vereador ou prefeito em 2028, ex-candidatos que tiveram menos votos que o esperado e quem trabalha em campanha ou mandato.",
    imagePath: "/images/e-books/o-jogo-comeca-antes.webp",
    access: "free",
    url: "https://precampanhaojogocomecaantes.jonatasmanhaes.com.br/",
  },
];

export const audiences = [
  "Pré-campanhas",
  "Campanhas eleitorais",
  "Mandatos parlamentares",
  "Estruturação de projetos políticos",
];

export const services = [
  {
    title: "Planejamento estratégico de campanha",
    description:
      "Definição de posicionamento, públicos prioritários e direção eleitoral.",
  },
  {
    title: "Posicionamento e identidade política",
    description:
      "Clareza sobre quem você é, o que defende e como será percebido.",
  },
  {
    title: "Estratégia digital e conteúdo",
    description:
      "Planejamento da presença online com foco em construção de autoridade e conexão com o eleitor.",
  },
  {
    title: "Estruturação de pré-campanha",
    description:
      "Construção de reputação, visibilidade e base antes da disputa começar.",
  },
  {
    title: "Estratégia de comunicação política",
    description: "Organização do discurso, narrativa e presença pública.",
  },
];

export const processSteps = [
  {
    iconPath: "/images/icons/share.svg",
    title: "Conectar",
    description:
      "Entender o eleitor, identificar demandas reais e gerar identificação.",
  },
  {
    iconPath: "/images/icons/connection.svg",
    title: "Engajar",
    description:
      "Transformar atenção em participação ativa através de comunicação estratégica.",
  },
  {
    iconPath: "/images/icons/union.svg",
    title: "Consolidar",
    description:
      "Converter engajamento em apoio político consistente e intenção de voto.",
  },
];
