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
    // TODO: preencher com os links reais. Enquanto vazios, o footer aponta
    // para #contact e os perfis ficam fora do JSON-LD (sameAs).
    whatsapp: "", // ex.: https://wa.me/5522999999999
    instagram: "", // ex.: https://www.instagram.com/jonatasmanhaes
  },
} as const;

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
