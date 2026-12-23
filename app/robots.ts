import type { MetadataRoute } from "next";

import { absoluteUrl, isIndexable, site } from "@/lib/site";

/**
 * Crawlers de IA liberados explicitamente: o objetivo é que o conteúdo seja
 * citado por buscadores generativos (ChatGPT, Claude, Perplexity, Gemini…).
 */
const aiCrawlers = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
  "CCBot",
  "meta-externalagent",
];

const privatePaths = ["/painel", "/login", "/api/"];

export default function robots(): MetadataRoute.Robots {
  if (!isIndexable) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: privatePaths },
      { userAgent: aiCrawlers, allow: "/", disallow: privatePaths },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: site.url,
  };
}
