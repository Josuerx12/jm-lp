import { getImageProps } from "next/image";
import { preload } from "react-dom";

type Source = { src: string; width: number; height: number };

type SectionBackgroundProps = {
  desktop: Source;
  mobile: Source;
  /** Fundo do LCP (hero): carrega cedo e com prioridade alta. */
  priority?: boolean;
  /** Classes do <img> (object-position, ajuste no mobile, animação). */
  className?: string;
  /** Conteúdo extra por cima da imagem (gradientes, brilho). */
  children?: React.ReactNode;
};

// lg do Tailwind (1024px): o mesmo corte usado pelo layout das seções.
const DESKTOP_MEDIA = "(min-width: 1024px)";
const MOBILE_MEDIA = "(max-width: 1023.98px)";

/**
 * Fundo decorativo otimizado pelo next/image: AVIF/WebP no tamanho da tela em
 * vez do arquivo original de ~3800px que o background-image do CSS servia.
 * O pai precisa de `relative isolate` para o fundo ficar atrás do conteúdo.
 */
const SectionBackground = ({
  desktop,
  mobile,
  priority = false,
  className = "h-full w-full object-cover",
  children,
}: SectionBackgroundProps) => {
  const common = { alt: "", sizes: "100vw" } as const;
  const {
    props: { srcSet: desktopSrcSet, src: desktopSrc },
  } = getImageProps({ ...common, ...desktop });
  const {
    props: { srcSet: mobileSrcSet, ...imgProps },
  } = getImageProps({ ...common, ...mobile });

  if (priority) {
    // Preload responsivo: o navegador só baixa a variante da tela atual.
    for (const [href, srcSet, media] of [
      [imgProps.src, mobileSrcSet, MOBILE_MEDIA],
      [desktopSrc, desktopSrcSet, DESKTOP_MEDIA],
    ] as const) {
      preload(href, {
        as: "image",
        imageSrcSet: srcSet,
        imageSizes: common.sizes,
        fetchPriority: "high",
        media,
      });
    }
  }

  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
      <picture>
        <source media={DESKTOP_MEDIA} srcSet={desktopSrcSet} />
        <img
          {...imgProps}
          alt=""
          srcSet={mobileSrcSet}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          className={className}
        />
      </picture>
      {children}
    </div>
  );
};

export default SectionBackground;
