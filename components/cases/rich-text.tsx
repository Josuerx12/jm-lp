import { Fragment } from "react";

import type { Rich } from "@/lib/cases/types";

const TOKEN = /(\*\*[^*]+\*\*|==[^=]+==)/g;

const renderLine = (line: string, keyPrefix: string) =>
  line
    .split(TOKEN)
    .filter(Boolean)
    .map((part, index) => {
      const key = `${keyPrefix}-${index}`;
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={key} className="font-semibold text-(--c-fg)">
            {part.slice(2, -2)}
          </strong>
        );
      }
      if (part.startsWith("==") && part.endsWith("==")) {
        return (
          <span key={key} className="case-mark">
            {part.slice(2, -2)}
          </span>
        );
      }
      return <Fragment key={key}>{part}</Fragment>;
    });

/** Renderiza `**negrito**`, `==destaque==` e quebras de linha (`\n`). */
const RichText = ({ text }: { text: Rich }) => {
  const lines = text.split("\n");
  return (
    <>
      {lines.map((line, index) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: linhas estáticas
        <Fragment key={index}>
          {index > 0 && <br />}
          {renderLine(line, String(index))}
        </Fragment>
      ))}
    </>
  );
};

/** Versão em texto puro (para atributos, metadata e JSON-LD). */
export const plainText = (text: Rich) =>
  text.replace(/\*\*|==/g, "").replace(/\n/g, " ");

export default RichText;
