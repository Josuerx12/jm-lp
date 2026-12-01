import { existsSync } from "node:fs";
import path from "node:path";
import { Camera, Clapperboard } from "lucide-react";

import type { CaseMedia, MediaShape } from "@/lib/cases/types";
import ZoomImage from "./zoom-image";

const PHOTO_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp"];

/**
 * Procura o arquivo em public/. Fotos aceitam jpg/jpeg/png/webp com o mesmo
 * nome-base, então basta soltar o arquivo na pasta do case. A verificação
 * roda no build (páginas estáticas): ao adicionar mídias, faça novo deploy.
 */
const resolveLocalSrc = (media: CaseMedia) => {
  const exists = (src: string) =>
    existsSync(path.join(process.cwd(), "public", src));

  if (exists(media.src)) return media.src;
  if (media.type !== "photo") return null;

  const base = media.src.replace(/\.[a-z0-9]+$/i, "");
  for (const extension of PHOTO_EXTENSIONS) {
    if (exists(`${base}${extension}`)) return `${base}${extension}`;
  }
  return null;
};

const youtubeEmbedUrl = (url: string) => {
  const id =
    url.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/)?.[1] ?? null;
  return id ? `https://www.youtube-nocookie.com/embed/${id}` : null;
};

const shapeClass = (media: CaseMedia) => {
  const shape: MediaShape = media.shape ?? "landscape";
  if (shape === "portrait") return "aspect-[4/5]";
  if (shape === "vertical") return "aspect-[9/16]";
  if (shape === "square") return "aspect-square";
  return media.type === "photo" ? "aspect-[4/3]" : "aspect-video";
};

type FrameProps = {
  media: CaseMedia;
  sizes?: string;
  /** Usado no hero: imagem já existente e prioritária. */
  preload?: boolean;
  objectPosition?: string;
  className?: string;
};

/** Apenas a área da mídia (sem legenda). */
export const MediaFrame = ({
  media,
  sizes = "(max-width: 1024px) 100vw, 50vw",
  preload,
  objectPosition,
  className = "",
}: FrameProps) => {
  const base = `relative overflow-hidden rounded-2xl bg-(--c-surface) ${shapeClass(media)} ${className}`;

  if (media.type === "youtube") {
    const embed = youtubeEmbedUrl(media.src);
    if (embed) {
      return (
        <div className={base}>
          <iframe
            src={embed}
            title={media.title}
            loading="lazy"
            allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="absolute inset-0 size-full border-0"
          />
        </div>
      );
    }
  }

  const src = media.type === "youtube" ? null : resolveLocalSrc(media);

  if (src && media.type === "photo") {
    return (
      <div className={base}>
        <ZoomImage
          src={src}
          alt={
            media.description
              ? `${media.title} — ${media.description}`
              : media.title
          }
          sizes={sizes}
          fit={media.fit}
          preload={preload}
          objectPosition={objectPosition}
        />
      </div>
    );
  }

  if (src && media.type === "video") {
    return (
      <div className={`${base} bg-black`}>
        {/* biome-ignore lint/a11y/useMediaCaption: vídeos de campanha sem arquivo de legenda disponível */}
        <video
          controls
          playsInline
          preload="metadata"
          aria-label={media.title}
          className="absolute inset-0 size-full object-contain"
        >
          <source src={src} type="video/mp4" />
        </video>
      </div>
    );
  }

  const Icon = media.type === "photo" ? Camera : Clapperboard;

  return (
    <div
      className={`${base} flex flex-col items-center justify-center gap-2 border border-dashed border-(--c-border) p-5 text-center`}
    >
      <Icon
        size={28}
        strokeWidth={1.6}
        aria-hidden="true"
        className="text-(--c-number)"
      />
      <span className="text-[11px] font-semibold tracking-[0.18em] text-(--c-muted) uppercase">
        {media.type === "photo" ? "Foto" : "Vídeo"}
        {media.index ? ` ${media.index}` : ""} · em breve
      </span>
      <span className="max-w-64 text-sm leading-snug text-(--c-muted)">
        {media.hint ?? media.description ?? media.title}
      </span>
      {process.env.NODE_ENV === "development" && (
        <code className="mt-1 max-w-full truncate rounded bg-(--c-surface-strong) px-2 py-0.5 text-[10px] text-(--c-muted)">
          public{media.src}
        </code>
      )}
    </div>
  );
};

/** Mídia com legenda padronizada. */
const CaseMediaFigure = ({
  media,
  sizes,
  className = "",
}: {
  media: CaseMedia;
  sizes?: string;
  className?: string;
}) => (
  <figure className={className}>
    <MediaFrame media={media} sizes={sizes} />
    <figcaption className="mt-3 text-sm leading-snug text-(--c-muted)">
      {media.index && (
        <span className="mr-1.5 font-semibold text-(--c-number)">
          {media.index}
        </span>
      )}
      <span className="font-semibold text-(--c-fg)">{media.title}</span>
      {media.description && <> · {media.description}</>}
    </figcaption>
  </figure>
);

export default CaseMediaFigure;
