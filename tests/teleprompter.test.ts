import { describe, expect, it } from "vitest";

import { advance, parseScript, tokenize } from "@/lib/teleprompter/engine";
import { HEADING_MARK, splitScripts } from "@/lib/teleprompter/split-scripts";

const script = parseScript(
  "Olá, pessoal. Hoje quero falar — sobre um tema importante.\n\nNossa cidade precisa de saúde, segurança e mobilidade para todos.",
);
const say = (text: string, cursor = 0, idle = 0) =>
  advance(script.words, cursor, [tokenize(text)], idle);

describe("motor de leitura", () => {
  it("separa parágrafos e ignora pontuação solta", () => {
    expect(script.paragraphs).toHaveLength(2);
    expect(script.words.slice(0, 6)).toEqual([
      "ola",
      "pessoal",
      "hoje",
      "quero",
      "falar",
      "sobre",
    ]);
    expect(script.tokenIndex[5]).toBe(6);
  });

  it("avança para depois das palavras faladas", () => {
    expect(say("olá pessoal hoje")).toBe(3);
    expect(say("quero falar", 2)).toBe(5);
  });

  it("pausa no improviso", () => {
    expect(say("bom antes de tudo obrigado")).toBeNull();
    expect(say("pessoal")).toBeNull();
  });

  it("nunca volta", () => {
    expect(say("olá pessoal hoje", 4)).toBe(4);
  });

  it("usa a alternativa que bate com o roteiro", () => {
    const heard = [tokenize("olha o pessoal"), tokenize("olá pessoal hoje")];
    expect(advance(script.words, 0, heard, 0)).toBe(3);
  });

  it("aceita fala coloquial", () => {
    expect(say("mobilidade pra todos", 15)).toBe(script.words.length);
  });

  it("só salta para um trecho distante após um tempo sem acertos", () => {
    const words = [
      ...Array.from({ length: 60 }, (_, i) => `p${i}`),
      "trecho",
      "bem",
      "distante",
    ];
    const heard = [["trecho", "bem", "distante"]];
    expect(advance(words, 0, heard, 1000)).toBeNull();
    expect(advance(words, 0, heard, 8000)).toBe(63);
    expect(advance([...words, ...heard[0]], 0, heard, 8000)).toBeNull();
  });
});

describe("separação de roteiros", () => {
  it("reconhece títulos, separadores, caixa alta e cabeçalhos", () => {
    const result = splitScripts([
      "Roteiro 1: Saúde",
      "Primeira linha",
      "continua aqui.",
      "",
      "Outro parágrafo.",
      "",
      "SEGURANÇA PÚBLICA",
      "",
      "Texto dois.",
      "---",
      "Mobilidade",
      "Texto três.",
      `${HEADING_MARK}Educação`,
      "Texto quatro.",
    ]);
    expect(result).toEqual([
      {
        title: "Roteiro 1: Saúde",
        text: "Primeira linha continua aqui.\n\nOutro parágrafo.",
      },
      { title: "SEGURANÇA PÚBLICA", text: "Texto dois." },
      { title: "Mobilidade", text: "Texto três." },
      { title: "Educação", text: "Texto quatro." },
    ]);
  });

  it("mantém um texto sem títulos como um só roteiro", () => {
    expect(splitScripts(["Uma frase.", "", "Outra."])).toEqual([
      { title: "Roteiro 1", text: "Uma frase.\n\nOutra." },
    ]);
    expect(splitScripts(["", ""])).toEqual([]);
  });
});
