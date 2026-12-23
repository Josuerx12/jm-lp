/**
 * Motor do teleprompter: compara o que foi falado com o roteiro e decide para
 * onde avançar. Não toca no DOM nem no microfone.
 */

const CONFIG = {
  /** Quantas palavras à frente do cursor procurar. */
  ahead: 40,
  /** Idem, quando só duas palavras coincidem (mais sujeito a engano). */
  aheadShort: 8,
  back: 2,
  resyncMs: 7000,
};

/** Fala coloquial mapeada para a escrita (vale para roteiro e para a fala). */
const CANON: Record<string, string> = {
  pra: "para",
  pro: "para",
  tava: "estava",
  ta: "esta",
  to: "estou",
  vc: "voce",
  vce: "voce",
  ce: "voce",
  ne: "nao",
  num: "nao",
};

export function normalizeWord(raw: string) {
  const word = raw
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");
  return Object.hasOwn(CANON, word) ? CANON[word] : word;
}

export const tokenize = (text: string) =>
  text.split(/\s+/).map(normalizeWord).filter(Boolean);

function levenshtein(a: string, b: string) {
  let previous = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const current = [i];
    for (let j = 1; j <= b.length; j++) {
      current[j] = Math.min(
        previous[j] + 1,
        current[j - 1] + 1,
        previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
    previous = current;
  }
  return previous[b.length];
}

/** Iguais, ou com uma letra de diferença quando as duas são longas. */
const sameWord = (a: string, b: string) =>
  a === b || (a.length >= 9 && b.length >= 9 && levenshtein(a, b) <= 1);

export type ScriptToken = {
  /** Posição no texto, contando pontuação solta. */
  index: number;
  raw: string;
  /** Posição entre as palavras faladas; null para pontuação solta. */
  spoken: number | null;
};

export type ParsedScript = {
  paragraphs: ScriptToken[][];
  /** Palavras faladas, já normalizadas. */
  words: string[];
  /** Para cada palavra falada, sua posição no texto. */
  tokenIndex: number[];
  tokenCount: number;
};

export function parseScript(source: string): ParsedScript {
  const words: string[] = [];
  const tokenIndex: number[] = [];
  let index = 0;
  const paragraphs = source
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
    .map((paragraph) =>
      paragraph.split(/\s+/).map((raw): ScriptToken => {
        const word = normalizeWord(raw);
        const token = {
          index: index++,
          raw,
          spoken: word ? words.length : null,
        };
        if (word) {
          words.push(word);
          tokenIndex.push(token.index);
        }
        return token;
      }),
    );
  return { paragraphs, words, tokenIndex, tokenCount: index };
}

/** As palavras de `pattern` terminam exatamente em `end`? */
function matchesAt(words: string[], pattern: string[], end: number) {
  const start = end - pattern.length + 1;
  return (
    start >= 0 && pattern.every((word, j) => sameWord(words[start + j], word))
  );
}

type Match = { end: number; distance: number };

const closer = (a: Match, b: Match | null) =>
  !b || a.distance < b.distance || (a.distance === b.distance && a.end > b.end);

/** Melhor posição para as últimas palavras ditas, perto do cursor. */
function nearestMatch(words: string[], spoken: string[], cursor: number) {
  for (const size of [3, 2]) {
    if (spoken.length < size) continue;
    const pattern = spoken.slice(-size);
    const from = Math.max(size - 1, cursor - CONFIG.back);
    const to = Math.min(
      words.length - 1,
      cursor + (size === 3 ? CONFIG.ahead : CONFIG.aheadShort),
    );
    let best: Match | null = null;
    for (let end = from; end <= to; end++) {
      if (!matchesAt(words, pattern, end)) continue;
      const match = { end, distance: Math.abs(end - cursor) };
      if (closer(match, best)) best = match;
    }
    if (best) return best;
  }
  return null;
}

/**
 * Próxima posição do cursor, ou null se a fala não bate com o roteiro
 * (improviso). `alternatives` são as hipóteses do reconhecimento de voz.
 */
export function advance(
  words: string[],
  cursor: number,
  alternatives: string[][],
  msSinceLastMatch: number,
): number | null {
  let best: Match | null = null;
  for (const spoken of alternatives) {
    const match = nearestMatch(words, spoken, cursor);
    if (match && closer(match, best)) best = match;
  }
  if (best) return Math.max(cursor, best.end + 1);

  // Trecho pulado: aceita um salto se as três palavras só existem uma vez.
  const pattern = alternatives[0]?.slice(-3) ?? [];
  if (pattern.length === 3 && msSinceLastMatch > CONFIG.resyncMs) {
    let found: number | null = null;
    for (let end = 2; end < words.length; end++) {
      if (!matchesAt(words, pattern, end)) continue;
      if (found !== null) return null;
      found = end;
    }
    if (found !== null) return Math.max(cursor, found + 1);
  }
  return null;
}
