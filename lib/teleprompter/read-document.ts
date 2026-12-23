import { HEADING_MARK } from "@/lib/teleprompter/split-scripts";

/**
 * Lê o texto de PDF, DOCX, DOC antigo e TXT no navegador, linha a linha. As
 * bibliotecas só são baixadas quando um arquivo desses é importado.
 */

async function readPdf(buffer: ArrayBuffer) {
  // Versão "legacy": a padrão exige navegadores muito recentes.
  const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
  pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    "pdfjs-dist/legacy/build/pdf.worker.min.mjs",
    import.meta.url,
  ).toString();

  const task = pdfjs.getDocument({ data: buffer });
  try {
    const pdf = await task.promise;
    const lines: string[] = [];
    for (let number = 1; number <= pdf.numPages; number++) {
      const page = await pdf.getPage(number);
      const { items } = await page.getTextContent();
      let lastY: number | null = null;
      let line = "";
      for (const item of items) {
        if (!("str" in item) || !item.str) continue;
        const y = item.transform[5];
        const gap = lastY === null ? 0 : Math.abs(y - lastY);
        if (gap > 2) {
          lines.push(line.trim());
          line = "";
          if (gap > (item.height || 12) * 1.8) lines.push("");
        }
        line += item.str;
        lastY = y;
      }
      lines.push(line.trim(), "");
    }
    return lines;
  } finally {
    await task.destroy();
  }
}

const WORD_NS = "http://schemas.openxmlformats.org/wordprocessingml/2006/main";

async function readDocx(buffer: ArrayBuffer) {
  const { default: JSZip } = await import("jszip");
  const zip = await JSZip.loadAsync(buffer);
  const xml = await zip.file("word/document.xml")?.async("string");
  if (!xml) throw new Error("O arquivo não é um documento do Word.");
  const doc = new DOMParser().parseFromString(xml, "application/xml");

  return Array.from(doc.getElementsByTagNameNS(WORD_NS, "p"), (paragraph) => {
    const style =
      paragraph
        .getElementsByTagNameNS(WORD_NS, "pStyle")[0]
        ?.getAttributeNS(WORD_NS, "val") ?? "";
    const text = Array.from(
      paragraph.getElementsByTagNameNS(WORD_NS, "t"),
      (node) => node.textContent ?? "",
    )
      .join("")
      .trim();
    return text && /heading|ttulo|title|t[ií]tulo/i.test(style)
      ? HEADING_MARK + text
      : text;
  });
}

const isReadable = (byte: number) =>
  (byte >= 32 && byte < 127) ||
  byte === 9 ||
  byte === 10 ||
  byte === 13 ||
  byte >= 0xa0;

/** .doc antigo (binário): aproveita os trechos de texto legíveis. */
function readLegacyDoc(bytes: Uint8Array) {
  const runs: string[] = [];
  let run = "";
  const flush = () => {
    if (run.trim().length >= 20) runs.push(run);
    run = "";
  };
  for (let i = 0; i < bytes.length; i++) {
    if (!isReadable(bytes[i])) {
      flush();
      continue;
    }
    run += String.fromCharCode(bytes[i]);
    if (bytes[i + 1] === 0) i++; // UTF-16: pula o byte alto
  }
  flush();
  return runs.join("\n").replace(/\r/g, "\n").split("\n");
}

function readText(buffer: ArrayBuffer, bytes: Uint8Array) {
  let text: string;
  if (bytes[0] === 0xff && bytes[1] === 0xfe) {
    text = new TextDecoder("utf-16le").decode(buffer);
  } else {
    text = new TextDecoder("utf-8").decode(buffer);
    if (text.includes("\uFFFD")) {
      text = new TextDecoder("windows-1252").decode(buffer);
    }
  }
  return text.split(/\r\n|\r|\n/);
}

export async function readDocument(file: File) {
  const buffer = await file.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  const startsWith = (...signature: number[]) =>
    signature.every((byte, i) => bytes[i] === byte);

  if (startsWith(0x25, 0x50, 0x44, 0x46)) return readPdf(buffer);
  if (startsWith(0x50, 0x4b)) return readDocx(buffer);
  if (startsWith(0xd0, 0xcf, 0x11, 0xe0)) return readLegacyDoc(bytes);
  return readText(buffer, bytes);
}
