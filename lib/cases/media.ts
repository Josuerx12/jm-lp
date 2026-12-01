import type { CaseMedia } from "./types";

type Options = Omit<CaseMedia, "type" | "src" | "title">;

/**
 * Atalhos para declarar as mídias de um case. Os arquivos ficam em
 * `public/cases/<slug>/fotos/` e `public/cases/<slug>/videos/`.
 */
export const mediaFor = (slug: string) => ({
  photo: (file: string, title: string, options: Options = {}): CaseMedia => ({
    type: "photo",
    src: `/cases/${slug}/fotos/${file}`,
    title,
    ...options,
  }),
  video: (file: string, title: string, options: Options = {}): CaseMedia => ({
    type: "video",
    src: `/cases/${slug}/videos/${file}`,
    title,
    ...options,
  }),
});

/** Retrato do estrategista, compartilhado por todos os cases. */
export const strategistPhoto: CaseMedia = {
  type: "photo",
  src: "/images/jonatas-manhaes.jpg",
  title: "Jônatas Manhães",
  description: "Consultor e estrategista",
  shape: "portrait",
  hint: "Retrato profissional de Jônatas Manhães",
};
