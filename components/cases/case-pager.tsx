import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { type CaseEntry, casePath } from "@/lib/cases";

const PagerCard = ({
  study,
  direction,
}: {
  study: CaseEntry;
  direction: "previous" | "next";
}) => {
  const Icon = direction === "previous" ? ArrowLeft : ArrowRight;
  return (
    <Link
      href={casePath(study.slug)}
      className="group relative isolate flex min-h-64 flex-col justify-end overflow-hidden rounded-3xl p-6 text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-system sm:p-8"
    >
      <Image
        src={study.card.imagePath}
        alt=""
        fill
        sizes="(max-width: 768px) 100vw, 600px"
        className="-z-20 object-cover transition-transform duration-500 group-hover:scale-105"
        style={{ objectPosition: study.card.imagePosition }}
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-black via-black/70 to-black/10"
      />
      <span className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-green-system uppercase">
        {direction === "previous" && <Icon size={16} aria-hidden="true" />}
        {direction === "previous" ? "Case anterior" : "Próximo case"} ·{" "}
        {study.card.year}
        {direction === "next" && <Icon size={16} aria-hidden="true" />}
      </span>
      <span className="mt-3 font-(family-name:--title-font) text-3xl leading-tight">
        {study.card.name}
      </span>
      <span className="mt-2 max-w-md text-white/75">{study.card.headline}</span>
    </Link>
  );
};

/** Navegação cronológica entre os cases, no fim de cada página. */
const CasePager = ({
  previous,
  next,
}: {
  previous?: CaseEntry;
  next?: CaseEntry;
}) => (
  <nav aria-label="Outros cases" className="tone-dark py-20 md:py-28">
    <section>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="text-3xl sm:text-4xl">Continue pela linha do tempo</h2>
        <Link
          href="/cases"
          className="font-semibold text-green-system underline-offset-4 hover:underline"
        >
          Ver todos os cases
        </Link>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {previous ? (
          <PagerCard study={previous} direction="previous" />
        ) : (
          <div className="hidden md:block" />
        )}
        {next && <PagerCard study={next} direction="next" />}
      </div>
    </section>
  </nav>
);

export default CasePager;
