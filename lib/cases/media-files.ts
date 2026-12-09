import { existsSync } from "node:fs";
import path from "node:path";
import type { CaseEntry } from "./index";
import type { Block, CaseMedia } from "./types";

const PHOTO_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp"];

const existsInPublic = (src: string) =>
  existsSync(path.join(process.cwd(), "public", src));

/**
 * Procura o arquivo em public/. Fotos aceitam jpg/jpeg/png/webp com o mesmo
 * nome-base, então basta soltar o arquivo na pasta do case. A verificação
 * roda no build (páginas estáticas): ao adicionar mídias, faça novo deploy.
 */
export const resolveLocalSrc = (media: CaseMedia) => {
  if (existsInPublic(media.src)) return media.src;
  if (media.type !== "photo") return null;

  const base = media.src.replace(/\.[a-z0-9]+$/i, "");
  for (const extension of PHOTO_EXTENSIONS) {
    if (existsInPublic(`${base}${extension}`)) return `${base}${extension}`;
  }
  return null;
};

const blockMedia = (block: Block): CaseMedia[] => {
  switch (block.type) {
    case "media":
      return [block.item];
    case "gallery":
      return block.items;
    case "split":
      return [...block.main, ...block.aside].flatMap(blockMedia);
    case "cards":
    case "steps":
      return block.items.flatMap((item) => (item.media ? [item.media] : []));
    default:
      // O retrato do estrategista (bloco "author") é comum a todos os cases.
      return [];
  }
};

export type CasePhoto = { src: string; caption: string };

/**
 * Fotos do case que existem de fato em public/, na ordem da página e
 * começando pela foto do hero. Usado no sitemap de imagens e no schema.org,
 * para que os buscadores indexem todo o acervo e não só a capa.
 */
export const casePhotos = (study: CaseEntry): CasePhoto[] => {
  const hero: CasePhoto = {
    src: study.hero.image?.src ?? study.card.imagePath,
    caption: `${study.card.name}: ${study.hero.caption.text}`,
  };

  const photos = study.sections
    .flatMap((section) => section.blocks.flatMap(blockMedia))
    .filter((media) => media.type === "photo")
    .flatMap((media) => {
      const src = resolveLocalSrc(media);
      if (!src) return [];
      const title = media.title.replace(/\.$/, "");
      const text = media.description
        ? `${title} — ${media.description}`
        : title;
      return [{ src, caption: `${study.card.name}: ${text}` }];
    });

  const seen = new Set<string>();
  return [hero, ...photos].filter((photo) => {
    if (seen.has(photo.src)) return false;
    seen.add(photo.src);
    return true;
  });
};
