import { mediaFor, strategistPhoto } from "../media";
import type { CaseStudy } from "../types";

const { photo, video } = mediaFor("thiago-rangel");

export const thiagoRangel: CaseStudy = {
  slug: "thiago-rangel",
  seo: {
    title: "Thiago Rangel: case de campanha estadual 2022",
    description:
      "Case histórico de comunicação de mandato e campanha estadual de Thiago Rangel em 2022, por Jônatas Manhães. Trajetória, narrativa e resultados eleitorais.",
    keywords: [
      "Thiago Rangel",
      "deputado estadual Rio de Janeiro",
      "Alerj",
      "comunicação de mandato",
      "campanha estadual",
      "eleições 2022",
    ],
  },
  publishedAt: "2026-12-01",
  office: "Deputado estadual",
  location: "Rio de Janeiro",
  nav: [
    { href: "#cenario", label: "Contexto" },
    { href: "#diagnostico", label: "Diagnóstico" },
    { href: "#narrativa", label: "Narrativa" },
    { href: "#portfolio", label: "Portfólio" },
    { href: "#resultado", label: "Resultados" },
  ],
  hero: {
    kicker: "Thiago Rangel · Deputado estadual",
    title: "Da Câmara\nMunicipal\n==à Alerj.==",
    lede: "A construção de uma candidatura estadual com 31.175 votos, a partir da comunicação de um primeiro mandato municipal.",
    tags: ["Eleições 2022", "Case histórico concluído"],
    credit:
      "Estratégia, Comunicação e Marketing Político por **Jônatas Manhães** · Rio de Janeiro · 2022",
    primaryAction: { label: "Ver resultados", href: "#resultado" },
    secondaryAction: { label: "Ver portfólio", href: "#portfolio" },
    caption: {
      title: "Retrato principal",
      text: "Foto oficial da campanha de 2022",
    },
  },
  stats: [
    {
      label: "Total estadual",
      value: "31.175",
      text: "Votos para deputado estadual",
    },
    { label: "Abrangência", value: "83 / 92", text: "Municípios com votos" },
    { label: "Campos", value: "20.575", text: "Votos no município de origem" },
    { label: "Demais cidades", value: "10.600", text: "Votos fora de Campos" },
  ],
  sections: [
    {
      id: "cenario",
      number: "01",
      eyebrow: "Contexto político",
      title: "Um mandato recente. Uma disputa de outra escala.",
      blocks: [
        {
          type: "split",
          main: [
            {
              type: "prose",
              paragraphs: [
                "Como apresentar uma liderança que ainda estava em seu primeiro mandato como vereador em uma disputa eleitoral que envolvia os 92 municípios do estado do Rio de Janeiro?",
                "Com aproximadamente um ano de experiência parlamentar quando o trabalho de pré-campanha começou a ser estruturado, Thiago Rangel já apresentava atuação política ativa em Campos dos Goytacazes, com presença nas comunidades, participação nos debates legislativos e identificação com questões locais.",
                "O cenário era de mudanças na representação política do Norte Fluminense. A morte dos deputados estaduais Gil Vianna e João Peixoto, em decorrência da Covid-19, havia reduzido a representação regional. Thiago iniciava a construção de uma candidatura à Assembleia Legislativa.",
                "Apesar de integrar a base do governo municipal, havia manifestado divergências em determinadas votações na Câmara, segundo suas declarações públicas daquele período. O trabalho de comunicação precisava contextualizar essas posições e apresentar sua trajetória sem perder a coerência.",
              ],
            },
          ],
          aside: [
            {
              type: "media",
              item: photo("02-mandato.jpg", "Mandato municipal", {
                index: "02",
                description:
                  "Registro de Thiago na Câmara ou em atividade parlamentar",
              }),
            },
          ],
        },
        {
          type: "pull",
          label: "Desafio central",
          text: "Organizar a trajetória de um mandato recente e contextualizar a pretensão de assumir responsabilidades em âmbito estadual.",
        },
      ],
    },
    {
      id: "diagnostico",
      number: "02",
      eyebrow: "Diagnóstico estratégico",
      title: "A leitura do cenário.",
      lede: "O diagnóstico partiu da compreensão de que o projeto não deveria construir uma nova identidade desconectada da trajetória de Thiago. Seu mandato, experiência empresarial, origens e relação com Campos constituíam os elementos iniciais do trabalho.",
      blocks: [
        {
          type: "swot",
          strengths: {
            title: "Forças",
            items: [
              "Atuação parlamentar em desenvolvimento",
              "Presença nas ruas e comunidades",
              "Histórico profissional no setor empresarial",
              "Identidade e vínculo com Campos",
              "Proximidade com demandas municipais",
              "Posicionamentos públicos sobre questões legislativas",
            ],
          },
          weaknesses: {
            title: "Fraquezas",
            items: [
              "Tempo reduzido de experiência parlamentar",
              "Reconhecimento inicialmente concentrado em Campos",
              "Necessidade de contextualizar a trajetória em âmbito estadual",
              "Prazo limitado para organizar a comunicação",
            ],
          },
          opportunities: {
            title: "Oportunidades",
            items: [
              "Debate sobre representação do Norte Fluminense",
              "Apresentação de novas lideranças no cenário estadual",
              "Valorização da identidade regional",
              "Ampliação da comunicação pelas plataformas digitais",
              "Questões municipais com responsabilidades estaduais",
            ],
          },
          threats: {
            title: "Ameaças",
            items: [
              "Concorrência de diferentes regiões",
              "Lideranças com maior tempo de atuação",
              "Disputa por espaços de representação regional",
              "Complexidade logística e comunicacional estadual",
              "Interpretações divergentes sobre posicionamentos políticos",
            ],
          },
        },
        {
          type: "note",
          text: "Diagnóstico histórico apresentado pela equipe do projeto.",
        },
      ],
    },
    {
      id: "trajetoria",
      number: "03",
      eyebrow: "Comunicação de mandato",
      title: "Da Câmara Municipal à Alerj.",
      blocks: [
        {
          type: "split",
          main: [
            {
              type: "prose",
              paragraphs: [
                "Uma das características mais importantes deste case foi a continuidade entre a comunicação parlamentar e a comunicação eleitoral. O trabalho começou antes da campanha oficial, durante o exercício do mandato de vereador.",
                "A comunicação contemplava registros de atividades parlamentares, visitas às comunidades, solicitações encaminhadas ao poder público, participação em debates legislativos e acompanhamento de demandas locais.",
                "O objetivo era apresentar de maneira organizada a atuação que já existia, esclarecendo as responsabilidades do vereador. A trajetória municipal permaneceu como parte da identidade pública de Thiago Rangel.",
              ],
            },
          ],
          aside: [
            {
              type: "media",
              item: photo(
                "03-comunicacao-mandato.jpg",
                "Comunicação do mandato",
                {
                  index: "03",
                  fit: "contain",
                  description:
                    "Peças de prestação de contas ou registros de atividades",
                },
              ),
            },
          ],
        },
        {
          type: "timeline",
          items: [
            {
              date: "2020",
              title: "Eleição municipal",
              text: "Eleição para vereador em Campos.",
            },
            {
              date: "2021",
              title: "Primeiro mandato",
              text: "Atuação parlamentar e comunicação do mandato.",
            },
            {
              date: "2022",
              title: "Disputa estadual",
              text: "Pré-campanha, campanha e eleição para deputado estadual.",
            },
            {
              date: "2023",
              title: "Alerj",
              text: "Início da nova etapa parlamentar.",
            },
          ],
        },
      ],
    },
    {
      id: "escala",
      number: "04",
      eyebrow: "Mudança de escala",
      title: "De uma cidade para uma disputa estadual.",
      blocks: [
        {
          type: "split",
          main: [
            {
              type: "prose",
              paragraphs: [
                "Uma campanha para vereador possui características diferentes de uma campanha para deputado estadual. Na eleição municipal, a atuação está concentrada em uma cidade; na estadual, a abrangência territorial e a diversidade de realidades econômicas, sociais e políticas são maiores.",
                "No caso de Thiago Rangel, essa transição envolvia a apresentação de uma trajetória construída em Campos dos Goytacazes para uma disputa que abrangia todo o Rio de Janeiro.",
                "O projeto integrou comunicação digital, documentação das atividades presenciais e apresentação da trajetória em diferentes contextos territoriais. A mudança de escala exigiu organização, planejamento e alinhamento entre as frentes de comunicação.",
              ],
            },
          ],
          aside: [
            {
              type: "media",
              item: photo("04-agenda-regional.jpg", "Presença territorial", {
                index: "04",
                description: "Registro de agenda em outro município",
              }),
            },
          ],
        },
        {
          type: "scale",
          from: {
            label: "Origem",
            value: "Campos",
            text: "Trajetória municipal",
          },
          to: {
            label: "Abrangência",
            value: "Rio de Janeiro",
            text: "Disputa estadual",
          },
        },
      ],
    },
    {
      id: "narrativa",
      number: "05",
      eyebrow: "Posicionamento e narrativa",
      title: "Origem. Posicionamento. Propósito.",
      blocks: [
        {
          type: "prose",
          lead: true,
          paragraphs: [
            "O posicionamento foi desenvolvido a partir de características presentes na trajetória pessoal e profissional de Thiago Rangel: sua atuação como vereador, sua experiência empresarial e seu vínculo com Campos dos Goytacazes.",
            "A comunicação apresentou ocasiões em que Thiago manifestou posições próprias sobre projetos e decisões legislativas, buscando contextualizar os fundamentos dessas manifestações. Sua experiência empresarial anterior ao mandato também integrou a narrativa, associada aos motivos que declarava para ingressar na vida pública.",
          ],
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              index: "01",
              title: "Origem",
              text: "A história e a relação com Campos constituíam elementos centrais de sua identidade. A candidatura estadual foi contextualizada a partir do município onde iniciou sua experiência parlamentar.",
              media: photo("05-origem.jpg", "Origem", {
                index: "05",
                description: "Foto da trajetória e do vínculo com Campos",
              }),
            },
            {
              index: "02",
              title: "Posicionamento",
              text: "A atuação na Câmara foi referência para apresentar ideias, decisões e manifestações públicas, contextualizando a participação nos debates legislativos.",
              media: photo("06-posicionamento.jpg", "Posicionamento", {
                index: "06",
                description: "Registro de discurso ou pronunciamento",
              }),
            },
            {
              index: "03",
              title: "Propósito",
              text: "A experiência empresarial e os motivos declarados para ingressar na política foram apresentados como parte de sua trajetória pessoal e profissional.",
              media: photo("07-proposito.jpg", "Propósito", {
                index: "07",
                description: "Retrato profissional ou material biográfico",
              }),
            },
          ],
        },
      ],
    },
    {
      id: "execucao",
      number: "06",
      eyebrow: "Planejamento e comunicação",
      title: "Um projeto integrado de comunicação.",
      blocks: [
        {
          type: "split",
          main: [
            {
              type: "prose",
              paragraphs: [
                "O planejamento integrou diferentes ambientes. No digital, os conteúdos apresentavam a trajetória, as atividades parlamentares, declarações, posicionamentos e registros de agendas. A produção audiovisual e os materiais digitais integravam a linha editorial do período.",
                "Nas atividades presenciais, a comunicação acompanhava reuniões, visitas, encontros com lideranças e agendas em diferentes municípios.",
                "A comunicação digital e o trabalho presencial foram dimensões complementares. O projeto exigiu alinhamento entre equipe, agenda e materiais produzidos, desde o mandato municipal até a campanha estadual.",
              ],
            },
          ],
          aside: [
            {
              type: "media",
              item: photo("08-bastidores.jpg", "Bastidores", {
                index: "08",
                description: "Registro da equipe em reunião ou produção",
              }),
            },
          ],
        },
        {
          type: "cards",
          columns: 4,
          items: [
            {
              index: "01",
              title: "Diagnóstico",
              text: "Leitura do cenário e análise de comunicação.",
            },
            {
              index: "02",
              title: "Mandato",
              text: "Planejamento e comunicação parlamentar.",
            },
            {
              index: "03",
              title: "Pré-campanha",
              text: "Estruturação da comunicação e identidade pública.",
            },
            {
              index: "04",
              title: "Narrativa",
              text: "Organização da trajetória e dos posicionamentos.",
            },
            {
              index: "05",
              title: "Comunicação digital",
              text: "Planejamento editorial e direção de conteúdo.",
            },
            {
              index: "06",
              title: "Presença territorial",
              text: "Documentação de atividades em diferentes municípios.",
            },
            {
              index: "07",
              title: "Produção audiovisual",
              text: "Direção estratégica de materiais e vídeos.",
            },
            {
              index: "08",
              title: "Equipe",
              text: "Orientação e acompanhamento do projeto.",
            },
          ],
        },
      ],
    },
    {
      id: "portfolio",
      number: "07",
      eyebrow: "Acervo do projeto",
      title: "O trabalho em imagens e vídeos.",
      lede: "Registros originais de comunicação do mandato, identidade visual, atividades presenciais e produção audiovisual.",
      blocks: [
        { type: "subheading", text: "Galeria de fotografias e materiais" },
        {
          type: "gallery",
          columns: 3,
          items: [
            photo("09-visitas.jpg", "Visitas", {
              index: "09",
              description: "Registros de visitas e encontros",
            }),
            photo("10-reunioes.jpg", "Reuniões", {
              index: "10",
              description: "Agendas com lideranças e reuniões",
            }),
            photo("11-territorio.jpg", "Território", {
              index: "11",
              description: "Atividades em municípios fluminenses",
            }),
            photo("12-identidade.jpg", "Identidade visual", {
              index: "12",
              fit: "contain",
              description: "Peças de campanha e identidade gráfica",
            }),
            photo("13-materiais.jpg", "Materiais", {
              index: "13",
              fit: "contain",
              description: "Materiais impressos e digitais",
            }),
            photo("14-equipe.jpg", "Equipe", {
              index: "14",
              description: "Bastidores e registros da produção",
            }),
          ],
        },
        { type: "subheading", text: "Portfólio audiovisual" },
        {
          type: "gallery",
          columns: 2,
          items: [
            video("01-institucional.mp4", "Apresentação", {
              index: "V01",
              description: "Vídeo institucional ou de apresentação",
            }),
            video("02-campanha.mp4", "Campanha", {
              index: "V02",
              description: "Vídeo oficial da campanha de 2022",
            }),
          ],
        },
        {
          type: "gallery",
          columns: 2,
          items: [
            video("03-reels.mp4", "Conteúdo digital", {
              index: "V03",
              shape: "vertical",
              description: "Reels ou vídeo vertical original",
            }),
            video("04-bastidores.mp4", "Bastidores", {
              index: "V04",
              shape: "vertical",
              description: "Registro audiovisual da equipe ou agenda",
            }),
          ],
        },
      ],
    },
    {
      id: "resultado",
      number: "08",
      eyebrow: "Resultado eleitoral",
      title: "31.175 votos. 83 municípios.",
      blocks: [
        {
          type: "distribution",
          eyebrow: "Eleições estaduais / 02.10.2022",
          total: {
            value: "31.175",
            title: "Votos para deputado estadual",
            text: "Thiago Rangel foi eleito pelo Rio de Janeiro, marcando a transição de seu primeiro mandato municipal para a Assembleia Legislativa.",
          },
          coverage: {
            label: "Municípios com votos registrados",
            covered: 83,
            total: 92,
            text: "90,2% dos municípios fluminenses",
          },
          chart: {
            title: "Distribuição da votação",
            ariaLabel:
              "66 por cento em Campos, 34 por cento nos demais municípios",
            parts: [
              { label: "Campos dos Goytacazes", value: "20.575", percent: 66 },
              { label: "Demais municípios", value: "10.600", percent: 34 },
            ],
            note: "Cada quadrado representa um município, sem correspondência geográfica. Votos registrados em 83 de 92 cidades não significam bases políticas estruturadas em todas elas.",
          },
        },
        {
          type: "prose",
          lead: true,
          paragraphs: [
            "Campos dos Goytacazes respondeu por aproximadamente 66% da votação total, enquanto os demais municípios representaram cerca de 34%.",
            "O desempenho deve ser compreendido considerando diferentes fatores, entre eles a atuação política anterior, a estrutura partidária, os apoios políticos, o trabalho de campo, a participação da equipe e a comunicação desenvolvida durante o projeto.",
          ],
        },
        {
          type: "gallery",
          columns: 2,
          items: [
            photo("15-resultado.jpg", "Resultado", {
              index: "15",
              description: "Registro da eleição ou da chegada à Alerj",
            }),
            photo("16-imprensa.jpg", "Repercussão", {
              index: "16",
              fit: "contain",
              description: "Recorte jornalístico sobre o resultado",
            }),
          ],
        },
        {
          type: "sources",
          title: "Referências do case",
          links: [
            {
              label: "Alerj · Perfil parlamentar",
              href: "https://www.alerj.rj.gov.br/Deputados/PerfilDeputado/499",
            },
            {
              label: "Folha1 · Distribuição municipal da votação",
              href: "https://www.folha1.com.br/blogs/blogdoarnaldoneto/2022/10/1285140-deputado-eleito-thiago-rangel-foi-votado-em-83-dos-92-municipios-do-rj.html",
            },
            {
              label: "J3News · Contexto eleitoral de 2022",
              href: "https://j3news.com/2022/08/28/panorama-sobre-os-candidatos-da-regiao-para-as-proximas-eleicoes/",
            },
          ],
          note: "Dados e narrativa histórica conforme briefing e copy aprovada.",
        },
      ],
    },
    {
      id: "reflexao",
      number: "09",
      eyebrow: "Reflexão do estrategista",
      title: "A comunicação acompanha a evolução de uma trajetória.",
      blocks: [
        {
          type: "split",
          main: [
            {
              type: "prose",
              paragraphs: [
                "O trabalho desenvolvido com Thiago Rangel representa uma experiência de comunicação política que envolveu mudança de escala, construção de posicionamento e integração entre mandato e campanha eleitoral.",
                "Como consultor e estrategista de Comunicação e Marketing Político, compreendo que a transição entre diferentes responsabilidades públicas exige mais do que uma mudança nos materiais de comunicação. Exige compreender o contexto, reconhecer as particularidades da trajetória e organizar informações de maneira coerente com a realidade de cada projeto.",
                "Neste case, o mandato municipal constituiu o ponto de partida. A identidade regional permaneceu como elemento central da comunicação, mesmo diante de uma disputa de abrangência estadual.",
              ],
            },
          ],
          aside: [
            {
              type: "quote",
              text: "“A comunicação política precisa acompanhar a evolução da trajetória de uma liderança, sem perder a coerência com sua história.”",
              cite: "Jônatas Manhães",
            },
          ],
        },
      ],
    },
    {
      id: "contato",
      number: "10",
      eyebrow: "Sobre o estrategista",
      title: "Estratégia. Comunicação. Posicionamento. Reputação.",
      blocks: [
        {
          type: "author",
          role: "Jônatas Manhães",
          paragraphs: [
            "Consultor e estrategista de Comunicação e Marketing Político, com mais de 10 anos de experiência nos bastidores da política.",
            "À frente da MX3 Marketing Político, atua no desenvolvimento de trabalhos de assessoria e consultoria estratégica para mandatos, pré-campanhas, campanhas eleitorais e governos.",
          ],
          photo: strategistPhoto,
          cta: true,
        },
      ],
    },
  ],
};
