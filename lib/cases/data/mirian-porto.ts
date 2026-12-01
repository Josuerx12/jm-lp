import { mediaFor, strategistPhoto } from "../media";
import type { CaseStudy } from "../types";

const { photo, video } = mediaFor("mirian-porto");

export const mirianPorto: CaseStudy = {
  slug: "mirian-porto",
  seo: {
    title: "Mirian Porto: case eleitoral 2026",
    description:
      "Case de reposicionamento político, narrativa e identidade regional de Mirian Porto nas eleições de 2026. Estratégia e comunicação por Jônatas Manhães.",
    keywords: [
      "Mirian Porto",
      "ex-prefeita de Porciúncula",
      "deputada estadual Rio de Janeiro",
      "reposicionamento político",
      "interior fluminense",
      "eleições 2026",
    ],
  },
  publishedAt: "2026-12-01",
  office: "Deputada estadual",
  location: "Rio de Janeiro",
  nav: [
    { href: "#cenario", label: "Contexto" },
    { href: "#diagnostico", label: "Diagnóstico" },
    { href: "#narrativa", label: "Narrativa" },
    { href: "#portfolio", label: "Portfólio" },
    { href: "#resultado", label: "Resultado" },
  ],
  hero: {
    kicker: "Mirian Porto · Rio de Janeiro",
    title: "Nossa terra\ntem força.\n==Precisa ter voz.==",
    lede: "Experiência, raízes e o desafio de recomeçar. Um projeto de reposicionamento político e construção de identidade regional.",
    tags: ["Case eleitoral / 2026", "Deputada estadual"],
    credit:
      "Estratégia, Comunicação e Marketing Político · **Jônatas Manhães**",
    primaryAction: { label: "Explorar o case", href: "#cenario" },
    secondaryAction: { label: "Ver portfólio", href: "#portfolio" },
    caption: {
      title: "Retrato oficial",
      text: "Foto principal da campanha de 2026",
    },
  },
  stats: [
    {
      label: "Resultado eleitoral",
      value: "1.346",
      text: "Votos · Não eleita",
    },
    {
      label: "Posicionamento",
      value: "Interior",
      text: "Identidade e representação regional",
    },
    { label: "Linha editorial", value: "5", text: "Bandeiras temáticas" },
    {
      label: "Arquitetura narrativa",
      value: "3",
      text: "Movimentos de comunicação",
    },
  ],
  sections: [
    {
      id: "cenario",
      number: "01",
      eyebrow: "Contexto e desafio",
      title: "Experiência, raízes e o desafio de recomeçar.",
      blocks: [
        {
          type: "split",
          main: [
            {
              type: "prose",
              paragraphs: [
                "Nem toda trajetória política é construída em uma linha reta. Existem conquistas, desafios, derrotas, períodos de afastamento e momentos em que é necessário reorganizar os caminhos. A campanha de Mirian Porto para deputada estadual, nas eleições de 2026, partiu justamente dessa realidade.",
                "Ex-prefeita de Porciúncula, empresária, psicóloga e mãe, Mirian carregava uma história pessoal e política diretamente relacionada ao interior do estado do Rio de Janeiro. O desafio estratégico era organizar os diferentes aspectos dessa trajetória em uma identidade pública coerente, capaz de apresentar sua experiência administrativa, seus valores, suas propostas e sua visão sobre a representação política do interior fluminense.",
                "Uma candidatura estadual apresenta desafios que ultrapassam os limites do município de origem. Existia a necessidade de apresentar sua trajetória para além da experiência como prefeita, contextualizando sua história em uma disputa que envolvia diferentes realidades municipais.",
                "Sua experiência administrativa representava um importante componente da sua identidade pública. Entretanto, havia também um período fora dos mandatos eletivos e uma derrota eleitoral anterior. O trabalho de comunicação precisava reconhecer essa realidade, sem esconder acontecimentos ou reduzir sua identidade exclusivamente ao passado político.",
              ],
            },
          ],
          aside: [
            {
              type: "media",
              item: photo("02-porciuncula.jpg", "Origens", {
                index: "02",
                shape: "portrait",
                description: "Registro de Mirian em Porciúncula ou no interior",
              }),
            },
          ],
        },
        {
          type: "pull",
          label: "Desafio central",
          text: "Sua trajetória não precisava ser reinventada. Precisava ser organizada, contextualizada e apresentada com clareza.",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              index: "01",
              title: "Reposicionamento",
              text: "Reorganizar a identidade pública após um período fora do mandato.",
            },
            {
              index: "02",
              title: "Mudança de abrangência",
              text: "Apresentar a experiência administrativa em uma candidatura estadual.",
            },
            {
              index: "03",
              title: "Unidade narrativa",
              text: "Integrar história pessoal, profissional e política em uma mensagem central.",
            },
          ],
        },
      ],
    },
    {
      id: "diagnostico",
      number: "02",
      eyebrow: "Inteligência estratégica",
      title: "A leitura do cenário.",
      lede: "A análise inicial considerou os elementos que faziam parte da história de Mirian Porto, as particularidades de uma candidatura originária do interior e os desafios relacionados à retomada de sua atuação eleitoral.",
      blocks: [
        {
          type: "swot",
          strengths: {
            title: "Forças",
            items: [
              "Experiência administrativa como ex-prefeita",
              "Conhecimento da realidade dos municípios do interior",
              "Trajetória como empresária e psicóloga",
              "Identidade vinculada a Porciúncula",
              "Experiência pessoal e familiar",
              "Conhecimento das responsabilidades da gestão municipal",
            ],
          },
          weaknesses: {
            title: "Fraquezas",
            items: [
              "Período de afastamento dos mandatos eletivos",
              "Necessidade de reorganizar o posicionamento público",
              "Desafio de apresentar a trajetória além do município de origem",
              "Necessidade de contextualizar experiências eleitorais anteriores",
            ],
          },
          opportunities: {
            title: "Oportunidades",
            items: [
              "Debate sobre representação política do interior",
              "Valorização da experiência administrativa",
              "Participação feminina na vida pública",
              "Desenvolvimento regional e demandas dos pequenos municípios",
              "Integração entre trajetória, conhecimento e gestão",
            ],
          },
          threats: {
            title: "Ameaças",
            items: [
              "Concorrência de diferentes regiões do estado",
              "Complexidade territorial de uma eleição estadual",
              "Imagem pública restrita à experiência como prefeita",
              "Questionamentos sobre a trajetória eleitoral",
              "Ampla concorrência política",
            ],
          },
        },
        {
          type: "note",
          text: "Matriz retrospectiva elaborada a partir do relato do projeto.",
        },
      ],
    },
    {
      id: "posicionamento",
      number: "03",
      eyebrow: "Reposicionamento",
      title: "Uma identidade que vai além do cargo.",
      blocks: [
        {
          type: "split",
          reverse: true,
          main: [
            {
              type: "prose",
              paragraphs: [
                "Reposicionar uma liderança política com experiência administrativa é diferente de construir a imagem de alguém que ingressa pela primeira vez na vida pública. Já existe uma história, uma identidade conhecida, experiências anteriores e percepções formadas ao longo do tempo.",
                "No caso de Mirian, a comunicação precisava integrar esses elementos sem limitar sua apresentação ao passado. A estratégia não consistiu em apagar sua experiência como prefeita, mas em contextualizá-la dentro de uma proposta de atuação estadual.",
                "Sua vivência administrativa passou a integrar uma identidade mais ampla, que também contemplava sua formação profissional, sua experiência empresarial, sua maternidade e suas origens.",
              ],
            },
          ],
          aside: [
            {
              type: "media",
              item: photo("03-gestao.jpg", "Experiência administrativa", {
                index: "03",
                shape: "portrait",
                description:
                  "Fotografia ou registro original da gestão municipal",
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
              title: "Experiência",
              text: "Trajetória administrativa e profissional.",
            },
            {
              index: "02",
              title: "Identidade",
              text: "Origem e história de vida.",
            },
            {
              index: "03",
              title: "Maturidade",
              text: "Experiências e momentos de recomeço.",
            },
            {
              index: "04",
              title: "Representação regional",
              text: "Vínculo com o interior fluminense.",
            },
          ],
        },
      ],
    },
    {
      id: "trajetoria",
      number: "04",
      eyebrow: "Storytelling",
      title: "Uma narrativa que começou nas suas raízes.",
      blocks: [
        {
          type: "split",
          main: [
            {
              type: "prose",
              paragraphs: [
                "A identidade de Mirian Porto estava diretamente relacionada à sua história no interior fluminense. Sua origem em Porciúncula, a convivência com uma família trabalhadora, sua experiência como empresária, a formação em Psicologia e a maternidade constituíam diferentes dimensões de uma mesma trajetória.",
                "O trabalho estratégico organizou esses elementos para apresentar a pessoa por trás da candidatura. A experiência política não foi tratada como uma característica isolada, mas como parte de uma história que também envolvia responsabilidades profissionais, familiares e administrativas.",
                "Essa construção estabeleceu uma conexão entre a identidade pessoal da candidata e os temas regionais presentes em seu discurso.",
              ],
            },
          ],
          aside: [
            {
              type: "media",
              item: photo("04-familia.jpg", "História pessoal", {
                index: "04",
                description: "Registro familiar autorizado",
              }),
            },
            {
              type: "media",
              item: photo(
                "05-trajetoria-profissional.jpg",
                "Trajetória profissional",
                {
                  index: "05",
                  description:
                    "Registro de atividade profissional ou empresarial",
                },
              ),
            },
          ],
        },
      ],
    },
    {
      id: "narrativa",
      number: "05",
      eyebrow: "O conceito criativo",
      title: "Nossa terra\ntem força.\n==Precisa ter voz.==",
      lede: "A expressão sintetizava a proposta de representação regional apresentada pela candidatura e estabelecia uma relação entre suas origens e sua pretensão de atuação na Assembleia Legislativa.",
      tone: "accent",
      blocks: [
        {
          type: "cards",
          columns: 3,
          items: [
            {
              index: "01",
              title: "Nossa terra",
              text: "Identidade, pertencimento e vínculo com o interior fluminense.",
            },
            {
              index: "02",
              title: "Tem força",
              text: "Referência ao potencial econômico, produtivo e humano da região e ao trabalho das famílias, produtores e empreendedores.",
            },
            {
              index: "03",
              title: "Precisa ter voz",
              text: "O propósito declarado de ampliar a discussão das demandas regionais nas decisões estaduais.",
            },
          ],
        },
        {
          type: "gallery",
          columns: 2,
          items: [
            photo("06-conceito.jpg", "Conceito criativo", {
              index: "06",
              fit: "contain",
              description: "Peça original com a assinatura da campanha",
            }),
            photo("07-identidade.jpg", "Identidade visual", {
              index: "07",
              fit: "contain",
              description: "Key visual ou desdobramentos gráficos da campanha",
            }),
          ],
        },
      ],
    },
    {
      id: "recomeco",
      number: "06",
      eyebrow: "Reputação e trajetória",
      title: "O recomeço como parte da história.",
      blocks: [
        {
          type: "split",
          main: [
            {
              type: "prose",
              paragraphs: [
                "Outro aspecto importante do projeto foi a maneira como a comunicação abordou os desafios vividos por Mirian ao longo de sua trajetória. A derrota eleitoral anterior e o período fora dos mandatos não foram excluídos da narrativa. Esses acontecimentos foram contextualizados como parte de sua experiência na vida pública.",
                "A proposta não era apresentar uma trajetória perfeita, sem dificuldades ou contradições. Era reconhecer a existência de diferentes momentos e apresentar a perspectiva de uma liderança que decidiu retornar à disputa política.",
                "A comunicação trabalhou conceitos relacionados à maturidade, à determinação e ao recomeço, respeitando os acontecimentos que faziam parte de sua história. Esse aspecto exigiu atenção especial à coerência narrativa e à gestão da reputação pública.",
              ],
            },
          ],
          aside: [
            {
              type: "media",
              item: photo("08-recomeco.jpg", "Retomada política", {
                index: "08",
                shape: "portrait",
                description: "Registro da apresentação pública da candidatura",
              }),
            },
          ],
        },
      ],
    },
    {
      id: "bandeiras",
      number: "07",
      eyebrow: "Organização temática",
      title: "Cinco bandeiras. Uma identidade regional.",
      lede: "A organização das propostas foi estruturada em cinco grandes áreas temáticas, relacionadas à experiência da candidata e às questões regionais presentes em seu discurso. As cinco bandeiras integravam a proposta de representação regional defendida pela candidatura.",
      blocks: [
        {
          type: "cards",
          columns: 3,
          items: [
            {
              tag: "01 / Bandeira",
              title: "Saúde",
              text: "Dificuldades de acesso aos serviços de saúde no interior e responsabilidades do poder público estadual.",
              media: photo("09-saude.jpg", "Saúde", {
                index: "09",
                fit: "contain",
                description: "Material original sobre esta pauta",
              }),
            },
            {
              tag: "02 / Bandeira",
              title: "Educação e oportunidades",
              text: "Educação, formação profissional e ampliação de oportunidades nos municípios.",
              media: photo("10-educacao.jpg", "Educação e oportunidades", {
                index: "10",
                fit: "contain",
                description: "Material original sobre esta pauta",
              }),
            },
            {
              tag: "03 / Bandeira",
              title: "Agro e valorização do produtor rural",
              text: "Atividade rural, produtores e importância econômica da produção agropecuária.",
              media: photo(
                "11-agro.jpg",
                "Agro e valorização do produtor rural",
                {
                  index: "11",
                  fit: "contain",
                  description: "Material original sobre esta pauta",
                },
              ),
            },
            {
              tag: "04 / Bandeira",
              title: "Mulheres",
              text: "Participação feminina, oportunidades, representatividade e questões relacionadas à realidade das mulheres.",
              media: photo("12-mulheres.jpg", "Mulheres", {
                index: "12",
                fit: "contain",
                description: "Material original sobre esta pauta",
              }),
            },
            {
              tag: "05 / Bandeira",
              title: "Desenvolvimento regional",
              text: "Necessidades, potencialidades econômicas e participação dos municípios do interior nas decisões estaduais.",
              media: photo(
                "13-desenvolvimento.jpg",
                "Desenvolvimento regional",
                {
                  index: "13",
                  fit: "contain",
                  description: "Material original sobre esta pauta",
                },
              ),
            },
          ],
        },
      ],
    },
    {
      id: "planejamento",
      number: "08",
      eyebrow: "Arquitetura da comunicação",
      title: "Três movimentos narrativos.",
      lede: "O projeto foi organizado em três movimentos narrativos. Eles constituíam a estrutura editorial utilizada para apresentar a trajetória, as propostas e o posicionamento da candidatura ao longo do processo eleitoral.",
      blocks: [
        {
          type: "steps",
          items: [
            {
              index: "01",
              tag: "Sensibilizar",
              title: "A apresentação da história",
              text: "O primeiro movimento foi dedicado à apresentação de Mirian Porto para além de sua condição de ex-prefeita. Sua história familiar, origens, experiência profissional, maternidade e diferentes momentos da trajetória pública integraram essa etapa.",
              media: photo("14-sensibilizar.jpg", "Sensibilizar", {
                index: "14",
                description: "Exemplo original de conteúdo desta etapa",
              }),
            },
            {
              index: "02",
              tag: "Motivar",
              title: "A experiência e as propostas",
              text: "O segundo movimento apresentou sua experiência administrativa, suas posições e as cinco bandeiras que organizavam a proposta de atuação estadual. A comunicação procurou conectar sua trajetória aos assuntos públicos abordados.",
              media: photo("15-motivar.jpg", "Motivar", {
                index: "15",
                description: "Exemplo original de conteúdo desta etapa",
              }),
            },
            {
              index: "03",
              tag: "Mobilizar",
              title: "A apresentação da candidatura",
              text: "O terceiro movimento reuniu os elementos desenvolvidos anteriormente, consolidando a apresentação pública da candidatura, sua identidade visual, propostas e conceito central durante o período eleitoral.",
              media: photo("16-mobilizar.jpg", "Mobilizar", {
                index: "16",
                description: "Exemplo original de conteúdo desta etapa",
              }),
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
      lede: "O projeto desenvolvido para Mirian Porto envolveu diferentes dimensões da comunicação e do marketing político, com ênfase na construção de posicionamento e na organização narrativa. O trabalho buscou preservar a coerência entre a trajetória apresentada, as propostas defendidas e o posicionamento assumido pela candidatura.",
      blocks: [
        {
          type: "cards",
          columns: 4,
          items: [
            {
              index: "01",
              title: "Diagnóstico",
              text: "Análise do cenário político e da comunicação.",
            },
            {
              index: "02",
              title: "Reposicionamento",
              text: "Organização da identidade pública e experiência administrativa.",
            },
            {
              index: "03",
              title: "Planejamento",
              text: "Direcionamento estratégico e momentos da comunicação eleitoral.",
            },
            {
              index: "04",
              title: "Narrativa",
              text: "Construção da história pessoal e política e do conceito central.",
            },
            {
              index: "05",
              title: "Bandeiras",
              text: "Organização temática das cinco áreas de atuação.",
            },
            {
              index: "06",
              title: "Reputação",
              text: "Contextualização da trajetória e da retomada política.",
            },
            {
              index: "07",
              title: "Conteúdo",
              text: "Planejamento editorial, desenvolvimento e direção estratégica de conteúdos.",
            },
            {
              index: "08",
              title: "Identidade regional",
              text: "Alinhamento entre posicionamento, mensagem e origem.",
            },
          ],
        },
      ],
    },
    {
      id: "portfolio",
      number: "10",
      eyebrow: "Acervo visual",
      title: "O projeto em imagens e vídeos.",
      lede: "Espaço reservado aos registros originais da campanha de 2026: materiais gráficos, atividades presenciais e bastidores da produção.",
      blocks: [
        {
          type: "gallery",
          columns: 3,
          items: [
            photo("17-agenda.jpg", "Presença regional", {
              index: "17",
              description: "Fotografia de agenda ou visita",
            }),
            photo("18-reuniao.jpg", "Reuniões", {
              index: "18",
              description: "Registro de encontro ou reunião",
            }),
            photo("19-bastidores.jpg", "Bastidores", {
              index: "19",
              description: "Equipe e produção de conteúdo",
            }),
            photo("20-materiais.jpg", "Materiais publicitários", {
              index: "20",
              fit: "contain",
              description: "Peças digitais ou impressas",
            }),
            photo("21-equipe.jpg", "Equipe", {
              index: "21",
              description: "Registro autorizado da equipe de campanha",
            }),
          ],
        },
        { type: "subheading", text: "Produção audiovisual" },
        {
          type: "gallery",
          columns: 2,
          items: [
            video("01-institucional.mp4", "Vídeo de apresentação", {
              description: "Vídeo horizontal sobre a trajetória",
            }),
            video("02-conceito.mp4", "Conceito central", {
              description: "Vídeo horizontal original da campanha",
            }),
          ],
        },
        { type: "subheading", text: "Conteúdos verticais" },
        {
          type: "gallery",
          columns: 3,
          items: [
            video("03-historia.mp4", "História e origens", {
              shape: "vertical",
              description: "Reel original de apresentação",
            }),
            video("04-bandeiras.mp4", "Bandeiras e propostas", {
              shape: "vertical",
              description: "Reel original de pauta temática",
            }),
            video("05-bastidores.mp4", "Registros de campanha", {
              shape: "vertical",
              description: "Reel ou bastidor original",
            }),
          ],
        },
      ],
    },
    {
      id: "resultado",
      number: "11",
      eyebrow: "Resultado eleitoral",
      title: "O resultado, com transparência.",
      blocks: [
        {
          type: "split",
          main: [
            {
              type: "prose",
              paragraphs: [
                "Mirian Porto disputou uma vaga de deputada estadual pelo Rio de Janeiro, mas não conquistou uma cadeira na Assembleia Legislativa. O resultado faz parte da história do projeto e precisa ser apresentado com a mesma transparência que acompanha os demais cases deste portfólio.",
                "Uma eleição envolve diferentes variáveis, como estrutura partidária, recursos, articulações políticas, presença territorial, histórico eleitoral, comunicação e condições de execução. Sem uma avaliação aprofundada desses fatores, não seria correto atribuir o resultado exclusivamente a uma determinada decisão estratégica ou à comunicação desenvolvida.",
                "Este case documenta o trabalho realizado na organização da identidade pública, no reposicionamento político e na construção de uma narrativa de representação regional.",
              ],
            },
          ],
          aside: [
            {
              type: "results",
              items: [
                {
                  eyebrow: "Eleições estaduais / 2026",
                  value: "1.346",
                  title: "Votos registrados",
                  status: "Não eleita",
                  highlight: true,
                },
              ],
            },
          ],
        },
        {
          type: "note",
          text: "Resultado conforme briefing fornecido pelo responsável pelo projeto. Totalização oficial:",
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
            "Um portfólio profissional não deve ser construído apenas com vitórias. ==Deve ser construído com experiência, responsabilidade e transparência.==",
          paragraphs: [
            "Nem todo projeto político termina com uma vitória eleitoral. E reconhecer essa realidade também faz parte da responsabilidade de um estrategista. O marketing político não controla todas as variáveis de uma eleição. Sua atuação precisa ser compreendida dentro de um contexto mais amplo, que envolve decisões políticas, condições estruturais e a própria dinâmica eleitoral.",
            "O trabalho desenvolvido com Mirian Porto representa uma experiência de reposicionamento de uma liderança que já possuía uma trajetória na vida pública. O desafio foi organizar sua história, contextualizar sua experiência, trabalhar os diferentes momentos de sua trajetória e estabelecer uma identidade narrativa relacionada ao interior fluminense.",
            "Como consultor e estrategista de Comunicação e Marketing Político, considero fundamental documentar não apenas os resultados eleitorais, mas também os desafios enfrentados, as decisões tomadas e o trabalho efetivamente desenvolvido.",
          ],
          signature: "Jônatas Manhães",
          photo: strategistPhoto,
        },
      ],
    },
    {
      id: "contato",
      eyebrow: "JM Consultoria estratégica",
      title: "Cada trajetória tem um contexto.",
      blocks: [
        {
          type: "author",
          paragraphs: [
            "Jônatas Manhães, consultor e estrategista de Comunicação e Marketing Político, com mais de 10 anos de experiência nos bastidores da política. À frente da MX3 Marketing Político, atua em assessoria e consultoria especializada para mandatos, pré-campanhas, campanhas eleitorais e governos.",
            "Diagnóstico, posicionamento, narrativa, planejamento, gestão de reputação e orientação de equipes.",
          ],
          highlights: "Estratégia. Comunicação.\nPosicionamento. Reputação.",
          cta: true,
        },
      ],
    },
  ],
};
