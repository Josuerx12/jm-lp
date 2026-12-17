import { casePath } from "@/lib/cases";
import { audiences, cases, ebooks, services } from "@/lib/content";
import { absoluteUrl, sameAs, site } from "@/lib/site";

const ids = {
  website: absoluteUrl("/#website"),
  page: absoluteUrl("/#webpage"),
  person: absoluteUrl("/#person"),
  logo: absoluteUrl("/#logo"),
};

const knowsAbout = [
  "Marketing político",
  "Estratégia eleitoral",
  "Comunicação política",
  "Posicionamento político",
  "Pré-campanha",
  "Campanhas eleitorais",
  "Mandatos parlamentares",
  "Mobilização eleitoral",
  "Articulação territorial",
  "Estratégia digital e produção de conteúdo",
];

/**
 * Dados estruturados (schema.org) em um único @graph: WebSite, ProfilePage,
 * Person (com os serviços oferecidos) e os e-books. Tudo aqui espelha o
 * conteúdo visível da página, como pede a diretriz do Google.
 */
const JsonLd = () => {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": ids.website,
        url: absoluteUrl("/"),
        name: site.name,
        alternateName: site.alternateNames,
        description: site.description,
        inLanguage: site.language,
        publisher: { "@id": ids.person },
      },
      {
        "@type": "ProfilePage",
        "@id": ids.page,
        url: absoluteUrl("/"),
        name: site.title,
        description: site.description,
        inLanguage: site.language,
        isPartOf: { "@id": ids.website },
        about: { "@id": ids.person },
        mainEntity: { "@id": ids.person },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: absoluteUrl("/opengraph-image.jpg"),
          width: 1200,
          height: 630,
        },
      },
      {
        "@type": "Person",
        "@id": ids.person,
        name: site.name,
        alternateName: site.alternateNames,
        jobTitle: site.jobTitle,
        description:
          "Consultor e estrategista de marketing político, com atuação direta na construção de campanhas, mandatos e projetos políticos. Integra comunicação digital, produção estratégica de conteúdo, articulação territorial e mobilização política. No pleito de 2024, atuou na estratégia de campanhas que alcançaram primeiro e segundo lugar em votação no mesmo município e participou da campanha que elegeu a vereadora mais jovem do Brasil.",
        url: absoluteUrl("/"),
        image: absoluteUrl("/opengraph-image.jpg"),
        logo: {
          "@type": "ImageObject",
          "@id": ids.logo,
          url: absoluteUrl("/images/logo.png"),
          width: 1658,
          height: 878,
        },
        email: `mailto:${site.contact.email}`,
        telephone: site.contact.phoneE164,
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer service",
          telephone: site.contact.phoneE164,
          email: site.contact.email,
          url: site.contact.whatsapp,
          availableLanguage: "Portuguese",
          areaServed: "BR",
        },
        nationality: { "@type": "Country", name: "Brasil" },
        knowsLanguage: site.language,
        knowsAbout,
        ...(sameAs.length > 0 && { sameAs }),
        hasOccupation: {
          "@type": "Occupation",
          name: "Estrategista de marketing político",
          occupationLocation: { "@type": "Country", name: "Brasil" },
          skills: knowsAbout.join(", "),
        },
        makesOffer: services.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.title,
            description: service.description,
            serviceType: "Consultoria em marketing político",
            audience: {
              "@type": "Audience",
              audienceType: audiences.join(", "),
            },
            areaServed: { "@type": "Country", name: "Brasil" },
            provider: { "@id": ids.person },
          },
        })),
        subjectOf: cases.map((item) => ({
          "@type": "CreativeWork",
          name: `Case: ${item.name}`,
          abstract: item.headline,
          image: absoluteUrl(item.imagePath),
          url: absoluteUrl(casePath(item.slug)),
        })),
      },
      ...ebooks.map((ebook) => ({
        "@type": "Book",
        "@id": absoluteUrl(`/#ebook-${ebook.slug}`),
        name: ebook.title,
        description: `${ebook.teaser} ${ebook.description}`,
        bookFormat: "https://schema.org/EBook",
        inLanguage: site.language,
        image: absoluteUrl(ebook.imagePath),
        url: ebook.url.startsWith("#") ? absoluteUrl("/#ebooks") : ebook.url,
        author: { "@id": ids.person },
        audience: { "@type": "Audience", audienceType: ebook.idealFor },
        ...(ebook.access === "free" && {
          isAccessibleForFree: true,
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "BRL",
            availability: "https://schema.org/InStock",
            url: ebook.url,
          },
        }),
      })),
    ],
  };

  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON estático, com "<" escapado contra XSS
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
      }}
    />
  );
};

export default JsonLd;
