"use client";

import { ChevronDown } from "lucide-react";
import Image from "next/image";
import { useId, useState } from "react";

import type { Ebook } from "@/lib/content";

const EbookCard = ({ ebook }: { ebook: Ebook }) => {
  const [openMoreAbout, setOpenMoreAbout] = useState(false);
  const detailsId = useId();

  const handleOpenMoreAbout = () => {
    setOpenMoreAbout((prev) => !prev);
  };

  const isFree = ebook.access === "free";
  const isExternal = /^https?:\/\//.test(ebook.url);

  return (
    <article
      key={ebook.slug}
      className="min-w-0 flex-[0_0_92%] pl-4 sm:flex-[0_0_52%] sm:pl-6 lg:flex-[0_0_33.333%] xl:flex-[0_0_25%]"
    >
      <div className="group flex h-full min-h-131 flex-col items-center rounded-[30px] bg-[#151515] px-5 pt-5 pb-7 sm:min-h-143 sm:px-7">
        <div className="motion-float-slow relative w-full max-w-68 aspect-[823/1078]">
          {isFree && (
            <span className="absolute top-3 -right-2 z-10 rounded-full bg-green-system px-3 py-1 text-xs font-bold tracking-[0.12em] text-secondary uppercase shadow-[0_0_14px_rgb(215_255_56/0.45)]">
              Gratuito
            </span>
          )}
          <Image
            src={ebook.imagePath}
            alt={`Capa do e-book ${ebook.title}`}
            fill
            sizes="(max-width: 640px) 80vw, (max-width: 1024px) 44vw, (max-width: 1280px) 28vw, 270px"
            className="object-contain drop-shadow-[0_18px_40px_rgb(215_255_56/0.12)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] group-hover:-rotate-1"
          />
        </div>

        <h3 className="mt-5 max-w-64 text-center text-lg leading-tight font-medium">
          {ebook.title}
        </h3>

        <p
          className={`mt-3 max-w-72 text-center text-base leading-snug text-white/65 ${openMoreAbout ? "" : "line-clamp-3"}`}
        >
          {ebook.teaser}
        </p>

        <button
          type="button"
          onClick={handleOpenMoreAbout}
          aria-expanded={openMoreAbout}
          aria-controls={detailsId}
          className="mt-4 mb-6 w-fit mx-auto inline-flex items-center gap-1.5 self-start text-sm font-medium text-white/60 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-system"
        >
          <ChevronDown
            size={15}
            strokeWidth={3}
            className={`text-green-system transition-transform duration-500 ease-out motion-reduce:transition-none ${
              openMoreAbout ? "rotate-180" : ""
            }`}
          />
          {openMoreAbout ? "Ver menos" : "Ver mais"}
        </button>

        <div
          id={detailsId}
          className={`grid w-full transition-[grid-template-rows,opacity,margin] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            openMoreAbout
              ? "mt-0 grid-rows-[1fr] opacity-100"
              : "mt-0 grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <div className="mx-auto flex max-w-72 flex-col gap-5 pb-6 text-center text-base leading-[1.3] text-white/65">
              <p>{ebook.description}</p>
              <p>
                <strong className="font-semibold text-green-system">
                  Ideal para:
                </strong>{" "}
                {ebook.idealFor}
              </p>
            </div>
          </div>
        </div>

        <a
          href={ebook.url}
          {...(isExternal && { target: "_blank", rel: "noopener" })}
          className="mt-auto flex min-h-12 w-full items-center justify-center rounded-full bg-green-system px-6 py-3 text-lg font-semibold md:text-base text-secondary transition-transform hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-green-system"
        >
          {isFree ? "Baixar grátis" : "Comprar e-book"}
          {isExternal && <span className="sr-only"> (abre em nova aba)</span>}
        </a>
      </div>
    </article>
  );
};

export default EbookCard;
