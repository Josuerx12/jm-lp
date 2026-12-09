import { mediaFor, strategistPhoto } from "../media";
import type { CaseStudy } from "../types";

const { photo, video } = mediaFor("kassiano-tavares");

export const kassianoTavares: CaseStudy = {
  slug: "kassiano-tavares",
  seo: {
    title: "Kassiano Tavares: case de reeleição 2024",
    description:
      "Case de comunicação de mandato e campanha de reeleição de Kassiano Tavares em Campos dos Goytacazes. Conheça o diagnóstico, a narrativa e o resultado do projeto.",
    keywords: [
      "Kassiano Tavares",
      "vereador Campos dos Goytacazes",
      "reeleição vereador",
      "comunicação de mandato",
      "eleições 2024",
    ],
  },
  publishedAt: "2026-12-01",
  office: "Vereador",
  location: "Campos dos Goytacazes / RJ",
  nav: [
    { href: "#cenario", label: "O desafio" },
    { href: "#estrategia", label: "Estratégia" },
    { href: "#portfolio", label: "Portfólio" },
    { href: "#resultado", label: "Resultados" },
  ],
  hero: {
    kicker: "Case de campanha",
    title: "De 1.546 a ==5.790 votos.==",
    subtitle: "Uma reeleição construída antes da campanha.",
    lede: "A trajetória de comunicação do mandato e da campanha de Kassiano Tavares, vereador mais votado de Campos dos Goytacazes em 2024.",
    tags: ["Campos dos Goytacazes / RJ", "Vereança 2024", "Reeleição"],
    primaryAction: { label: "Conheça o case", href: "#cenario" },
    secondaryAction: { label: "Ver materiais da campanha", href: "#portfolio" },
    caption: {
      title: "Kassiano Tavares",
      text: "Comunicação de mandato e reeleição",
    },
    image: { src: "/cases/kassiano-tavares/fotos/01-hero.jpg" },
  },
  stats: [
    { label: "2020", value: "1.546", text: "votos" },
    { label: "2024", value: "5.790", text: "votos" },
    {
      label: "Crescimento absoluto",
      value: "+4.244",
      text: "votos em relação a 2020",
    },
    {
      label: "Crescimento relativo",
      value: "+274,5%",
      text: "entre as duas eleições",
    },
  ],
  sections: [
    {
      id: "cenario",
      number: "01",
      eyebrow: "O cenário",
      title: "Uma disputa marcada pela fragmentação.",
      blocks: [
        {
          type: "split",
          main: [
            {
              type: "prose",
              paragraphs: [
                "Em 2020, Kassiano Tavares foi eleito vereador com 1.546 votos. Quatro anos depois, enfrentou uma disputa em que diferentes candidaturas concorriam pelo mesmo espaço político, inclusive dentro do próprio partido.",
                "Na leitura estratégica do projeto, a presença de nomes tradicionais, a saturação de promessas e a disputa pela autoria de determinadas realizações criavam ruídos na comunicação. O desafio era apresentar a atuação parlamentar de maneira clara, documentada e coerente com a sua trajetória.",
              ],
            },
            {
              type: "pull",
              text: "O desafio não era simplesmente publicar mais. Era organizar a comunicação de um trabalho que já existia.",
            },
          ],
          aside: [
            {
              type: "media",
              item: photo(
                "02-cenario.jpg",
                "Atuação parlamentar e presença nas comunidades.",
                {
                  shape: "square",
                  description: "Kassiano Tavares acompanha obra em via pública",
                },
              ),
            },
          ],
        },
      ],
    },
    {
      id: "diagnostico",
      number: "02",
      eyebrow: "Diagnóstico",
      title: "Antes de comunicar, compreender o cenário.",
      lede: "A análise SWOT abaixo sintetiza as forças, limitações e condições externas identificadas durante o projeto, conforme o relato da equipe.",
      blocks: [
        {
          type: "swot",
          strengths: {
            title: "Forças",
            items: [
              "Histórico de atuação parlamentar.",
              "Presença nas comunidades.",
              "Entregas concretas do mandato.",
              "Proximidade com a população.",
            ],
          },
          weaknesses: {
            title: "Fraquezas",
            items: [
              "Fragmentação do reduto eleitoral.",
              "Concorrência interna.",
              "Necessidade de consolidar reconhecimento.",
            ],
          },
          opportunities: {
            title: "Oportunidades",
            items: [
              "Comunicação de resultados concretos.",
              "Valorização da trajetória comunitária.",
              "Integração dos canais digitais.",
            ],
          },
          threats: {
            title: "Ameaças",
            items: [
              "Concorrência de lideranças tradicionais.",
              "Disputa de espaço no mesmo campo político.",
              "Ruídos sobre a autoria de realizações.",
            ],
          },
        },
      ],
    },
    {
      id: "estrategia",
      number: "03",
      eyebrow: "A trajetória do projeto",
      title: "O trabalho começou em 2023, ainda durante o mandato.",
      lede: "A comunicação de mandato estabeleceu uma relação de continuidade com a campanha de reeleição. O projeto reuniu documentação da atuação parlamentar, planejamento, narrativa e acompanhamento de equipe.",
      blocks: [
        {
          type: "timeline",
          items: [
            {
              date: "2020",
              title: "Primeiro resultado",
              text: "Eleição com 1.546 votos. O resultado anterior é a referência para o comparativo do case.",
            },
            {
              date: "2023",
              title: "Comunicação do mandato",
              text: "Início da estruturação estratégica, com organização dos conteúdos sobre atividades, entregas e presença comunitária.",
            },
            {
              date: "2024",
              title: "Campanha de reeleição",
              text: "Continuidade da comunicação, integração das equipes e registro das ações durante o período eleitoral. Resultado: 5.790 votos.",
            },
          ],
        },
        {
          type: "split",
          main: [
            {
              type: "prose",
              paragraphs: [
                "O conceito que sintetizava a visão de trabalho era **“Quem planta antes, colhe melhor.”** A comunicação foi organizada a partir da atuação que já vinha sendo desenvolvida, em vez de apresentar a trajetória somente no período eleitoral.",
                "A execução contou com a participação do candidato e da equipe, conectando atividades presenciais e registros digitais.",
              ],
            },
          ],
          aside: [
            {
              type: "media",
              item: photo(
                "03-mandato-2023.jpg",
                "Comunicação de mandato: registros anteriores à campanha eleitoral.",
                {
                  description: "Kassiano Tavares conversa com moradores na rua",
                },
              ),
            },
          ],
        },
      ],
    },
    {
      id: "narrativa",
      number: "04",
      eyebrow: "Posicionamento e narrativa",
      title: "A mensagem expressava uma trajetória de continuidade.",
      blocks: [
        {
          type: "split",
          main: [
            {
              type: "concept",
              label: "Conceito da campanha de 2024",
              quote: "É Kassiano Tavares de novo, sempre, povo!",
              foot: "Registro da narrativa utilizada na campanha.",
            },
          ],
          aside: [
            {
              type: "cards",
              columns: 1,
              items: [
                {
                  index: "01.",
                  title: "Continuidade",
                  text: "O “de novo” fazia referência ao mandato anterior e à candidatura à reeleição.",
                },
                {
                  index: "02.",
                  title: "Consistência",
                  text: "O “sempre” expressava a ideia de uma atuação que não se restringia ao período eleitoral.",
                },
                {
                  index: "03.",
                  title: "Proximidade",
                  text: "A referência ao povo refletia a dimensão comunitária presente no discurso da campanha.",
                },
              ],
            },
          ],
        },
        {
          type: "split",
          main: [
            { type: "subheading", text: "O conceito dos “caroneiros”" },
            {
              type: "prose",
              paragraphs: [
                "A disputa de narrativas sobre determinadas realizações do mandato levou a equipe a desenvolver o conceito dos “caroneiros”. O termo expressava a leitura da campanha sobre tentativas de associação a resultados de autoria disputada.",
                "Segundo o relato do projeto, a expressão circulou também entre apoiadores. Trata-se de um registro histórico da linguagem utilizada na campanha, não de uma constatação independente sobre a conduta de terceiros.",
              ],
            },
          ],
          aside: [
            {
              type: "media",
              item: photo(
                "04-conceito-caroneiros.jpg",
                "Registro de material criativo desenvolvido durante a campanha.",
                {
                  description: "Kassiano Tavares celebrado por apoiadores",
                },
              ),
            },
          ],
        },
      ],
    },
    {
      id: "atuacao",
      number: "05",
      eyebrow: "Escopo do projeto",
      title: "Uma atuação que foi além da produção de conteúdo.",
      lede: "Estratégia, comunicação e marketing político por Jônatas Manhães, em conjunto com o candidato e a equipe do projeto.",
      blocks: [
        {
          type: "cards",
          columns: 3,
          items: [
            {
              index: "01",
              title: "Diagnóstico e planejamento",
              text: "Leitura do cenário e organização das prioridades de comunicação.",
            },
            {
              index: "02",
              title: "Comunicação de mandato",
              text: "Documentação e apresentação das atividades parlamentares e de seus resultados.",
            },
            {
              index: "03",
              title: "Posicionamento e narrativa",
              text: "Desenvolvimento da mensagem e dos conceitos criativos do projeto.",
            },
            {
              index: "04",
              title: "Direção de conteúdo",
              text: "Planejamento editorial, vídeos, peças digitais e materiais eleitorais.",
            },
            {
              index: "05",
              title: "Integração de canais",
              text: "Organização da comunicação em redes sociais, WhatsApp e atividades presenciais.",
            },
            {
              index: "06",
              title: "Orientação de equipe",
              text: "Alinhamento e acompanhamento do trabalho de comunicação.",
            },
          ],
        },
      ],
    },
    {
      id: "portfolio",
      number: "06",
      eyebrow: "Portfólio criativo",
      title: "O projeto em imagens e vídeos.",
      lede: "Espaço para os materiais originais da campanha, registros de bastidores e trabalhos audiovisuais desenvolvidos durante o projeto.",
      blocks: [
        { type: "subheading", text: "Galeria de fotografias e peças" },
        {
          type: "gallery",
          columns: 3,
          items: [
            photo("05-territorio.jpg", "Atuação no território", {
              shape: "square",
              description: "Acompanhamento de obra no bairro",
            }),
            photo("06-agenda.jpg", "Registros de agenda", {
              shape: "square",
              description: "Visita de porta em porta aos moradores",
            }),
            photo("07-bastidores.jpg", "Bastidor de sessão", {
              shape: "square",
              description: "Kassiano Tavares no plenário da Câmara Municipal",
            }),
            photo("08-identidade.jpg", "Identidade visual e peças digitais", {
              shape: "square",
              fit: "contain",
              description: "Peça de campanha para as redes sociais",
            }),
            photo("09-materiais.jpg", "Materiais da campanha", {
              shape: "square",
              fit: "contain",
              description: "Peça de campanha com o número 11111",
            }),
            photo("10-equipe.jpg", "Mandato atuante", {
              shape: "square",
              description: "Pronunciamento na tribuna da Câmara Municipal",
            }),
          ],
        },
        { type: "subheading", text: "Produções audiovisuais" },
        {
          type: "gallery",
          columns: 2,
          items: [
            video("01-video-campanha.mp4", "Vídeo institucional da campanha", {
              shape: "vertical",
            }),
            video("02-bastidores.mp4", "Conteúdo audiovisual e bastidores", {
              shape: "vertical",
            }),
          ],
        },
      ],
    },
    {
      id: "resultado",
      number: "07",
      eyebrow: "Resultado nas urnas",
      blocks: [
        {
          type: "split",
          main: [
            {
              type: "bars",
              title: "Evolução da votação",
              ariaLabel:
                "2020: 1546 votos. 2024: 5790 votos. Crescimento de 4244 votos.",
              bars: [
                { label: "2020", display: "1.546 votos", value: 26.7012 },
                { label: "2024", display: "5.790 votos", value: 100 },
              ],
              delta: {
                value: "+4.244",
                text: "votos em relação à eleição anterior",
              },
              source:
                "Fonte: dados informados no briefing do case. Percentual calculado a partir das duas votações.",
            },
          ],
          aside: [
            {
              type: "bigNumber",
              value: "+274,5%",
              title: "Vereador mais votado de Campos em 2024.",
            },
            {
              type: "prose",
              paragraphs: [
                "Kassiano Tavares passou de 1.546 votos em 2020 para 5.790 em 2024, alcançando aproximadamente 3,74 vezes a votação anterior.",
                "O desempenho é apresentado no contexto do conjunto do trabalho: atuação parlamentar, presença nas comunidades, trajetória, participação da equipe e comunicação. Não é possível isolar a contribuição de cada fator para o resultado eleitoral.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "contato",
      number: "08",
      eyebrow: "Sobre o estrategista",
      title: "Comunicação política não começa no post. Começa na estratégia.",
      blocks: [
        {
          type: "author",
          role: "Jônatas Manhães | Consultor e estrategista",
          paragraphs: [
            "Há mais de 10 anos nos bastidores da política, atuo com estratégia, comunicação e marketing político para mandatos, pré-campanhas, campanhas eleitorais e governos.",
            "À frente da MX3 Marketing Político, desenvolvo trabalhos de diagnóstico, planejamento, posicionamento, comunicação institucional e orientação de equipes.",
          ],
          photo: strategistPhoto,
          cta: true,
        },
      ],
    },
  ],
};
