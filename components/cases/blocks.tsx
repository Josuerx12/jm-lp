import { ArrowRight, ArrowUpRight, Check } from "lucide-react";

import type { Block, CardItem, CaseMedia } from "@/lib/cases/types";
import { site } from "@/lib/site";
import { ButtonLink } from "../ui/button";
import CaseMediaFigure, { MediaFrame } from "./case-media";
import RichText from "./rich-text";

const instagramUrl = site.contact.instagram || "#contact";
const instagramHandle = "@jonatasmanhaes";

/* ------------------------------------------------------------------ */
/* Peças básicas                                                       */
/* ------------------------------------------------------------------ */

const cardBase = "rounded-2xl bg-(--c-surface) p-6 sm:p-7";

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <p className="text-xs font-semibold tracking-[0.18em] text-(--c-muted) uppercase">
    {children}
  </p>
);

const CardTitle = ({ children }: { children: React.ReactNode }) => (
  <h3 className="text-lg leading-snug font-bold [font-family:var(--general-font)]! sm:text-xl">
    {children}
  </h3>
);

const gridColumns = {
  1: "",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
  5: "sm:grid-cols-2 lg:grid-cols-5",
} as const;

const verticalColumns = {
  2: "grid-cols-2 max-w-2xl",
  3: "grid-cols-2 sm:grid-cols-3",
  4: "grid-cols-2 lg:grid-cols-4",
} as const;

const gallerySizes = {
  2: "(max-width: 640px) 100vw, 50vw",
  3: "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px",
  4: "(max-width: 1024px) 50vw, 300px",
} as const;

/* ------------------------------------------------------------------ */
/* Blocos                                                              */
/* ------------------------------------------------------------------ */

const Gallery = ({
  items,
  columns = 3,
}: {
  items: CaseMedia[];
  columns?: 2 | 3 | 4;
}) => {
  const vertical = items.every((item) => item.shape === "vertical");
  const layout = vertical ? verticalColumns[columns] : gridColumns[columns];
  return (
    <div className={`grid gap-x-5 gap-y-8 ${layout}`}>
      {items.map((item) => (
        <CaseMediaFigure
          key={item.src}
          media={item}
          sizes={gallerySizes[columns]}
        />
      ))}
    </div>
  );
};

const Card = ({
  item,
  horizontal,
}: {
  item: CardItem;
  horizontal: boolean;
}) => (
  <article
    className={`${cardBase} flex ${horizontal ? "gap-5" : "flex-col gap-3"}`}
  >
    {item.index && (
      <span className="font-(family-name:--title-font) text-2xl leading-none text-(--c-number)">
        {item.index}
      </span>
    )}
    <div className="flex flex-1 flex-col gap-2">
      {item.tag && (
        <span className="w-fit rounded-full bg-(--c-chip-bg) px-3 py-1 text-[11px] font-semibold tracking-[0.16em] text-(--c-chip-fg) uppercase">
          {item.tag}
        </span>
      )}
      <CardTitle>{item.title}</CardTitle>
      {item.text && (
        <p className="leading-relaxed text-(--c-muted)">
          <RichText text={item.text} />
        </p>
      )}
      {item.media && (
        <CaseMediaFigure
          media={item.media}
          className="mt-auto pt-4"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
        />
      )}
    </div>
  </article>
);

const swotLetters = ["S", "W", "O", "T"] as const;

