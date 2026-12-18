"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ArrowRight, ChevronLeft, ChevronRight, Target } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

import { cases } from "@/lib/content";

const casePath = (slug: string) => `/cases/${slug}`;

const CARD_ASPECT = 462 / 790;

// Com object-cover, fotos horizontais são renderizadas bem mais largas que o
// card. O sizes precisa refletir isso para o Next servir resolução suficiente.
const getImageSizes = (imageAspect: number) => {
  const scale = Math.max(1, imageAspect / CARD_ASPECT);
  const w = (value: number) => Math.ceil(value * scale);
  return `(max-width: 640px) ${w(80)}vw, (max-width: 768px) ${w(55)}vw, (max-width: 1024px) ${w(42)}vw, ${w(360)}px`;
};

const Cases = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    dragFree: false,
  });
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const updateButtons = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    updateButtons();
    emblaApi.on("select", updateButtons);
    emblaApi.on("reInit", updateButtons);

    return () => {
      emblaApi.off("select", updateButtons);
      emblaApi.off("reInit", updateButtons);
    };
  }, [emblaApi, updateButtons]);

  return (
    <section className="relative py-20 text-secondary">
      <div className="grid items-start gap-12 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[348px_minmax(0,1fr)] xl:gap-16">
        <div data-reveal="stagger" className="relative z-20">
          <span className="inline-flex min-w-24 justify-center rounded-full bg-secondary px-5 py-1.5 text-xs font-semibold tracking-[0.18em] text-green-system">
            CASES
          </span>

          <h2 className="mt-5 max-w-88 text-2xl leading-[1.08] font-bold sm:text-[38px]">
            Estratégia aplicada em{" "}
            <span className="mark-draw px-1 leading-tight">
              campanhas reais
            </span>
          </h2>
          <p className="mt-6 max-w-82 text-lg leading-relaxed md:text-base">
            Cada campanha possui um cenário, um desafio e uma dinâmica eleitoral
            diferente.
          </p>

          <div className="mt-9 max-w-88 rounded-lg bg-[#e9e9e9] p-7 sm:p-9">
            <Target size={30} strokeWidth={2.4} aria-hidden="true" />
            <p className="mt-4 text-base leading-relaxed md:text-sm">
              Ao longo da trajetória, Jônatas Manhães participou da construção
              estratégica de projetos políticos marcados por posicionamento,
              comunicação e mobilização eleitoral, atuando{" "}
              <strong>
                diretamente no fortalecimento da presença pública e da
                competitividade das campanhas.
              </strong>
            </p>
          </div>

          <Link
            href="/cases"
            className="mt-7 inline-flex items-center gap-2 font-semibold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
          >
            Ver todos os cases em ordem cronológica
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>

        {/*
         * O carrossel "vaza" até a borda direita da tela: a margem negativa
         * anula o respiro lateral da <section> (--gutter) e o espaçador no fim
         * devolve esse respiro quando o último card chega.
         */}
        <div
          data-reveal
          data-reveal-delay="1"
          className="min-w-0 -mr-(--gutter) [--gutter:1rem] sm:[--gutter:1.5rem] lg:[--gutter:max(1.5rem,calc((100vw-1200px)/2))]"
        >
          <fieldset className="mb-5 flex gap-2">
            <legend className="sr-only">Controles do carrossel</legend>
            <button
              type="button"
              onClick={() => emblaApi?.scrollPrev()}
              disabled={!canScrollPrev}
              aria-label="Case anterior"
              className="flex size-7 items-center justify-center rounded-full bg-[#b5b5b5] text-white transition-opacity disabled:opacity-35"
            >
              <ChevronLeft size={18} strokeWidth={3} />
            </button>
            <button
              type="button"
              onClick={() => emblaApi?.scrollNext()}
              disabled={!canScrollNext}
              aria-label="Próximo case"
              className="flex size-7 items-center justify-center rounded-full bg-[#b5b5b5] text-white transition-opacity disabled:opacity-35"
            >
              <ChevronRight size={18} strokeWidth={3} />
            </button>
          </fieldset>

          <div ref={emblaRef} className="overflow-hidden">
            <div className="flex -ml-4 sm:-ml-5">
              {cases.map((item, index) => (
                <article
                  key={item.name}
                  className="group @container min-w-0 flex-[0_0_82%] pl-4 sm:flex-[0_0_55%] sm:pl-5 md:flex-[0_0_42%] lg:flex-[0_0_360px] xl:flex-[0_0_380px]"
                >
                  {/* Medidas do Figma (card 462×790) convertidas em cqw para escalar com a largura do card */}
                  <div
                    data-reveal="image"
                    data-reveal-delay={String(Math.min(index + 1, 4))}
                    className="relative isolate flex aspect-[462/790] flex-col items-center justify-end overflow-hidden rounded-[10.2cqw] bg-secondary px-[11cqw] pb-[16.7cqw] text-center text-white"
                  >
                    <span className="absolute top-[7cqw] left-[7cqw] z-10 rounded-full bg-green-system px-[4.2cqw] py-[1.9cqw] text-[max(11px,3.1cqw)] leading-none font-bold tracking-[0.12em] text-secondary uppercase shadow-[0_0_14px_rgb(215_255_56/0.45)]">
                      Eleições {item.year}
                    </span>
                    <Image
                      src={item.imagePath}
                      alt={`${item.name}, case de estratégia política`}
                      fill
                      quality={90}
                      sizes={getImageSizes(item.imageAspect)}
                      className="-z-20 object-cover group-hover:scale-105"
                      style={{ objectPosition: item.imagePosition }}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 bg-linear-to-b from-[#74747400] from-35% to-[#0e0e0e] to-95%"
                    />

                    <h3 className="w-full text-[max(24px,8.66cqw)] leading-[1.05] font-bold [font-family:var(--general-font)]!">
                      {item.name}
                    </h3>
                    <p className="mt-[3.5cqw] max-w-[60.2cqw] text-[max(13px,3.9cqw)] leading-[1.18] font-bold uppercase">
                      {item.headline}
                    </p>
                    <Link
                      href={casePath(item.slug)}
                      aria-label={`Ler o case de ${item.name}`}
                      className="mt-[5.5cqw] flex h-[max(44px,15cqw)] w-[71.7cqw] items-center justify-center rounded-[2.4cqw] bg-green-system text-[max(15px,4.33cqw)] leading-[1.18] text-secondary transition-[filter] hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-system"
                    >
                      Quero acessar
                    </Link>
                  </div>
                </article>
              ))}
              <div aria-hidden="true" className="shrink-0 basis-(--gutter)" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cases;
