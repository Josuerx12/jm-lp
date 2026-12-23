/**
 * Célula de CSV. Textos que começam com =, +, -, @ ganham um apóstrofo para o
 * Excel não executá-los como fórmula (os leads vêm de formulários públicos).
 * Telefones como +55 21... ficam como estão.
 */
export function csvCell(value: string | null | undefined) {
  let text = value ?? "";
  const phone = /^\+[\d\s().-]+$/.test(text);
  if (!phone && /^\s*[=+\-@]|^[\t\r]/.test(text)) text = `'${text}`;
  return /[";\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

/** Ponto e vírgula é o separador que o Excel em português espera. */
export const csvRow = (values: (string | null | undefined)[]) =>
  `${values.map(csvCell).join(";")}\r\n`;
