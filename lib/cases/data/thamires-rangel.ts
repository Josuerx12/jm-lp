import { mediaFor, strategistPhoto } from "../media";
import type { CaseStudy } from "../types";

const { photo, video } = mediaFor("thamires-rangel");

export const thamiresRangel: CaseStudy = {
  slug: "thamires-rangel",
  seo: {
    title: "Thamires Rangel: case de campanha 2024",
    description:
      "Case da primeira campanha de Thamires Rangel em Campos dos Goytacazes em 2024. Conheça a construção de identidade política, a narrativa Tá cedo não! e o projeto audiovisual.",
    keywords: [
      "Thamires Rangel",
      "vereadora mais jovem do Brasil",
      "Tá cedo não",
      "vereadora Campos dos Goytacazes",
      "primeira campanha eleitoral",
      "eleições 2024",
    ],
  },
  publishedAt: "2026-12-01",
  office: "Vereadora",
  location: "Campos dos Goytacazes / RJ",
  nav: [
    { href: "#cenario", label: "O desafio" },
    { href: "#estrategia", label: "Estratégia" },
    { href: "#portfolio", label: "Portfólio" },
    { href: "#resultado", label: "Resultados" },
  ],
  hero: {
    kicker: "Case de campanha",
    title: "Tá cedo ==não!==",
    subtitle:
      "A construção da imagem política de uma das vereadoras mais jovens do Brasil.",
    lede: "A primeira campanha eleitoral de Thamires Rangel em Campos dos Goytacazes: uma experiência de construção de identidade, posicionamento e comunicação política. Estratégia e comunicação por Jônatas Manhães.",
    tags: ["Campos dos Goytacazes / RJ", "Vereança 2024", "Primeira eleição"],
    primaryAction: { label: "Conheça o case", href: "#cenario" },
    secondaryAction: { label: "Ver materiais da campanha", href: "#portfolio" },
    caption: {
      title: "Thamires Rangel",
      text: "Primeira campanha eleitoral",
    },
  },
  stats: [
    {
      label: "Pré-campanha",
      value: "17 anos",
      text: "Idade no início do projeto",
    },
    { label: "Eleição", value: "18 anos", text: "Idade ao ser eleita" },
    {
      label: "Desempenho municipal",
      value: "2ª",
      text: "Maior votação para vereador",
    },
    {
      label: "Resultado eleitoral",
      value: "5.483",
      text: "votos na primeira eleição",
    },
  ],
  sections: [
    {
      id: "cenario",
      number: "01",
      eyebrow: "O cenário",
      title: "Uma primeira eleição em um ambiente competitivo.",
      blocks: [
        {
          type: "split",
          main: [
            {
              type: "prose",
              paragraphs: [
                "Como construir a identidade pública de uma candidata que iniciou sua pré-campanha aos 17 anos, em uma cidade com mais de 380 mil eleitores, disputando espaço com nomes tradicionais e lideranças consolidadas da política?",
                "Esse foi um dos principais desafios do projeto desenvolvido para Thamires Rangel nas eleições municipais de 2024, em Campos dos Goytacazes, no Rio de Janeiro. O cenário era marcado pela presença de vereadores com mandatos consolidados e por uma administração municipal cujo prefeito seria reeleito no primeiro turno.",
                "A juventude, a ausência de experiência parlamentar e a associação direta à trajetória política do pai, deputado estadual, representavam importantes questões de posicionamento. Existiam questionamentos sobre maturidade e capacidade de assumir responsabilidades públicas, além do risco de sua identidade ficar restrita à trajetória familiar.",
              ],
            },
            {
              type: "pull",
              text: "Antes de apresentar uma candidatura, existia a necessidade de apresentar uma pessoa, sua história, seus valores e suas motivações.",
            },
          ],
          aside: [
            {
              type: "media",
              item: photo(
                "02-pre-campanha.jpg",
                "Início da pré-campanha e primeiras atividades públicas.",
                {
                  hint: "Registro real das primeiras agendas ou apresentação pública",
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
      lede: "A análise SWOT sintetiza os atributos pessoais, limitações e condições externas identificadas no relato do projeto. A juventude não deveria ser analisada isoladamente como fragilidade: ela fazia parte da identidade da candidata.",
      blocks: [
        {
          type: "swot",
          strengths: {
            title: "Forças",
            items: [
              "Imagem pública sem desgaste de mandatos anteriores.",
              "Facilidade de comunicação, autenticidade e espontaneidade.",
              "Identificação com questões da juventude.",
              "Estrutura política já existente.",
            ],
          },
          weaknesses: {
            title: "Fraquezas",
            items: [
              "Baixo reconhecimento público inicial.",
              "Ausência de experiência parlamentar.",
              "Questionamentos sobre maturidade política.",
              "Associação à trajetória do pai.",
            ],
          },
          opportunities: {
            title: "Oportunidades",
            items: [
              "Debate sobre renovação e representatividade.",
              "Participação de novas gerações na vida pública.",
              "Pautas de juventude e causa animal.",
              "Diversidade de formatos digitais.",
            ],
          },
          threats: {
            title: "Ameaças",
            items: [
              "Questionamentos sobre credibilidade.",
              "Desqualificação em razão da idade.",
              "Concorrência com lideranças tradicionais.",
              "Risco de redução da identidade à influência familiar.",
            ],
          },
        },
      ],
    },
    {
      id: "estrategia",
      number: "03",
      eyebrow: "Identidade e trajetória",
      title: "Uma identidade própria, sem construir uma personagem.",
      lede: "O posicionamento foi desenvolvido em torno de juventude, renovação, autonomia e representatividade, respeitando sua identidade, linguagem e momento de vida.",
      blocks: [
        {
          type: "timeline",
          items: [
            {
              date: "17 anos",
              title: "Pré-campanha",
              text: "Apresentação pública da trajetória, personalidade, valores e motivações.",
            },
            {
              date: "2024",
              title: "Campanha eleitoral",
              text: "Comunicação das pautas, posicionamentos e atividades presenciais.",
            },
            {
              date: "18 anos",
              title: "Primeira eleição",
              text: "Eleita em 6 de outubro de 2024 com 5.483 votos.",
            },
          ],
        },
        {
          type: "split",
          main: [
            {
              type: "prose",
              paragraphs: [
                "Um dos pontos centrais do projeto foi evitar a construção de uma personagem artificial. Thamires não precisava parecer mais velha, reproduzir a postura de políticos tradicionais ou apresentar uma experiência que ainda não possuía.",
                "O trabalho buscou apresentar uma pessoa com opiniões, interesses, valores e pautas próprias, sem apagar sua origem familiar ou negar a influência de sua trajetória pessoal.",
                "Diferentemente de uma reeleição, a primeira candidatura exigia a construção de referências públicas sobre sua identidade. O digital documentava sua atuação, enquanto as atividades presenciais possibilitavam o contato direto com diferentes realidades do município.",
              ],
            },
          ],
          aside: [
            {
              type: "media",
              item: photo(
                "03-identidade.jpg",
                "Registros de apresentação e construção da identidade pública.",
                {
                  hint: "Retrato ou material original de apresentação da candidata",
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
      title: "A juventude no centro da narrativa.",
      blocks: [
        {
          type: "split",
          main: [
            {
              type: "concept",
              label: "Conceito criativo de 2024",
              quote: "Tá cedo\nnão!",
              foot: "Registro histórico da narrativa da campanha.",
            },
          ],
          aside: [
            {
              type: "cards",
              columns: 1,
              items: [
                {
                  index: "01.",
                  title: "Identidade",
                  text: "Assumir a juventude como parte da história, sem criar uma personagem desconectada da realidade.",
                },
                {
                  index: "02.",
                  title: "Autonomia",
                  text: "Apresentar ideias, opiniões e posicionamentos próprios, para além da trajetória familiar.",
                },
                {
                  index: "03.",
                  title: "Representatividade",
                  text: "Inserir a participação das novas gerações no debate sobre a política municipal.",
                },
              ],
            },
          ],
        },
        {
          type: "split",
          main: [
            {
              type: "prose",
              paragraphs: [
                "Mais do que uma frase de campanha, o conceito nasceu de um questionamento que acompanhava a candidatura desde o início: sua idade. A expressão sintetizava a perspectiva defendida pela candidatura sobre participação dos jovens e responsabilidades na vida pública.",
                "Com linguagem popular, simples e compatível com a maneira de Thamires se comunicar, a frase esteve presente em diferentes momentos da campanha e, segundo os relatos do projeto, também passou a ser reproduzida por apoiadores.",
              ],
            },
          ],
          aside: [
            {
              type: "media",
              item: photo(
                "04-ta-cedo-nao.jpg",
                "Material original do conceito criativo da campanha.",
                {
                  fit: "contain",
                  hint: "Peça original com a assinatura “Tá cedo não!”",
                },
              ),
            },
          ],
        },
      ],
    },
    {
      id: "serie",
      number: "05",
      eyebrow: "Série audiovisual",
      title: "Que História é Essa, Thamires?",
      lede: "A construção de identidade exigia formatos capazes de apresentar a pessoa por trás da candidatura.",
      blocks: [
        {
          type: "split",
          main: [
            {
              type: "prose",
              paragraphs: [
                "Foi nesse contexto que desenvolvemos o quadro **“Que História é Essa, Thamires?”**. O projeto audiovisual foi concebido para apresentar aspectos de sua trajetória, personalidade, opiniões e relação com a política.",
                "A proposta era ir além das peças tradicionais de campanha. O quadro integrou uma linha editorial com conteúdos pessoais, entrevistas, falas sobre questões públicas e registros de sua participação em diferentes atividades.",
                "Também foram abordadas pautas com as quais a candidata demonstrava identificação, como a causa animal e questões relacionadas à juventude. Essa frente organizava uma narrativa que não dependia exclusivamente do sobrenome familiar.",
              ],
            },
          ],
          aside: [
            {
              type: "media",
              item: photo(
                "05-quadro-thamires.jpg",
                "Que História é Essa, Thamires? | Registro original da série.",
                {
                  fit: "contain",
                  hint: "Capa, frame ou foto dos bastidores do quadro",
                },
              ),
            },
          ],
        },
        {
          type: "subheading",
          text: "Episódios e conteúdos verticais",
          description:
            "Espaço destinado aos episódios originais da série e às produções audiovisuais relacionadas.",
        },
        {
          type: "gallery",
          columns: 3,
          items: [
            video(
              "01-que-historia-episodio-1.mp4",
              "Que História é Essa, Thamires? | Episódio 01",
              { shape: "vertical" },
            ),
            video(
              "02-que-historia-episodio-2.mp4",
              "Que História é Essa, Thamires? | Episódio 02",
              { shape: "vertical" },
            ),
            video("03-reels-campanha.mp4", "Reels e registros audiovisuais", {
              shape: "vertical",
            }),
          ],
        },
      ],
    },
    {
      id: "atuacao",
      number: "06",
      eyebrow: "Escopo do projeto",
      title: "Autonomia, reputação e comunicação integrada.",
      lede: "Estratégia, comunicação e marketing político por Jônatas Manhães, em conjunto com a candidata e a equipe do projeto.",
      blocks: [
        {
          type: "split",
          main: [
            {
              type: "prose",
              paragraphs: [
                "Durante o processo eleitoral, a idade e a relação com o pai foram temas recorrentes de questionamento. Na avaliação da equipe, havia o risco de essas discussões ocuparem um espaço maior que a própria identidade de Thamires.",
                "O trabalho de comunicação documentou suas falas, participação em reuniões, posicionamentos e pautas apresentadas. A construção narrativa procurou manter coerência entre sua imagem e sua atuação, sem atribuir experiências ou realizações que não correspondessem à sua trajetória.",
                "O planejamento integrou posicionamento, produção de conteúdo, direção criativa e registros de atividades em bairros, comunidades e feiras, durante a pré-campanha e a campanha.",
              ],
            },
          ],
          aside: [
            {
              type: "media",
              item: photo(
                "06-posicionamento.jpg",
                "Registros de falas, reuniões e participação pública.",
                {
                  hint: "Foto real de reunião, fala pública ou atividade da candidata",
                },
              ),
            },
          ],
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              index: "01",
              title: "Diagnóstico e planejamento",
              text: "Análise do cenário político e das questões de comunicação.",
            },
            {
              index: "02",
              title: "Identidade e posicionamento",
              text: "Organização da trajetória e da apresentação pública.",
            },
            {
              index: "03",
              title: "Narrativa e direção criativa",
              text: "Desenvolvimento do conceito “Tá cedo não!”.",
            },
            {
              index: "04",
              title: "Produção audiovisual",
              text: "Desenvolvimento do quadro “Que História é Essa, Thamires?”.",
            },
            {
              index: "05",
              title: "Comunicação digital",
              text: "Planejamento editorial, registros de atividades e pautas.",
            },
            {
              index: "06",
              title: "Reputação e equipe",
              text: "Acompanhamento de questionamentos públicos e alinhamento da comunicação.",
            },
          ],
        },
      ],
    },
    {
      id: "portfolio",
      number: "07",
      eyebrow: "Portfólio criativo",
      title: "O projeto em imagens e vídeos.",
      lede: "Registros originais da campanha, presença pública, materiais gráficos e bastidores da produção.",
      blocks: [
        { type: "subheading", text: "Galeria de fotografias e peças" },
        {
          type: "gallery",
          columns: 3,
          items: [
            photo("07-bairros.jpg", "Visitas aos bairros e comunidades."),
            photo("08-reunioes.jpg", "Reuniões e encontros."),
            photo("09-feiras.jpg", "Presença em feiras e atividades públicas."),
            photo("10-bastidores.jpg", "Bastidores da comunicação."),
            photo(
              "11-identidade-visual.jpg",
              "Identidade visual e peças digitais.",
              { fit: "contain" },
            ),
            photo("12-materiais.jpg", "Materiais da campanha.", {
              fit: "contain",
            }),
          ],
        },
        { type: "subheading", text: "Produções audiovisuais" },
        {
          type: "gallery",
          columns: 2,
          items: [
            video(
              "04-video-institucional.mp4",
              "Vídeo de apresentação da campanha",
            ),
            video("05-bastidores.mp4", "Bastidores e retrospectiva do projeto"),
          ],
        },
      ],
    },
    {
      id: "resultado",
      number: "08",
      eyebrow: "Resultado nas urnas",
      blocks: [
        {
          type: "split",
          main: [
            {
              type: "milestones",
              title: "Primeira eleição | 6 de outubro de 2024",
              items: [
                { value: "18 anos", label: "Idade no momento da eleição" },
                {
                  value: "2ª",
                  label: "Maior votação para vereador no município",
                },
                {
                  value: "Única mulher",
                  label: "Eleita para a Câmara no pleito",
                },
                { value: "25", label: "Cadeiras na Câmara Municipal" },
              ],
              source: "Fonte: briefing e texto editorial aprovado para o case.",
            },
          ],
          aside: [
            {
              type: "bigNumber",
              value: "5.483",
              title: "Votos em sua primeira eleição.",
            },
            {
              type: "prose",
              paragraphs: [
                "Thamires Rangel foi eleita vereadora de Campos dos Goytacazes aos 18 anos. O resultado ganhou repercussão na imprensa, que a apresentou como a vereadora mais jovem do Brasil nas eleições de 2024.",
                "O desempenho eleitoral deve ser compreendido a partir do conjunto de fatores envolvidos no projeto, incluindo a atuação da candidata, sua estrutura política, o trabalho de campo, a participação da equipe e a comunicação desenvolvida.",
              ],
            },
          ],
        },
        {
          type: "gallery",
          columns: 2,
          items: [
            photo(
              "13-resultado-eleitoral.jpg",
              "Registro do resultado eleitoral de 2024.",
              { hint: "Foto real da comemoração ou registro do resultado" },
            ),
            photo(
              "14-repercussao-imprensa.jpg",
              "Repercussão jornalística da eleição.",
              {
                fit: "contain",
                hint: "Recorte de reportagem com veículo e data identificados",
              },
            ),
          ],
        },
      ],
    },
    {
      id: "reflexao",
      number: "09",
      eyebrow: "Reflexão do estrategista",
      title: "A identidade não nasce da criação de um personagem.",
      blocks: [
        {
          type: "split",
          main: [
            {
              type: "prose",
              paragraphs: [
                "O trabalho desenvolvido na campanha de Thamires Rangel representa uma experiência de construção de identidade, posicionamento e reputação pública.",
                "Como estrategista de comunicação e marketing político, entendo que uma narrativa precisa partir da realidade de quem está sendo apresentado. Não se trata de inventar uma personalidade, fabricar uma trajetória ou esconder características individuais.",
                "Trata-se de compreender a história, identificar os desafios de comunicação e construir uma mensagem coerente com a identidade daquela liderança. O case evidencia a complexidade desse processo em uma primeira candidatura, sem experiência parlamentar anterior e cercada de questionamentos públicos.",
              ],
            },
          ],
          aside: [
            {
              type: "pull",
              text: "Uma identidade política consistente nasce da compreensão de quem aquela pessoa realmente é e do que sua trajetória representa.",
            },
          ],
        },
      ],
    },
    {
      id: "contato",
      number: "10",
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
