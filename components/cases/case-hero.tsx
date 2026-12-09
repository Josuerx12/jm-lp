import { ArrowDown, ChevronRight } from "lucide-react";
import Link from "next/link";

import type { CaseEntry } from "@/lib/cases";
import { ButtonLink } from "../ui/button";
import { MediaFrame } from "./case-media";
import RichText from "./rich-text";

/** Abertura do case: breadcrumb, título, contexto, foto oficial e números. */
const CaseHero = ({ study }: { study: CaseEntry }) => {
  const { hero, card, stats } = study;

  return (
    <div className="tone-dark relative overflow-hidden bg-[radial-gradient(circle_at_80%_10%,rgb(215_255_56/0.09)_0%,transparent_45%),radial-gradient(circle_at_50%_30%,#111_0%,#080808_55%,#060606_100%)] pt-28 pb-16 md:pt-36 md:pb-24">
      <section>
        <nav aria-label="Você está em" className="text-sm text-white/60">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li className="flex items-center gap-1.5">
              <Link href="/" className="hover:text-green-system">
                Início
              </Link>
              <ChevronRight size={14} aria-hidden="true" />
            </li>
            <li className="flex items-center gap-1.5">
              <Link href="/cases" className="hover:text-green-system">
                Cases
              </Link>
              <ChevronRight size={14} aria-hidden="true" />
            </li>
            <li aria-current="page" className="text-white">
              {card.name}
            </li>
          </ol>
        </nav>

        <div className="mt-10 grid items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
          <div>
            <p className="inline-flex flex-wrap items-center gap-2.5 rounded-full bg-(--c-chip-bg) px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-green-system uppercase">
              {hero.kicker ?? "Case"}
              <span aria-hidden="true">·</span>
              Eleições {card.year}
            </p>
            <h1 className="mt-6 text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-7xl">
              <RichText text={hero.title} />
              {hero.subtitle && (
                <span className="mt-5 block font-(family-name:--general-font) text-xl leading-snug font-semibold text-white/90 sm:text-2xl">
                  {hero.subtitle}
                </span>
              )}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75 sm:text-xl">
              <RichText text={hero.lede} />
            </p>

            <ul
              className="mt-7 flex flex-wrap gap-2"
              aria-label="Informações do case"
            >
              {hero.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-white/15 px-3.5 py-1.5 text-sm text-white/80"
                >
                  {tag}
                </li>
              ))}
            </ul>

            {hero.credit && (
              <p className="mt-6 text-sm text-white/60">
                <RichText text={hero.credit} />
              </p>
            )}

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink
                href={hero.primaryAction.href}
                className="gap-2 text-base! sm:px-7! sm:py-4!"
              >
                {hero.primaryAction.label}
                <ArrowDown size={20} aria-hidden="true" />
              </ButtonLink>
              {hero.secondaryAction && (
                <ButtonLink
                  href={hero.secondaryAction.href}
                  className="bg-transparent! text-base! text-white! hover:bg-white/10! sm:px-7! sm:py-4!"
                >
                  {hero.secondaryAction.label}
                </ButtonLink>
              )}
            </div>
          </div>

          <figure className="mx-auto w-full max-w-md lg:max-w-none">
            <MediaFrame
              media={{
                type: "photo",
                src: hero.image?.src ?? card.imagePath,
                title: card.name,
                description: hero.caption.text,
                shape: "portrait",
              }}
              objectPosition={
                hero.image ? hero.image.position : card.imagePosition
              }
              sizes="(max-width: 1024px) 448px, 40vw"
              preload
              className="rounded-[2rem]"
            />
            <figcaption className="mt-4 flex items-center justify-between gap-4 border-t border-white/10 pt-4 text-sm">
              <span>
                <strong className="block text-white">
                  {hero.caption.title}
                </strong>
                <span className="text-white/60">{hero.caption.text}</span>
              </span>
              <span className="font-(family-name:--title-font) text-3xl text-green-system">
                {card.year}
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="mt-16 md:mt-20">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-secondary/15 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col-reverse justify-end gap-2 bg-green-system p-5 text-secondary sm:p-7"
            >
              <dt className="text-sm leading-snug text-secondary/75">
                <span className="block text-[11px] font-semibold tracking-[0.16em] text-secondary uppercase">
                  {stat.label}
                </span>
                {stat.text}
              </dt>
              <dd className="font-(family-name:--title-font) text-3xl leading-none sm:text-5xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
};

export default CaseHero;
