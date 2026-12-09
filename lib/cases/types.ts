/**
 * Modelo de dados das páginas de case (/cases/[slug]).
 *
 * Cada case é um "artigo" composto por seções; cada seção é uma lista de
 * blocos. Os blocos são renderizados por componentes padronizados em
 * components/cases, então todos os cases compartilham o mesmo visual — só o
 * conteúdo (copy original aprovada) muda.
 *
 * Texto rico (`Rich`): use `**negrito**`, `==destaque==` (cor de destaque do
 * site) e `\n` para quebra de linha.
 */

export type Rich = string;

export type MediaShape = "landscape" | "portrait" | "vertical" | "square";

/**
 * Foto ou vídeo do case. Os arquivos ficam em `public/cases/<slug>/` e o
 * caminho é relativo a `public/` (ex.: `/cases/kassiano-tavares/fotos/02-cenario.jpg`).
 * Enquanto o arquivo não existir, a página exibe um espaço indicativo.
 *
 * Para usar YouTube: `type: "youtube"` e `src` com a URL do vídeo
 * (https://www.youtube.com/watch?v=ID ou https://youtu.be/ID).
 */
export type CaseMedia = {
  type: "photo" | "video" | "youtube";
  src: string;
  /** Título curto da legenda. */
  title: string;
  /** Descrição complementar da legenda. */
  description?: string;
  /** Numeração da peça no acervo (ex.: "02", "V01"). */
  index?: string;
  /** Proporção do espaço reservado. Padrão: landscape (fotos/vídeos horizontais). */
  shape?: MediaShape;
  /** `contain` para peças gráficas/recortes que não podem ser cortados. */
  fit?: "cover" | "contain";
  /** Orientação exibida só no espaço indicativo (o que inserir ali). */
  hint?: string;
};

export type CardItem = {
  index?: string;
  tag?: string;
  title: string;
  text?: Rich;
  media?: CaseMedia;
};

export type StepItem = {
  index: string;
  tag?: string;
  title: string;
  text: Rich;
  media?: CaseMedia;
};

export type SwotQuadrant = { title: string; items: string[] };

export type ResultItem = {
  eyebrow: string;
  value: string;
  title: string;
  status?: string;
  highlight?: boolean;
};

export type Block =
  | { type: "prose"; paragraphs: Rich[]; lead?: boolean }
  | { type: "pull"; text: Rich; label?: string }
  | { type: "split"; main: Block[]; aside: Block[]; reverse?: boolean }
  | { type: "media"; item: CaseMedia }
  | {
      type: "gallery";
      items: CaseMedia[];
      columns?: 2 | 3 | 4;
    }
  | { type: "subheading"; text: string; description?: Rich }
  | {
      type: "swot";
      strengths: SwotQuadrant;
      weaknesses: SwotQuadrant;
      opportunities: SwotQuadrant;
      threats: SwotQuadrant;
    }
  | { type: "timeline"; items: { date: string; title: string; text: Rich }[] }
  | { type: "cards"; items: CardItem[]; columns?: 1 | 2 | 3 | 4 | 5 }
  | { type: "steps"; items: StepItem[] }
  | { type: "concept"; label: string; quote: Rich; foot?: string }
  | { type: "quote"; text: Rich; cite?: string }
  | { type: "checklist"; items: string[] }
  | { type: "scale"; from: ScalePoint; to: ScalePoint }
  | {
      type: "bars";
      title: string;
      ariaLabel: string;
      bars: { label: string; display: string; value: number }[];
      delta?: { value: string; text: string };
      source?: string;
    }
  | { type: "bigNumber"; value: string; title?: string }
  | {
      type: "milestones";
      title: string;
      items: { value: string; label: string }[];
      source?: string;
    }
  | { type: "results"; items: ResultItem[] }
  | {
      type: "distribution";
      eyebrow: string;
      total: { value: string; title: string; text: Rich };
      coverage: { label: string; covered: number; total: number; text: string };
      chart: {
        title: string;
        ariaLabel: string;
        parts: { label: string; value: string; percent: number }[];
        note: string;
      };
    }
  | {
      type: "sources";
      title: string;
      links: { label: string; href: string }[];
      note?: string;
    }
  | { type: "note"; text: Rich; link?: { label: string; href: string } }
  | {
      type: "author";
      role?: string;
      quote?: Rich;
      paragraphs: Rich[];
      highlights?: string;
      photo?: CaseMedia;
      signature?: string;
      cta?: boolean;
    };

export type ScalePoint = { label: string; value: string; text: string };

export type CaseSection = {
  id: string;
  /** Número da etapa no artigo ("01"); omitido em seções sem numeração. */
  number?: string;
  eyebrow: string;
  /** Sem título, o próprio eyebrow vira o h2 da seção. */
  title?: Rich;
  lede?: Rich;
  /** `accent` destaca a seção com o fundo na cor da marca. */
  tone?: "accent";
  blocks: Block[];
};

export type CaseStat = { label: string; value: string; text: string };

export type CaseStudy = {
  /** Deve existir um item com o mesmo `slug` em lib/content.ts (card da home). */
  slug: string;
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  /** Data de publicação da página (ISO), usada no schema.org. */
  publishedAt: string;
  /** Cargo disputado, exibido no breadcrumb/listagem. */
  office: string;
  location: string;
  /** Links do menu do case (âncoras das seções). */
  nav: { href: `#${string}`; label: string }[];
  hero: {
    kicker?: string;
    title: Rich;
    subtitle?: Rich;
    lede: Rich;
    tags: string[];
    credit?: Rich;
    primaryAction: { label: string; href: `#${string}` };
    secondaryAction?: { label: string; href: `#${string}` };
    caption: { title: string; text: string };
    /**
     * Foto própria do hero (caminho relativo a public/). Sem ela, o hero usa a
     * capa do card da home (`imagePath` em lib/content.ts).
     */
    image?: { src: string; position?: string };
  };
  stats: CaseStat[];
  sections: CaseSection[];
};
