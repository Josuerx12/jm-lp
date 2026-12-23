/** Marca, no início da linha, um título vindo do estilo do documento. */
export const HEADING_MARK = "\u0001";

const SEPARATOR = /^([-=_*#~•·]{3,}|(\*\s*){3,})$/;
const TITLE =
  /^(roteiro|v[ií]deo|script|epis[oó]dio|t[ií]tulo)\s*(n[º°o]?\s*)?(\d|[IVX]+\b|[:#\-–—]|$)/i;

const wordCount = (line: string) => line.split(/\s+/).length;
const clean = (line: string) =>
  (line.startsWith(HEADING_MARK) ? line.slice(1) : line).trim();

function isCapsTitle(line: string) {
  const letters = line.replace(/[^A-Za-zÀ-ÿ]/g, "");
  return (
    letters.length >= 4 &&
    letters === letters.toUpperCase() &&
    wordCount(line) <= 10 &&
    !/[.!?]$/.test(line)
  );
}

function joinParagraphs(lines: string[]) {
  const paragraphs: string[] = [];
  let current: string[] = [];
  for (const line of [...lines, ""]) {
    if (line) current.push(line);
    else if (current.length) {
      paragraphs.push(current.join(" "));
      current = [];
    }
  }
  return paragraphs.join("\n\n");
}

/**
 * Separa um documento em roteiros usando cabeçalhos, linhas como "Roteiro 1",
 * linhas separadoras (---) e títulos em caixa alta isolados.
 */
export function splitScripts(lines: string[]) {
  type Group = { title: string | null; body: string[] };
  const groups: Group[] = [];
  let current: Group | null = null;
  let afterSeparator = false;
  let previousBlank = true;

  const open = (title: string | null) => {
    current = { title, body: [] };
    groups.push(current);
    return current;
  };

  lines.forEach((raw, i) => {
    const line = clean(raw);
    if (!line) {
      current?.body.push("");
      previousBlank = true;
      return;
    }
    if (SEPARATOR.test(line)) {
      afterSeparator = true;
      previousBlank = true;
      return;
    }
    const nextBlank = i + 1 >= lines.length || !clean(lines[i + 1]);
    const isTitle =
      raw.startsWith(HEADING_MARK) ||
      TITLE.test(line) ||
      (isCapsTitle(line) && previousBlank && nextBlank);
    const shortAfterSeparator =
      afterSeparator && wordCount(line) <= 12 && !/[.!?:]$/.test(line);

    if (isTitle || shortAfterSeparator) open(line);
    else {
      const group = afterSeparator || !current ? open(null) : current;
      group.body.push(line);
    }
    afterSeparator = false;
    previousBlank = false;
  });

  return groups
    .map((group, i) => ({
      title:
        (group.title ?? "").replace(/:\s*$/, "").slice(0, 120) ||
        `Roteiro ${i + 1}`,
      text: joinParagraphs(group.body),
    }))
    .filter((script) => script.text);
}
