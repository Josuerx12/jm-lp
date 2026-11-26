import type { MetadataRoute } from "next";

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
  ];
}
