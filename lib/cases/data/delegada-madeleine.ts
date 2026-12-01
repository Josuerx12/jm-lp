import { mediaFor, strategistPhoto } from "../media";
import type { CaseStudy } from "../types";

const { photo, video } = mediaFor("delegada-madeleine");

export const delegadaMadeleine: CaseStudy = {
  slug: "delegada-madeleine",
  seo: {
    title: "Delegada Madeleine: case eleitoral 2026",
    description:
      "Case histórico de estratégia, identidade e comunicação política da campanha da Delegada Madeleine em 2026. Portfólio profissional de Jônatas Manhães.",
    keywords: [
      "Delegada Madeleine",
      "deputada federal Rio de Janeiro",
      "Campos dos Goytacazes",
      "identidade política",
      "narrativa de campanha",
      "eleições 2026",
    ],
  },
  publishedAt: "2026-12-01",
  office: "Deputada federal",
  location: "Rio de Janeiro",
  nav: [
    { href: "#cenario", label: "Contexto" },
    { href: "#diagnostico", label: "Diagnóstico" },
    { href: "#narrativa", label: "Narrativa" },
    { href: "#planejamento", label: "Planejamento" },
    { href: "#portfolio", label: "Portfólio" },
    { href: "#resultado", label: "Resultado" },
  ],
  hero: {
    kicker: "Case eleitoral · RJ / Federal",
    title: "==45 dias== de estratégia.",
    subtitle: "Uma trajetória inteira como fundamento.",
    lede: "Delegada Madeleine. Um projeto de identidade, autoridade profissional e comunicação política na disputa pela Câmara dos Deputados.",
    tags: [
      "Identidade",
      "Autoridade",
      "Narrativa",
      "Case histórico · Eleições 2026",
    ],
    credit:
      "Estratégia, Comunicação e Marketing Político **por Jônatas Manhães.**",
    primaryAction: { label: "Explore o case", href: "#cenario" },
    secondaryAction: { label: "Ver materiais do projeto", href: "#portfolio" },
    caption: {
      title: "Delegada Madeleine",
      text: "Fotografia oficial da campanha de 2026",
    },
  },
  stats: [
    {
      label: "Trabalho estratégico",
      value: "45 dias",
      text: "Planejamento e comunicação",
    },
    {
      label: "Eleição federal · 2026",
      value: "20.532",
      text: "Votos registrados · Não eleita",
    },
    {
      label: "Experiência profissional",
      value: "+18 anos",
      text: "Na segurança pública, conforme briefing",
    },
    {
      label: "Histórico · 2024",
      value: "67.354",
      text: "Votos para a Prefeitura de Campos",
    },
  ],
  sections: [
    {
      id: "cenario",
      number: "01",
      eyebrow: "Contexto e desafios",
      title: "Quando a profissão se torna parte da identidade política.",
      blocks: [
        {
          type: "split",
          main: [
            {
              type: "prose",
              paragraphs: [
                "Existem projetos de comunicação política que começam pela necessidade de construir uma identidade. Outros exigem a capacidade de reconhecer, organizar e apresentar uma identidade que já existe. A campanha da Delegada Madeleine para deputada federal, nas eleições de 2026, pertence ao segundo cenário.",
                "Delegada da Polícia Civil do Rio de Janeiro, natural de Campos dos Goytacazes, Madeleine construiu sua trajetória profissional em contato direto com os desafios da segurança pública, da violência contra as mulheres e da proteção das famílias.",
                "Em 2024, disputou a Prefeitura de Campos dos Goytacazes e conquistou 67.354 votos, sem ser eleita. Em 2026, apresentou sua candidatura à Câmara dos Deputados, em um contexto de eleição proporcional, de abrangência estadual e com uma configuração distinta de apoios políticos.",
                "Com apenas 45 dias de trabalho estratégico, estruturamos um projeto de comunicação fundamentado em sua história, experiência profissional, posicionamento e identidade pública. O resultado foi de 20.532 votos, sem a conquista de uma cadeira na Câmara dos Deputados.",
              ],
            },
          ],
          aside: [
            {
              type: "media",
              item: photo(
                "02-carreira.jpg",
                "Uma carreira anterior à política",
                {
                  description:
                    "Registro profissional autorizado da Polícia Civil",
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
              title: "Prazo reduzido",
              text: "Organização do trabalho estratégico de comunicação em 45 dias.",
            },
            {
              index: "02",
              title: "Mudança de escala",
              text: "Transição de uma disputa municipal para uma eleição de abrangência estadual.",
            },
            {
              index: "03",
              title: "Identidade própria",
              text: "Integração de história pessoal, profissão, valores e posicionamento, para além das alianças.",
            },
          ],
        },
        {
          type: "pull",
          text: "O desafio não era criar uma nova personalidade política, mas compreender a identidade existente e conectá-la à responsabilidade pública pretendida.",
        },
      ],
    },
    {
      id: "diagnostico",
      number: "02",
      eyebrow: "Inteligência estratégica",
      title: "O diagnóstico: uma identidade que já existia.",
      lede: "A expressão “Delegada Madeleine” carregava uma associação direta com sua experiência na segurança pública. Entretanto, apresentar uma profissão não era suficiente para explicar a totalidade de sua trajetória ou os motivos de sua participação na política. A análise abaixo organiza os principais elementos do projeto.",
      blocks: [
        {
          type: "swot",
          strengths: {
            title: "Forças",
            items: [
              "Mais de 18 anos de experiência na segurança pública.",
              "Trajetória na Polícia Civil e atendimento a mulheres vítimas de violência.",
              "Identidade profissional reconhecível.",
              "Vínculo com Campos e histórico eleitoral em 2024.",
              "Experiência relacionada à aplicação da legislação.",
            ],
          },
          weaknesses: {
            title: "Fraquezas",
            items: [
              "Prazo reduzido para a comunicação.",
              "Necessidade de apresentar a trajetória para além da profissão.",
              "Reconhecimento inicialmente associado ao município de origem.",
              "Desafio de integrar identidade pessoal e profissional.",
            ],
          },
          opportunities: {
            title: "Oportunidades",
            items: [
              "Debate sobre segurança pública e legislação.",
              "Proteção das mulheres, crianças e famílias.",
              "Relação entre experiência profissional e atribuições legislativas.",
              "Representação do interior e desenvolvimento econômico.",
            ],
          },
          threats: {
            title: "Ameaças",
            items: [
              "Complexidade de uma eleição estadual.",
              "Concorrência de diferentes regiões.",
              "Diferenças entre estruturas políticas disponíveis.",
              "Risco de imagem restrita a alianças anteriores ou a uma única pauta.",
            ],
          },
        },
      ],
    },
    {
      id: "identidade",
      number: "03",
      eyebrow: "Posicionamento e autonomia",
      title: "A pessoa por trás da candidatura.",
      blocks: [
        {
          type: "split",
          reverse: true,
          main: [
            {
              type: "prose",
              paragraphs: [
                "Madeleine possuía uma carreira consolidada antes de ingressar na política. Sua experiência profissional não havia sido construída para uma eleição. A passagem pela Polícia Civil, a atuação na Delegacia Especializada de Atendimento à Mulher e o contato com famílias afetadas pela violência constituíam elementos concretos de sua história.",
                "O trabalho consistiu em organizar o conhecimento adquirido ao longo dessa carreira e explicar seu significado em relação à segurança, à legislação, à proteção das vítimas e à responsabilidade institucional.",
                "A comunicação de 2026 também buscou apresentar sua história, seus valores e suas experiências para além das relações políticas anteriores. Isso não significava negar a existência de alianças ou apoios, mas evitar que esses elementos substituíssem sua identidade individual.",
                "A narrativa integrou as dimensões da delegada, da mulher, da mãe, da cristã, da filha de Campos dos Goytacazes e da profissional que ingressou na vida pública.",
              ],
            },
          ],
          aside: [
            {
              type: "media",
              item: photo("03-origem.jpg", "Raízes em Campos", {
                description: "Registro pessoal ou da cidade de origem",
              }),
            },
            {
              type: "gallery",
              columns: 2,
              items: [
                photo("04-familia.jpg", "História pessoal", {
                  shape: "portrait",
                  description: "Fotografia familiar autorizada",
                }),
                photo("05-deam.jpg", "Experiência na DEAM", {
                  shape: "portrait",
                  description: "Registro profissional autorizado",
                }),
              ],
            },
          ],
        },
      ],
    },
    {
      id: "narrativa",
      number: "04",
      eyebrow: "Narrativa-mãe · cinco capítulos",
      title:
        "Quem conhece a realidade de perto ==enxerga a vida pública de outra forma.==",
      lede: "O fundamento narrativo do projeto conectava a experiência profissional de Madeleine à sua proposta de participação na vida pública. Cinco capítulos organizaram a trajetória em uma sequência coerente.",
      blocks: [
        {
          type: "steps",
          items: [
            {
              index: "01",
              title: "Eu venho daqui.",
              text: "Sua origem em Campos, suas raízes familiares e a relação com o interior do estado. A história pessoal constituiu o ponto de partida da apresentação de sua identidade.",
              media: photo("06-capitulo-origem.jpg", "Raízes e pertencimento", {
                description: "Registro original correspondente ao capítulo",
              }),
            },
            {
              index: "02",
              title: "Eu vivi isso.",
              text: "A trajetória na Polícia Civil, a atuação na DEAM e o contato com os desafios enfrentados por mulheres, famílias e profissionais da segurança pública.",
              media: photo(
                "07-capitulo-experiencia.jpg",
                "Experiência profissional",
                { description: "Registro original correspondente ao capítulo" },
              ),
            },
            {
              index: "03",
              title: "Eu aprendi com essa realidade.",
              text: "Os aprendizados da carreira em relação à aplicação das leis, à proteção das vítimas e às responsabilidades do poder público.",
              media: photo(
                "08-capitulo-aprendizado.jpg",
                "Conhecimento e responsabilidade",
                { description: "Registro original correspondente ao capítulo" },
              ),
            },
            {
              index: "04",
              title: "Entrei na vida pública.",
              text: "A primeira experiência eleitoral em 2024 e os motivos declarados para a participação política.",
              media: photo(
                "09-capitulo-2024.jpg",
                "Primeira disputa eleitoral",
                {
                  description: "Registro original correspondente ao capítulo",
                },
              ),
            },
            {
              index: "05",
              title: "Agora existe uma nova responsabilidade.",
              text: "A candidatura à Câmara dos Deputados foi contextualizada em relação às atribuições do Legislativo federal, conectando a experiência de aplicar a lei às responsabilidades de elaborar e fiscalizar leis e políticas públicas.",
              media: photo("10-capitulo-2026.jpg", "Campanha federal de 2026", {
                description: "Registro original correspondente ao capítulo",
              }),
            },
          ],
        },
      ],
    },
    {
      id: "temas",
      number: "05",
      eyebrow: "Unidade temática",
      title: "Segurança, proteção e desenvolvimento.",
      lede: "A proteção das pessoas não foi apresentada exclusivamente como uma questão policial. A comunicação abordou suas relações com a vida familiar, o trabalho, a atividade empresarial e as condições necessárias ao desenvolvimento econômico e social. Essa relação entre proteção e prosperidade estabeleceu unidade conceitual entre diferentes assuntos.",
      blocks: [
        {
          type: "cards",
          columns: 3,
          items: [
            {
              index: "01",
              title: "Segurança pública e legislação",
              text: "Experiência profissional, aplicação das leis e responsabilidades institucionais na segurança pública.",
              media: photo(
                "11-seguranca.jpg",
                "Segurança pública e legislação",
                {
                  description: "Material original da campanha sobre o tema",
                },
              ),
            },
            {
              index: "02",
              title: "Mulheres e famílias",
              text: "Violência, atendimento às vítimas, proteção das crianças e políticas públicas destinadas às famílias.",
              media: photo("12-protecao.jpg", "Mulheres e famílias", {
                description: "Material original da campanha sobre o tema",
              }),
            },
            {
              index: "03",
              title: "Desenvolvimento do interior",
              text: "Necessidades de Campos e do interior fluminense, trabalho e condições para o desenvolvimento econômico e social.",
              media: photo(
                "13-desenvolvimento.jpg",
                "Desenvolvimento do interior",
                {
                  description: "Material original da campanha sobre o tema",
                },
              ),
            },
          ],
        },
      ],
    },
    {
      id: "planejamento",
      number: "06",
      eyebrow: "Arquitetura do projeto",
      title: "45 dias. ==Cinco frentes de comunicação.==",
      lede: "O prazo reduzido exigiu definição de prioridades e consistência editorial. A orientação foi evitar uma sequência de publicações desconectadas, organizando o trabalho em cinco frentes complementares.",
      tone: "accent",
      blocks: [
        {
          type: "cards",
          columns: 5,
          items: [
            {
              index: "01",
              title: "Identidade e origem",
              text: "História pessoal, raízes, fé, carreira e relação com Campos.",
            },
            {
              index: "02",
              title: "Experiência e autoridade",
              text: "Carreira na Polícia Civil, atuação na DEAM e conhecimentos adquiridos.",
            },
            {
              index: "03",
              title: "Problemas e posições",
              text: "Segurança, legislação, violência, proteção e desafios do interior.",
            },
            {
              index: "04",
              title: "Vida pública",
              text: "Relação entre a experiência profissional e as responsabilidades do Legislativo federal.",
            },
            {
              index: "05",
              title: "Consolidação",
              text: "Integração de história, profissão, valores, posicionamento e proposta pública.",
            },
          ],
        },
        {
          type: "note",
          text: "Frentes do trabalho, não uma divisão cronológica em datas ou durações não documentadas.",
        },
      ],
    },
    {
      id: "conteudo",
      number: "07",
      eyebrow: "Direção de conteúdo",
      title: "O espontâneo como alicerce. O produzido como valor agregado.",
      blocks: [
        {
          type: "split",
          main: [
            {
              type: "prose",
              paragraphs: [
                "Uma das diretrizes do projeto foi preservar a naturalidade da comunicação. Os registros espontâneos apresentavam situações de rotina, conversas, visitas, caminhadas, reuniões, bastidores e manifestações públicas.",
                "Os conteúdos produzidos tinham uma função complementar: organizar informações, aprofundar assuntos, apresentar a trajetória e explicar questões que exigiam maior elaboração.",
                "Essa integração documentava tanto a realidade das atividades presenciais quanto os materiais desenvolvidos com direção narrativa, planejamento editorial e produção audiovisual.",
              ],
            },
          ],
          aside: [
            {
              type: "media",
              item: photo("14-bastidores.jpg", "Direção e produção", {
                description: "Registro original dos bastidores de gravação",
              }),
            },
          ],
        },
        {
          type: "gallery",
          columns: 2,
          items: [
            video("01-video-institucional.mp4", "Vídeo produzido", {
              description: "Filme institucional ou entrevista original",
            }),
            video("02-registros-espontaneos.mp4", "Comunicação espontânea", {
              description: "Compilação original de registros de campanha",
            }),
          ],
        },
      ],
    },
    {
      id: "arquitetura",
      number: "08",
      eyebrow: "Estrutura editorial documentada",
      title: "A arquitetura narrativa dos conteúdos.",
      lede: "Os materiais audiovisuais conectavam assuntos concretos à experiência profissional de Madeleine. Esta seção registra a estrutura editorial utilizada no projeto de 2026.",
      blocks: [
        {
          type: "cards",
          columns: 5,
          items: [
            {
              index: "01",
              title: "Realidade",
              text: "O problema concreto apresentado.",
            },
            {
              index: "02",
              title: "Experiência",
              text: "A relação da profissional com a situação.",
            },
            {
              index: "03",
              title: "Aprendizado",
              text: "O conhecimento adquirido ao longo da trajetória.",
            },
            {
              index: "04",
              title: "Posição",
              text: "O entendimento apresentado sobre o tema.",
            },
            {
              index: "05",
              title: "Vida pública",
              text: "Relação com instituições, legislação e políticas públicas.",
            },
          ],
        },
      ],
    },
    {
      id: "escopo",
      number: "09",
      eyebrow: "Escopo do projeto",
      title: "O trabalho desenvolvido.",
      lede: "O projeto envolveu diferentes dimensões da comunicação e do marketing político, considerando as particularidades da candidatura, o contexto e o prazo disponível.",
      blocks: [
        {
          type: "checklist",
          items: [
            "Diagnóstico e análise de cenário",
            "Planejamento estratégico de comunicação",
            "Organização do posicionamento público",
            "Construção da narrativa-mãe",
            "Gestão de imagem e reputação",
            "Comunicação da trajetória profissional",
            "Organização da história pessoal e familiar",
            "Desenvolvimento de conceitos criativos",
            "Planejamento editorial para redes sociais",
            "Desenvolvimento de roteiros estratégicos",
            "Direção narrativa de conteúdos audiovisuais",
            "Comunicação de pautas e posições públicas",
            "Alinhamento de conteúdo espontâneo e produzido",
            "Comunicação das atividades presenciais",
            "Organização das etapas da comunicação eleitoral",
          ],
        },
      ],
    },
    {
      id: "portfolio",
      number: "10",
      eyebrow: "Portfólio audiovisual",
      title: "O projeto em imagens e vídeos.",
      lede: "Registros históricos, peças de comunicação e bastidores do trabalho.",
      blocks: [
        {
          type: "gallery",
          columns: 3,
          items: [
            photo("15-campanha.jpg", "Campanha 2026", {
              description: "Fotografia de uma agenda da campanha",
            }),
            photo("16-identidade-visual.jpg", "Identidade visual", {
              fit: "contain",
              description: "Peça original da identidade da campanha",
            }),
            photo("17-materiais-impressos.jpg", "Materiais impressos", {
              fit: "contain",
              description: "Registro das peças originais",
            }),
            photo("18-visitas.jpg", "Visitas e conversas", {
              description: "Registro de agenda presencial",
            }),
            photo("19-reunioes.jpg", "Reuniões", {
              description: "Fotografia original de reunião",
            }),
            photo("20-equipe.jpg", "Equipe de comunicação", {
              description: "Bastidores do trabalho profissional",
            }),
            photo("21-producao.jpg", "Produção audiovisual", {
              description: "Registro original de gravação",
            }),
            photo("22-repercussao.jpg", "Repercussão", {
              fit: "contain",
              description:
                "Registro jornalístico ou material de arquivo autorizado",
            }),
            photo("23-cards.jpg", "Conteúdos digitais", {
              fit: "contain",
              description: "Peças originais das redes sociais",
            }),
          ],
        },
        {
          type: "subheading",
          text: "Conteúdos de campanha · formato vertical",
        },
        {
          type: "gallery",
          columns: 4,
          items: [
            video("03-identidade.mp4", "Identidade e origem", {
              shape: "vertical",
              description: "Reel original de apresentação",
            }),
            video("04-experiencia.mp4", "Experiência profissional", {
              shape: "vertical",
              description: "Reel original sobre a carreira",
            }),
            video("05-posicionamento.mp4", "Pautas e posicionamentos", {
              shape: "vertical",
              description: "Reel original de campanha",
            }),
            video("06-bastidores.mp4", "Bastidores", {
              shape: "vertical",
              description: "Registro vertical original",
            }),
          ],
        },
      ],
    },
    {
      id: "resultado",
      number: "11",
      eyebrow: "Resultados eleitorais",
      title: "Duas eleições. Dois contextos.",
      blocks: [
        {
          type: "results",
          items: [
            {
              eyebrow: "2024 / Eleição municipal",
              value: "67.354",
              title: "Votos para prefeita de Campos",
              status: "Não eleita · Eleição majoritária",
            },
            {
              eyebrow: "2026 / Eleição federal",
              value: "20.532",
              title: "Votos para deputada federal",
              status: "Não eleita · Eleição proporcional",
              highlight: true,
            },
          ],
        },
        {
          type: "prose",
          lead: true,
          paragraphs: [
            "Madeleine não conquistou uma cadeira na Câmara dos Deputados em 2026. O resultado deve ser apresentado dentro do contexto em que a campanha ocorreu. Em 2024, sua primeira disputa eleitoral envolvia a Prefeitura de Campos dos Goytacazes. Em 2026, envolveu outro cargo, outro sistema eleitoral, maior abrangência territorial e uma configuração política diferente.",
            "Por essa razão, os dois resultados não devem ser interpretados como uma comparação direta de desempenho. Também não seria correto atribuir os votos conquistados exclusivamente à comunicação. Uma eleição envolve trajetória, estrutura partidária, recursos, apoios, trabalho de campo, comunicação e condições de execução.",
            "O resultado integra a documentação do projeto e constitui um registro de mais uma etapa da trajetória eleitoral de Madeleine.",
          ],
        },
        {
          type: "note",
          text: "Votações conforme o briefing do projeto. Totalização oficial:",
          link: {
            label: "Portal de resultados do TSE",
            href: "https://resultados.tse.jus.br/",
          },
        },
      ],
    },
    {
      id: "reflexao",
      number: "12",
      eyebrow: "Nota do estrategista",
      blocks: [
        {
          type: "author",
          quote:
            "Não acredito em uma comunicação política que inventa personagens. ==Acredito em estratégias que começam pela compreensão da história, da identidade e da realidade de cada projeto.==",
          paragraphs: [
            "Como consultor e estrategista de Comunicação e Marketing Político, considero que um dos maiores desafios da minha profissão está em compreender a diferença entre construir uma personagem e organizar uma identidade.",
            "No projeto da Delegada Madeleine, encontramos uma profissional que já possuía uma história, experiências concretas e conhecimentos relacionados a questões relevantes da sociedade. Meu trabalho consistiu em organizar esses elementos dentro de uma estratégia de comunicação, conectando sua trajetória profissional, sua história pessoal e sua participação na vida pública.",
            "O prazo reduzido exigiu planejamento, definição de prioridades, unidade narrativa e direção estratégica. A campanha não terminou com a conquista de um mandato. Esse resultado precisa ser reconhecido com transparência. A documentação de um projeto também envolve apresentar os desafios enfrentados, os conceitos desenvolvidos e o trabalho efetivamente realizado.",
          ],
          signature: "Jônatas Manhães",
          photo: strategistPhoto,
        },
      ],
    },
    {
      id: "contato",
      eyebrow: "JM Consultoria estratégica",
      title: "Comunicação política não começa no post. Começa na estratégia.",
      blocks: [
        {
          type: "author",
          paragraphs: [
            "Jônatas Manhães, consultor e estrategista de Comunicação e Marketing Político, com mais de 10 anos de experiência nos bastidores da política. À frente da MX3 Marketing Político, desenvolve trabalhos de assessoria e consultoria especializada para mandatos, pré-campanhas, campanhas eleitorais e governos.",
            "Diagnóstico, análise de cenários, posicionamento, construção de narrativas, planejamento estratégico, gestão de reputação e orientação de equipes.",
          ],
          highlights: "Estratégia.\nComunicação.\nPosicionamento.\nReputação.",
          cta: true,
        },
      ],
    },
  ],
};
