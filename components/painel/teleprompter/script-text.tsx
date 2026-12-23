import { memo } from "react";

import type { ParsedScript } from "@/lib/teleprompter/engine";

/**
 * Texto da leitura. É memorizado porque o leitor muda `data-state` direto no
 * DOM: re-renderizar milhares de palavras a cada avanço travaria a rolagem.
 */
export const ScriptText = memo(function ScriptText({
  paragraphs,
}: Pick<ParsedScript, "paragraphs">) {
  return paragraphs.map((tokens) => (
    <p key={tokens[0].index} className="mb-[0.8em]">
      {tokens.map(({ index, raw, spoken }) => (
        <span key={index}>
          <span
            data-token={index}
            data-spoken={spoken ?? undefined}
            className="rounded-md transition-colors duration-200 data-[state=current]:bg-primary data-[state=current]:text-primary-foreground data-[state=current]:shadow-[0_0_0_4px_var(--primary)] data-[state=read]:text-[#5a5a5a]"
          >
            {raw}
          </span>{" "}
        </span>
      ))}
    </p>
  ));
});
