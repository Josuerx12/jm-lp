"use client";

import { X, ZoomIn } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";

type Props = {
  src: string;
  alt: string;
  sizes: string;
  fit?: "cover" | "contain";
  objectPosition?: string;
  preload?: boolean;
};

/** Foto clicável que abre a versão integral em um <dialog> nativo. */
const ZoomImage = ({
  src,
  alt,
  sizes,
  fit = "cover",
  objectPosition,
  preload,
}: Props) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-label={`Ampliar imagem: ${alt}`}
        className="group absolute inset-0 cursor-zoom-in focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-green-system"
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          preload={preload}
          className={`${fit === "contain" ? "object-contain p-3" : "object-cover"} transition-transform duration-500 group-hover:scale-[1.03]`}
          style={objectPosition ? { objectPosition } : undefined}
        />
        <span
          aria-hidden="true"
          className="absolute right-3 bottom-3 flex size-9 items-center justify-center rounded-full bg-black/60 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          <ZoomIn size={18} />
        </span>
      </button>

      {/* biome-ignore lint/a11y/useKeyWithClickEvents: o <dialog> já fecha com Esc nativamente; o clique só trata o backdrop */}
      <dialog
        ref={dialogRef}
        aria-label={alt}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-black/85 backdrop:backdrop-blur-sm"
      >
        <div className="relative h-[85svh] w-[92vw]">
          <Image
            src={src}
            alt={alt}
            fill
            sizes="92vw"
            quality={90}
            className="object-contain"
          />
        </div>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Fechar imagem ampliada"
          className="fixed top-4 right-4 flex size-11 items-center justify-center rounded-full bg-green-system text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <X size={22} strokeWidth={2.5} />
        </button>
      </dialog>
    </>
  );
};

export default ZoomImage;
