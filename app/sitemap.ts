import type { MetadataRoute } from "next";

import { casePath, caseStudies } from "@/lib/cases";
import { casePhotos } from "@/lib/cases/media-files";
import { cases, ebooks } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl("/"),
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      images: [
        absoluteUrl("/opengraph-image.jpg"),
        absoluteUrl("/images/logo.png"),
        ...cases.map((item) => absoluteUrl(item.imagePath)),
        ...ebooks.map((ebook) => absoluteUrl(ebook.imagePath)),
      ],
    },
    {
      url: absoluteUrl("/cases"),
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...caseStudies.map((study) => ({
      url: absoluteUrl(casePath(study.slug)),
      lastModified: new Date(study.publishedAt),
      changeFrequency: "yearly" as const,
      priority: 0.7,
      // Todas as fotos publicadas do case (sitemap de imagens do Google).
      images: casePhotos(study).map((photo) => absoluteUrl(photo.src)),
    })),
  ];
}
