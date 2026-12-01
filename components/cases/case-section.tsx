import type { CaseSection as CaseSectionData } from "@/lib/cases/types";
import Blocks from "./blocks";
import RichText from "./rich-text";

export type SectionTone = "dark" | "light" | "accent";

const wrapperByTone: Record<SectionTone, string> = {
  dark: "tone-dark",
  light: "tone-light rounded-4xl bg-[#f4f4f4] md:rounded-[64px]",
  accent: "tone-accent rounded-4xl bg-green-system md:rounded-[64px]",
};

/** Seção numerada do artigo: eyebrow + título + lede + blocos. */
const CaseSection = ({
  section,
  tone,
}: {
  section: CaseSectionData;
  tone: SectionTone;
}) => {
  const headingId = `${section.id}-titulo`;
  const eyebrow = (
    <>
      {section.number && <span aria-hidden="true">{section.number}</span>}
      {section.number && (
        <span className="sr-only">Etapa {section.number}: </span>
      )}
      {section.eyebrow}
    </>
  );
  const chip =
    "inline-flex items-center gap-2.5 rounded-full bg-(--c-chip-bg) px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-(--c-chip-fg) uppercase";

  return (
    <div id={section.id} className={wrapperByTone[tone]}>
      <section aria-labelledby={headingId} className="py-20 md:py-28">
        <header className="max-w-4xl">
          {section.title ? (
            <>
              <p className={chip}>{eyebrow}</p>
              <h2
                id={headingId}
                className="mt-5 text-3xl leading-[1.08] sm:text-4xl md:text-[44px]"
              >
                <RichText text={section.title} />
              </h2>
            </>
          ) : (
            <h2
              id={headingId}
              className={`${chip} [font-family:var(--general-font)]!`}
            >
              {eyebrow}
            </h2>
          )}
          {section.lede && (
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-(--c-muted) sm:text-xl">
              <RichText text={section.lede} />
            </p>
          )}
        </header>

        <div className="mt-12 space-y-12 md:mt-14 md:space-y-16">
          <Blocks blocks={section.blocks} />
        </div>
      </section>
    </div>
  );
};

/**
 * Ritmo visual padrão dos cases: seções alternam claro/escuro (como na home),
 * e `tone: "accent"` destaca uma seção com a cor da marca.
 */
export const toneFor = (
  section: CaseSectionData,
  index: number,
): SectionTone =>
  section.tone === "accent" ? "accent" : index % 2 === 0 ? "light" : "dark";

export default CaseSection;
