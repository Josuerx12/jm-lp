import { ArrowRight, ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import SiteHeader from "@/components/layout/site-header";
import Footer from "@/components/sections/footer";
import StructuredData from "@/components/seo/structured-data";
import { casePath, caseStudies } from "@/lib/cases";
import { absoluteUrl, site } from "@/lib/site";

const description =
  "Cases de estratégia política, comunicação eleitoral e posicionamento conduzidos por Jônatas Manhães, em ordem cronológica: diagnóstico, narrativa, execução e resultado de cada campanha.";

export const metadata: Metadata = {
  title: "Cases de marketing político",
  description,
  alternates: { canonical: "/cases" },
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.name,
    url: "/cases",
    title: `Cases de marketing político | ${site.name}`,
    description,
  },
};

const years = [...new Set(caseStudies.map((study) => study.card.year))];

const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": absoluteUrl("/cases#webpage"),
      url: absoluteUrl("/cases"),
      name: `Cases de marketing político | ${site.name}`,
      description,
      inLanguage: site.language,
      isPartOf: { "@id": absoluteUrl("/#website") },
      about: { "@id": absoluteUrl("/#person") },
      mainEntity: {
        "@type": "ItemList",
        itemListOrder: "https://schema.org/ItemListOrderAscending",
        itemListElement: caseStudies.map((study, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: absoluteUrl(casePath(study.slug)),
          name: study.seo.title,
        })),
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Início",
          item: absoluteUrl("/"),
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Cases",
          item: absoluteUrl("/cases"),
        },
      ],
    },
  ],
};

export default function CasesPage() {
  return (
    <>
      <StructuredData data={graph} />
      <SiteHeader
        links={[
          { href: "/", label: "Início" },
          ...years.map((year) => ({
            href: `#eleicoes-${year}`,
            label: `Eleições ${year}`,
          })),
        ]}
        cta={{ href: "#contact", label: "Fale comigo" }}
      />
      <main id="conteudo" className="tone-dark">
        <div className="bg-[radial-gradient(circle_at_80%_10%,rgb(215_255_56/0.09)_0%,transparent_45%),radial-gradient(circle_at_50%_30%,#111_0%,#080808_55%,#060606_100%)] pt-28 pb-12 md:pt-36 md:pb-16">
          <section>
            <nav aria-label="Você está em" className="text-sm text-white/60">
              <ol className="flex items-center gap-1.5">
                <li className="flex items-center gap-1.5">
                  <Link href="/" className="hover:text-green-system">
                    Início
                  </Link>
                  <ChevronRight size={14} aria-hidden="true" />
                </li>
                <li aria-current="page" className="text-white">
                  Cases
                </li>
              </ol>
            </nav>
            <p className="mt-10 inline-flex rounded-full bg-(--c-chip-bg) px-5 py-1.5 text-xs font-semibold tracking-[0.18em] text-green-system">
              CASES
            </p>
            <h1 className="mt-6 max-w-3xl text-4xl leading-[1.05] sm:text-6xl">
              Estratégia aplicada em{" "}
              <span className="text-green-system">campanhas reais</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75 sm:text-xl">
              Cada campanha possui um cenário, um desafio e uma dinâmica
              eleitoral diferente. Os cases estão organizados em ordem
              cronológica, da eleição mais antiga à mais recente.
            </p>
          </section>
        </div>

        <section className="pb-24 md:pb-32">
          <ol className="space-y-16">
            {years.map((year) => (
              <li key={year} id={`eleicoes-${year}`}>
                <h2 className="flex items-center gap-4 text-3xl sm:text-4xl">
                  <span className="text-green-system">{year}</span>
                  <span
                    aria-hidden="true"
                    className="h-px flex-1 bg-white/15"
                  />
                </h2>
                <ul className="mt-8 grid gap-6 md:grid-cols-2">
                  {caseStudies
                    .filter((study) => study.card.year === year)
                    .map((study) => (
                      <li key={study.slug}>
                        <Link
                          href={casePath(study.slug)}
                          className="group grid h-full overflow-hidden rounded-3xl bg-[#141414] ring-1 ring-white/10 transition hover:ring-green-system/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-system sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)]"
                        >
                          <span className="relative block aspect-[4/3] sm:aspect-auto sm:min-h-72">
                            <Image
                              src={study.card.imagePath}
                              alt={`${study.card.name}, case de estratégia política`}
                              fill
                              sizes="(max-width: 640px) 100vw, (max-width: 768px) 80vw, 280px"
                              className="object-cover transition-transform duration-500 group-hover:scale-105"
                              style={{
                                objectPosition: study.card.imagePosition,
                              }}
                            />
                          </span>
                          <span className="flex flex-col p-6 sm:p-7">
                            <span className="text-xs font-semibold tracking-[0.16em] text-white/60 uppercase">
                              {study.office} · {study.location}
                            </span>
                            <span className="mt-3 font-(family-name:--title-font) text-3xl leading-tight">
                              {study.card.name}
                            </span>
                            <span className="mt-3 leading-relaxed text-white/75">
                              {study.card.headline}
                            </span>
                            <span className="mt-auto inline-flex items-center gap-2 pt-6 font-semibold text-green-system">
                              Ler o case
                              <ArrowRight
                                size={18}
                                aria-hidden="true"
                                className="transition-transform group-hover:translate-x-1"
                              />
                            </span>
                          </span>
                        </Link>
                      </li>
                    ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>
      </main>
      <Footer />
    </>
  );
}
