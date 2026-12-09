import type { Metadata } from "next";
import { notFound } from "next/navigation";

import CaseHero from "@/components/cases/case-hero";
import CasePager from "@/components/cases/case-pager";
import CaseSection, { toneFor } from "@/components/cases/case-section";
import { plainText } from "@/components/cases/rich-text";
import SiteHeader from "@/components/layout/site-header";
import Footer from "@/components/sections/footer";
import StructuredData from "@/components/seo/structured-data";
import {
  type CaseEntry,
  casePath,
  caseStudies,
  getAdjacentCases,
  getCaseStudy,
} from "@/lib/cases";
import { casePhotos } from "@/lib/cases/media-files";
import { absoluteUrl, site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/cases/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};

  const url = casePath(study.slug);
  const image = {
    url: study.card.imagePath,
    alt: `${study.card.name}, case de estratégia política de ${site.name}`,
  };

  return {
    title: study.seo.title,
    description: study.seo.description,
    keywords: [...study.seo.keywords, site.name, "case de marketing político"],
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      locale: site.locale,
      siteName: site.name,
      url,
      title: `${study.seo.title} | ${site.name}`,
      description: study.seo.description,
      publishedTime: study.publishedAt,
      authors: [absoluteUrl("/")],
      section: "Cases",
      tags: study.seo.keywords,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: `${study.seo.title} | ${site.name}`,
      description: study.seo.description,
      images: [image],
    },
  };
}

const caseGraph = (study: CaseEntry) => {
  const url = absoluteUrl(casePath(study.slug));
  const person = { "@id": absoluteUrl("/#person") };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        url,
        mainEntityOfPage: url,
        headline: study.seo.title,
        alternativeHeadline: plainText(study.hero.title),
        description: study.seo.description,
        image: casePhotos(study).map((photo) => ({
          "@type": "ImageObject",
          url: absoluteUrl(photo.src),
          contentUrl: absoluteUrl(photo.src),
          caption: photo.caption,
          creditText: site.name,
        })),
        datePublished: study.publishedAt,
        dateModified: study.publishedAt,
        inLanguage: site.language,
        articleSection: "Cases",
        keywords: study.seo.keywords.join(", "),
        author: {
          ...person,
          "@type": "Person",
          name: site.name,
          url: absoluteUrl("/"),
        },
        publisher: person,
        isPartOf: { "@id": absoluteUrl("/#website") },
        about: {
          "@type": "Person",
          name: study.card.name,
          jobTitle: `Candidatura a ${study.office.toLowerCase()} · Eleições ${study.card.year}`,
          homeLocation: { "@type": "Place", name: study.location },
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
          {
            "@type": "ListItem",
            position: 3,
            name: study.card.name,
            item: url,
          },
        ],
      },
    ],
  };
};

export default async function CasePage({ params }: PageProps<"/cases/[slug]">) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const { previous, next } = getAdjacentCases(study.slug);

  return (
    <>
      <StructuredData data={caseGraph(study)} />
      <SiteHeader
        links={study.nav}
        cta={{ href: "#contato", label: "Fale comigo" }}
        progress
      />
      <main id="conteudo">
        <article>
          <CaseHero study={study} />
          {study.sections.map((section, index) => (
            <CaseSection
              key={section.id}
              section={section}
              tone={toneFor(section, index)}
            />
          ))}
        </article>
        <CasePager previous={previous} next={next} />
      </main>
      <Footer />
    </>
  );
}
