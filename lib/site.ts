/**
 * Configuração central do site: URL canônica, textos de SEO, contatos e
 * flags de funcionalidades. Metadata, JSON-LD, robots.txt, sitemap.xml,
 * llms.txt e o footer leem daqui — altere em um único lugar.
 */

const rawUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://jonatasmanhaes.com.br";

export const site = {
  url: rawUrl.replace(/\/+$/, ""),
  name: "Jônatas Manhães",
  /** Variações sem acento, usadas no JSON-LD para buscas como "jonatas manhaes". */
  alternateNames: ["Jonatas Manhães", "Jonatas Manhaes", "Jônatas Manhaes"],
  jobTitle: "Consultor e estrategista de marketing político",
  title: "Jônatas Manhães | Marketing Político e Estratégia Eleitoral",
  description:
    "Consultoria em marketing político e estratégia eleitoral para pré-candidatos, candidatos e mandatos: posicionamento, comunicação política e mobilização.",
  shortDescription:
    "Estratégia política, comunicação eleitoral e posicionamento para quem quer vencer o jogo antes da eleição começar.",
  locale: "pt_BR",
  language: "pt-BR",
  themeColor: "#060606",
  accentColor: "#d7ff38",
  keywords: [
    "Jônatas Manhães",
    "marketing político",
    "estratégia política",
    "estratégia eleitoral",
    "consultoria política",
    "consultor de marketing político",
    "estrategista político",
    "comunicação política",
    "comunicação eleitoral",
    "posicionamento político",
    "pré-campanha",
    "campanha eleitoral",
    "marketing eleitoral",
    "mandato parlamentar",
    "mobilização eleitoral",
    "eleições 2026",
  ],
  contact: {
    email: "contato@jonatasmanhaes.com.br",
    /** Atendimento via WhatsApp (exibição e formato E.164). */
    phone: "+55 21 99812-1345",
    phoneE164: "+5521998121345",
    whatsapp: "https://wa.me/5521998121345",
    instagram: "https://www.instagram.com/jonatasmanhaes/",
  },
} as const;

/**
 * CTA principal do site: conversa no WhatsApp com mensagem inicial. "Entrar em
 * contato" em vez de "Agendar consultoria" para não sugerir consulta gratuita.
 */
export const contactCta = {
  label: "Entrar em contato",
  href: `${site.contact.whatsapp}?text=${encodeURIComponent(
    "Olá, Jônatas! Vim pelo site e gostaria de conversar sobre estratégia política.",
  )}`,
} as const;

/** Atributos para links externos abrirem em nova aba. */
export const externalLinkProps = (href: string) =>
  href.startsWith("http")
    ? ({ target: "_blank", rel: "noopener noreferrer" } as const)
    : {};

/** Perfis oficiais (sameAs) — ajudam Google e IAs a ligar o site à pessoa. */
export const sameAs = [site.contact.instagram].filter(Boolean);

/**
 * Previews da Vercel não devem ser indexados (conteúdo duplicado). Fora da
 * Vercel o site é sempre indexável.
 */
export const isIndexable = process.env.VERCEL_ENV
  ? process.env.VERCEL_ENV === "production"
  : true;

export const absoluteUrl = (path = "/") =>
  `${site.url}${path.startsWith("/") ? path : `/${path}`}`;

export const features = {
  /**
   * Exibe a seção "Artigos". Mantenha `false` até existirem artigos
   * publicados; ao ativar, revise os dados em components/sections/articles.tsx.
   */
  articles: false,
} as const;
