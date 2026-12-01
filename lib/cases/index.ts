import { type Case, cases as caseCards } from "@/lib/content";

import { delegadaMadeleine } from "./data/delegada-madeleine";
import { kassianoTavares } from "./data/kassiano-tavares";
import { mirianPorto } from "./data/mirian-porto";
import { thamiresRangel } from "./data/thamires-rangel";
import { thiagoRangel } from "./data/thiago-rangel";
import type { CaseStudy } from "./types";

export type { CaseStudy } from "./types";

/** Conteúdo completo do case + dados do card da home (nome, ano, capa). */
export type CaseEntry = CaseStudy & { card: Case };

const studies: CaseStudy[] = [
  thiagoRangel,
  kassianoTavares,
  thamiresRangel,
  mirianPorto,
  delegadaMadeleine,
];

const join = (study: CaseStudy): CaseEntry => {
  const card = caseCards.find((item) => item.slug === study.slug);
  if (!card) {
    throw new Error(
      `Case "${study.slug}" sem card correspondente em lib/content.ts`,
    );
  }
  return { ...study, card };
};

/**
 * Cases em ordem cronológica (eleição mais antiga → mais recente). Cases do
 * mesmo ano seguem a ordem do array `studies`. É a ordem usada na listagem
 * /cases e na navegação "anterior / próximo" entre as páginas.
 */
export const caseStudies: CaseEntry[] = studies
  .map(join)
  .sort((a, b) => a.card.year - b.card.year);

export const casePath = (slug: string) => `/cases/${slug}`;

export const getCaseStudy = (slug: string) =>
  caseStudies.find((item) => item.slug === slug);

export const getAdjacentCases = (slug: string) => {
  const index = caseStudies.findIndex((item) => item.slug === slug);
  return {
    previous: index > 0 ? caseStudies[index - 1] : undefined,
    next: index < caseStudies.length - 1 ? caseStudies[index + 1] : undefined,
  };
};
