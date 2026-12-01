import { casePath, caseStudies } from "@/lib/cases";
import { audiences, ebooks, processSteps, services } from "@/lib/content";
import { absoluteUrl, sameAs, site } from "@/lib/site";

export const dynamic = "force-static";

/**
 * /llms.txt — resumo em Markdown para modelos de linguagem (padrão
 * llmstxt.org). Gerado a partir do mesmo conteúdo exibido na página.
 */
export function GET() {
  const list = (items: string[]) => items.map((item) => `- ${item}`).join("\n");

  const body = `# ${site.name}

> ${site.name} é ${site.jobTitle.toLowerCase()} no Brasil. Oferece consultoria em estratégia política, comunicação eleitoral e posicionamento para pré-candidatos, candidatos e mandatos que precisam estruturar comunicação, narrativa e mobilização eleitoral com método, clareza e direção.

Premissa de trabalho: sem estratégia, não existe campanha competitiva. Campanhas eleitorais competitivas não começam na eleição — começam na estratégia, ainda na pré-campanha.

## Sobre

${site.name} atua diretamente na construção de campanhas, mandatos e projetos políticos. A atuação vai além da comunicação: envolve leitura de cenário, definição estratégica e construção de posicionamento competitivo, integrando comunicação digital, produção estratégica de conteúdo, articulação territorial e mobilização política.

No pleito de 2024, atuou na estratégia de campanhas que alcançaram primeiro e segundo lugar em votação no mesmo município, além de participar da construção da campanha que elegeu a vereadora mais jovem do Brasil.

Atende:

${list(audiences)}

## Serviços

${list(services.map((service) => `**${service.title}:** ${service.description}`))}

## Metodologia

Toda campanha segue um processo, organizado em três etapas:

${list(processSteps.map((step) => `**${step.title}:** ${step.description}`))}

Antes de qualquer estratégia, o trabalho começa por um diagnóstico do cenário para identificar falhas estruturais, gargalos de comunicação, ausência de posicionamento e erros estratégicos invisíveis.

## Cases

${list(caseStudies.map((study) => `[${study.card.name} (${study.office}, ${study.card.year})](${absoluteUrl(casePath(study.slug))}): ${study.card.headline} ${study.seo.description}`))}

## E-books

${list(ebooks.map((ebook) => `**${ebook.title}:** ${ebook.description} Ideal para ${ebook.idealFor}`))}

## Contato

- Site: ${absoluteUrl("/")}
- E-mail: ${site.contact.email}
- Agendar consultoria estratégica: ${absoluteUrl("/#contact")}
${sameAs.map((url) => `- Perfil: ${url}`).join("\n")}

## Páginas

- [Página inicial](${absoluteUrl("/")}): apresentação, serviços, metodologia, resultados, cases, e-books e contato.
- [Cases](${absoluteUrl("/cases")}): campanhas reais com estratégia de ${site.name}, em ordem cronológica.
- [E-books](${absoluteUrl("/#ebooks")}): materiais sobre pré-campanha e estratégia política.
- [Sitemap](${absoluteUrl("/sitemap.xml")})
`;

  return new Response(body.replace(/\n{3,}/g, "\n\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