const BlockView = ({ block }: { block: Block }) => {
  switch (block.type) {
    case "prose":
      return (
        <div
          className={`space-y-5 leading-relaxed text-(--c-muted) ${block.lead ? "max-w-3xl text-lg sm:text-xl" : "text-base sm:text-lg"}`}
        >
          {block.paragraphs.map((paragraph) => (
            <p key={paragraph}>
              <RichText text={paragraph} />
            </p>
          ))}
        </div>
      );

    case "pull":
      return (
        <aside className="rounded-2xl border-l-4 border-(--c-line) bg-(--c-surface) px-6 py-6 sm:px-8 sm:py-7">
          {block.label && <Eyebrow>{block.label}</Eyebrow>}
          <p
            className={`text-xl leading-snug font-semibold text-(--c-fg) sm:text-2xl ${block.label ? "mt-3" : ""}`}
          >
            <RichText text={block.text} />
          </p>
        </aside>
      );

    case "split":
      return (
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
          <div className="space-y-8">
            <Blocks blocks={block.main} />
          </div>
          <div className={`space-y-8 ${block.reverse ? "lg:order-first" : ""}`}>
            <Blocks blocks={block.aside} />
          </div>
        </div>
      );

    case "media":
      return <CaseMediaFigure media={block.item} />;

    case "gallery":
      return <Gallery items={block.items} columns={block.columns} />;

    case "subheading":
      return (
        <div className="pt-4">
          <h3 className="text-2xl leading-tight sm:text-3xl">{block.text}</h3>
          {block.description && (
            <p className="mt-3 max-w-2xl text-(--c-muted)">
              <RichText text={block.description} />
            </p>
          )}
        </div>
      );

    case "swot": {
      const quadrants = [
        block.strengths,
        block.weaknesses,
        block.opportunities,
        block.threats,
      ];
      return (
        <div className="grid gap-5 sm:grid-cols-2">
          {quadrants.map((quadrant, index) => (
            <article key={quadrant.title} className={cardBase}>
              <div className="flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className="flex size-12 items-center justify-center rounded-xl bg-(--c-chip-bg) font-(family-name:--title-font) text-2xl text-(--c-chip-fg)"
                >
                  {swotLetters[index]}
                </span>
                <CardTitle>{quadrant.title}</CardTitle>
              </div>
              <ul className="mt-5 space-y-2.5">
                {quadrant.items.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 leading-relaxed text-(--c-muted)"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2.5 size-1.5 shrink-0 rounded-full bg-(--c-number)"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      );
    }

    case "timeline":
      return (
        <ol
          className={`grid gap-5 ${block.items.length > 3 ? "sm:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3"}`}
        >
          {block.items.map((item) => (
            <li
              key={item.date + item.title}
              className="relative border-t-2 border-(--c-line) pt-6"
            >
              <span
                aria-hidden="true"
                className="absolute -top-[7px] left-0 size-3 rounded-full bg-(--c-line)"
              />
              <p className="font-(family-name:--title-font) text-3xl text-(--c-number) sm:text-4xl">
                {item.date}
              </p>
              <h3 className="mt-3 text-lg font-bold [font-family:var(--general-font)]!">
                {item.title}
              </h3>
              <p className="mt-2 leading-relaxed text-(--c-muted)">
                <RichText text={item.text} />
              </p>
            </li>
          ))}
        </ol>
      );

    case "cards": {
      const columns = block.columns ?? 3;
      return (
        <div className={`grid gap-5 ${gridColumns[columns]}`}>
          {block.items.map((item) => (
            <Card key={item.title} item={item} horizontal={columns === 1} />
          ))}
        </div>
      );
    }

    case "steps":
      return (
        <ol className="space-y-5">
          {block.items.map((item) => (
            <li
              key={item.index}
              className="grid items-center gap-6 rounded-3xl bg-(--c-surface) p-6 sm:p-8 md:grid-cols-[auto_minmax(0,1fr)_minmax(0,300px)] md:gap-8"
            >
              <span className="font-(family-name:--title-font) text-5xl leading-none text-(--c-number) md:text-6xl">
                {item.index}
              </span>
              <div className="space-y-3">
                {item.tag && (
                  <span className="inline-block rounded-full bg-(--c-chip-bg) px-3 py-1 text-[11px] font-semibold tracking-[0.16em] text-(--c-chip-fg) uppercase">
                    {item.tag}
                  </span>
                )}
                <h3 className="text-2xl leading-tight sm:text-3xl">
                  {item.title}
                </h3>
                <p className="leading-relaxed text-(--c-muted) sm:text-lg">
                  <RichText text={item.text} />
                </p>
              </div>
              {item.media && (
                <CaseMediaFigure
                  media={item.media}
                  sizes="(max-width: 768px) 100vw, 300px"
                />
              )}
            </li>
          ))}
        </ol>
      );

    case "concept":
      return (
        <figure className="rounded-3xl bg-green-system p-8 text-secondary sm:p-12">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase">
            {block.label}
          </p>
          <blockquote className="mt-6 font-(family-name:--title-font) text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
            <RichText text={block.quote} />
          </blockquote>
          {block.foot && (
            <figcaption className="mt-8 text-sm text-secondary/75">
              {block.foot}
            </figcaption>
          )}
        </figure>
      );

    case "quote":
      return (
        <figure className="rounded-3xl bg-(--c-surface) p-8 sm:p-10">
          <span
            aria-hidden="true"
            className="block font-(family-name:--title-font) text-7xl leading-none text-(--c-number)"
          >
            “
          </span>
          <blockquote className="mt-2 text-2xl leading-snug font-semibold text-(--c-fg) sm:text-3xl">
            <RichText text={block.text.replace(/^“|”$/g, "")} />
          </blockquote>
          {block.cite && (
            <figcaption className="mt-6 text-sm font-semibold tracking-[0.18em] text-(--c-muted) uppercase">
              — <cite className="not-italic">{block.cite}</cite>
            </figcaption>
          )}
        </figure>
      );

    case "checklist":
      return (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {block.items.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 rounded-xl bg-(--c-surface) px-5 py-4 font-medium"
            >
              <Check
                size={18}
                strokeWidth={3}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-(--c-number)"
              />
              {item}
            </li>
          ))}
        </ul>
      );

    case "scale":
      return (
        <div className="grid items-stretch gap-4 sm:grid-cols-[1fr_auto_1fr]">
          {[block.from, block.to].map((point, index) => (
            <div key={point.label} className="contents">
              {index === 1 && (
                <ArrowRight
                  size={32}
                  aria-hidden="true"
                  className="mx-auto rotate-90 self-center text-(--c-number) sm:rotate-0"
                />
              )}
              <div className={cardBase}>
                <Eyebrow>{point.label}</Eyebrow>
                <p className="mt-2 font-(family-name:--title-font) text-3xl text-(--c-number) sm:text-4xl">
                  {point.value}
                </p>
                <p className="mt-1 text-(--c-muted)">{point.text}</p>
              </div>
            </div>
          ))}
        </div>
      );

    case "bars":
      return (
        <div className="rounded-3xl bg-(--c-surface) p-6 sm:p-8">
          <CardTitle>{block.title}</CardTitle>
          <div
            role="img"
            aria-label={block.ariaLabel}
            className="mt-6 space-y-5"
          >
            {block.bars.map((bar, index) => {
              const last = index === block.bars.length - 1;
              return (
                <div key={bar.label}>
                  <div className="mb-2 flex justify-between text-sm font-semibold">
                    <span>{bar.label}</span>
                    <span className="text-(--c-muted)">{bar.display}</span>
                  </div>
                  <div className="h-4 overflow-hidden rounded-full bg-(--c-border)">
                    <span
                      className={`block h-full rounded-full ${last ? "bg-green-system" : "bg-(--c-muted)"}`}
                      style={{ width: `${bar.value}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          {block.delta && (
            <p className="mt-7 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <strong className="font-(family-name:--title-font) text-4xl font-normal text-(--c-number)">
                {block.delta.value}
              </strong>
              <span className="text-(--c-muted)">{block.delta.text}</span>
            </p>
          )}
          {block.source && (
            <p className="mt-5 text-xs leading-relaxed text-(--c-muted)">
              {block.source}
            </p>
          )}
        </div>
      );

    case "bigNumber":
      return (
        <div>
          <p className="font-(family-name:--title-font) text-6xl leading-none text-(--c-number) sm:text-7xl">
            {block.value}
          </p>
          {block.title && (
            <h3 className="mt-4 text-2xl leading-tight sm:text-3xl">
              {block.title}
            </h3>
          )}
        </div>
      );

    case "milestones":
      return (
        <div className="rounded-3xl bg-(--c-surface) p-6 sm:p-8">
          <CardTitle>{block.title}</CardTitle>
          <dl className="mt-6 grid grid-cols-2 gap-4">
            {block.items.map((item) => (
              <div
                key={item.label}
                className="flex flex-col-reverse justify-end gap-2 rounded-xl bg-(--c-surface-strong) p-4"
              >
                <dt className="text-sm leading-snug text-(--c-muted)">
                  {item.label}
                </dt>
                <dd className="font-(family-name:--title-font) text-2xl leading-none text-(--c-number) sm:text-3xl">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
          {block.source && (
            <p className="mt-5 text-xs leading-relaxed text-(--c-muted)">
              {block.source}
            </p>
          )}
        </div>
      );

    case "results":
      return (
        <div
          className={`grid gap-5 ${block.items.length > 1 ? "md:grid-cols-2" : ""}`}
        >
          {block.items.map((item) => (
            <article
              key={item.eyebrow}
              className={`rounded-3xl p-7 sm:p-9 ${item.highlight ? "bg-secondary text-white ring-1 ring-white/10" : "bg-(--c-surface)"}`}
            >
              <p
                className={`text-xs font-semibold tracking-[0.18em] uppercase ${item.highlight ? "text-white/70" : "text-(--c-muted)"}`}
              >
                {item.eyebrow}
              </p>
              <p
                className={`mt-4 font-(family-name:--title-font) text-6xl leading-none sm:text-7xl ${item.highlight ? "text-green-system" : "text-(--c-number)"}`}
              >
                {item.value}
              </p>
              <h3 className="mt-3 text-xl font-bold [font-family:var(--general-font)]!">
                {item.title}
              </h3>
              {item.status && (
                <p
                  className={`mt-5 inline-block rounded-full px-3 py-1 text-xs font-semibold tracking-[0.12em] uppercase ${item.highlight ? "bg-white/10 text-white" : "bg-(--c-surface-strong)"}`}
                >
                  {item.status}
                </p>
              )}
            </article>
          ))}
        </div>
      );

    case "distribution": {
      const { coverage, chart, total } = block;
      const [main] = chart.parts;
      const coveragePercent = (coverage.covered / coverage.total) * 100;
      return (
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-3xl bg-(--c-surface) p-6 sm:p-8">
            <Eyebrow>{block.eyebrow}</Eyebrow>
            <p className="mt-4 font-(family-name:--title-font) text-6xl leading-none text-(--c-number) sm:text-7xl">
              {total.value}
            </p>
            <h3 className="mt-3 text-xl font-bold [font-family:var(--general-font)]!">
              {total.title}
            </h3>
            <p className="mt-3 leading-relaxed text-(--c-muted)">
              <RichText text={total.text} />
            </p>
            <div className="mt-8 border-t border-(--c-border) pt-6">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-sm text-(--c-muted)">
                  {coverage.label}
                </span>
                <strong className="font-(family-name:--title-font) text-2xl font-normal">
                  {coverage.covered} / {coverage.total}
                </strong>
              </div>
              <div className="mt-3 h-3 overflow-hidden rounded-full bg-(--c-border)">
                <span
                  className="block h-full rounded-full bg-green-system"
                  style={{ width: `${coveragePercent}%` }}
                />
              </div>
              <p className="mt-2 text-sm text-(--c-muted)">{coverage.text}</p>
            </div>
          </div>

          <div className="rounded-3xl bg-(--c-surface) p-6 sm:p-8">
            <CardTitle>{chart.title}</CardTitle>
            <div className="mt-6 flex flex-col items-center gap-6 sm:flex-row">
              <div
                role="img"
                aria-label={chart.ariaLabel}
                className="relative size-40 shrink-0 rounded-full"
                style={{
                  background: `conic-gradient(var(--green) 0 ${main.percent}%, var(--c-border) ${main.percent}% 100%)`,
                }}
              >
                <div className="absolute inset-5 flex flex-col items-center justify-center rounded-full bg-(--c-surface)">
                  <strong className="font-(family-name:--title-font) text-3xl font-normal">
                    {main.percent}%
                  </strong>
                  <span className="text-xs text-(--c-muted)">
                    {main.label.split(" ")[0]}
                  </span>
                </div>
              </div>
              <ul className="w-full space-y-3">
                {chart.parts.map((part, index) => (
                  <li key={part.label} className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className={`size-3 shrink-0 rounded-sm ${index === 0 ? "bg-green-system" : "bg-(--c-border)"}`}
                    />
                    <span className="flex-1 text-sm text-(--c-muted)">
                      {part.label}
                    </span>
                    <strong>{part.value}</strong>
                  </li>
                ))}
              </ul>
            </div>
            <div
              aria-hidden="true"
              className="mt-7 grid grid-cols-[repeat(23,minmax(0,1fr))] gap-1"
            >
              {Array.from({ length: coverage.total }, (_, index) => (
                <span
                  // biome-ignore lint/suspicious/noArrayIndexKey: quadrados estáticos
                  key={index}
                  className={`aspect-square rounded-[2px] ${index < coverage.covered ? "bg-green-system" : "bg-(--c-border)"}`}
                />
              ))}
            </div>
            <p className="mt-4 text-xs leading-relaxed text-(--c-muted)">
              {chart.note}
            </p>
          </div>
        </div>
      );
    }

    case "sources":
      return (
        <div className={cardBase}>
          <CardTitle>{block.title}</CardTitle>
          <ul className="mt-4 space-y-2">
            {block.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium underline decoration-(--c-border) underline-offset-4 hover:decoration-(--c-number)"
                >
                  {link.label}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          {block.note && (
            <p className="mt-4 text-sm text-(--c-muted)">{block.note}</p>
          )}
        </div>
      );

    case "note":
      return (
        <p className="text-sm text-(--c-muted)">
          <RichText text={block.text} />
          {block.link && (
            <>
              {" "}
              <a
                href={block.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-(--c-fg) underline underline-offset-4"
              >
                {block.link.label}
              </a>
              .
            </>
          )}
        </p>
      );

    case "author":
      return (
        <div
          className={`grid items-start gap-10 ${block.photo ? "lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)] lg:gap-16" : ""}`}
        >
          {block.photo && (
            <figure className="mx-auto w-full max-w-sm lg:max-w-none">
              <MediaFrame
                media={block.photo}
                sizes="(max-width: 1024px) 384px, 340px"
              />
            </figure>
          )}
          <div
            className={
              block.photo
                ? ""
                : "grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:gap-16"
            }
          >
            <div className="space-y-6">
              {block.quote && (
                <blockquote className="font-(family-name:--title-font) text-2xl leading-snug sm:text-3xl lg:text-4xl">
                  <span aria-hidden="true" className="text-(--c-number)">
                    “
                  </span>
                  <RichText text={block.quote} />
                  <span aria-hidden="true" className="text-(--c-number)">
                    ”
                  </span>
                </blockquote>
              )}
              {block.role && (
                <p className="text-lg font-semibold text-(--c-number)">
                  {block.role}
                </p>
              )}
              <div className="space-y-5 text-base leading-relaxed text-(--c-muted) sm:text-lg">
                {block.paragraphs.map((paragraph) => (
                  <p key={paragraph}>
                    <RichText text={paragraph} />
                  </p>
                ))}
              </div>
              {block.signature && (
                <p className="text-sm font-semibold tracking-[0.18em] uppercase">
                  — {block.signature}
                </p>
              )}
              {block.cta && block.photo && <AuthorCta />}
            </div>
            {!block.photo && (block.highlights || block.cta) && (
              <div className="rounded-3xl bg-(--c-surface) p-7 sm:p-9">
                {block.highlights && (
                  <p className="font-(family-name:--title-font) text-3xl leading-tight whitespace-pre-line sm:text-4xl">
                    {block.highlights}
                  </p>
                )}
                {block.cta && (
                  <div className="mt-8">
                    <AuthorCta />
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      );
  }
};

const AuthorCta = () => (
  <div className="flex flex-col items-start gap-4 pt-2">
    <ButtonLink
      href={instagramUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="gap-2 text-base! sm:px-7! sm:py-4!"
    >
      Conheça minha consultoria
      <ArrowUpRight size={20} aria-hidden="true" />
    </ButtonLink>
    <p className="text-sm text-(--c-muted)">
      Contato profissional pelo Instagram:{" "}
      <a
        href={instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-(--c-fg) underline underline-offset-4"
      >
        {instagramHandle}
      </a>
    </p>
  </div>
);

const Blocks = ({ blocks }: { blocks: Block[] }) => (
  <>
    {blocks.map((block, index) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: lista estática de blocos
      <BlockView key={index} block={block} />
    ))}
  </>
);

export default Blocks;
