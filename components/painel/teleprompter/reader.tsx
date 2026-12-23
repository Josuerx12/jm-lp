"use client";

import { cn } from "cn";
import {
  ArrowLeft,
  ArrowUpToLine,
  FlipHorizontal2,
  FlipVertical2,
  Maximize,
  Mic,
  Pencil,
  SlidersHorizontal,
  Square,
} from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { ReaderLayoutBar } from "@/components/painel/teleprompter/reader-layout-bar";
import { ScriptText } from "@/components/painel/teleprompter/script-text";
import { Button } from "@/components/painel/ui/button";
import { advance, parseScript, tokenize } from "@/lib/teleprompter/engine";
import {
  LIMITS,
  useReaderSettings,
} from "@/lib/teleprompter/use-reader-settings";
import { useSpeech } from "@/lib/teleprompter/use-speech";

/** Altura da linha-guia: a palavra atual fica a 35% do topo. */
const GUIDE = 0.35;

type Props = {
  title: string;
  text: string;
  backHref: string;
  editHref: string;
};

type Tone = "idle" | "ok" | "warn" | "wait";

const toneClass: Record<Tone, string> = {
  idle: "bg-secondary text-muted-foreground",
  ok: "bg-primary text-primary-foreground",
  warn: "bg-warning text-[#2b1208]",
  wait: "bg-white text-[#0e0e0e]",
};

export function Reader({ title, text, backHref, editHref }: Props) {
  const script = useMemo(() => parseScript(text), [text]);
  const { words, tokenIndex, tokenCount } = script;

  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const tokensRef = useRef<HTMLElement[]>([]);
  const boundaryRef = useRef(0);
  const cursorRef = useRef(0);
  const lastMatchRef = useRef(0);
  const lastSpeechRef = useRef(0);

  const [showLayout, setShowLayout] = useState(false);
  const [status, setStatus] = useState<{ label: string; tone: Tone }>({
    label: "Pronto",
    tone: "idle",
  });
  const { settings, update } = useReaderSettings();
  const { mirrorH, mirrorV, fontSize } = settings;

  /** Rola até a palavra atual. A medida na tela vale também com espelho. */
  const follow = useCallback((behavior: ScrollBehavior) => {
    const stage = stageRef.current;
    const word = tokensRef.current[boundaryRef.current];
    if (!stage || !word) return;
    const offset =
      word.getBoundingClientRect().top -
      stage.getBoundingClientRect().top -
      stage.clientHeight * GUIDE;
    if (Math.abs(offset) > 12) stage.scrollBy({ top: offset, behavior });
  }, []);

  const moveTo = useCallback(
    (position: number, behavior: ScrollBehavior = "smooth") => {
      const tokens = tokensRef.current;
      const cursor = Math.max(0, Math.min(position, words.length));
      const previous = boundaryRef.current;
      const boundary = cursor < words.length ? tokenIndex[cursor] : tokenCount;
      const from = Math.min(previous, boundary);
      const to = Math.min(Math.max(previous, boundary), tokenCount - 1);
      for (let i = from; i <= to; i++) {
        tokens[i].dataset.state =
          i < boundary ? "read" : i === boundary ? "current" : "";
      }
      cursorRef.current = cursor;
      boundaryRef.current = boundary;
      if (progressRef.current) {
        const ratio = words.length ? cursor / words.length : 0;
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }
      follow(behavior);
    },
    [words, tokenIndex, tokenCount, follow],
  );

  useEffect(() => {
    tokensRef.current = Array.from(
      stageRef.current?.querySelectorAll<HTMLElement>("[data-token]") ?? [],
    );
    moveTo(0, "instant");
  }, [moveTo]);

  // Mudou o tamanho ou o espelho: o texto se move, a palavra atual não.
  // biome-ignore lint/correctness/useExhaustiveDependencies: reage às preferências
  useEffect(() => follow("instant"), [settings, showLayout, follow]);

  const onSpeech = useCallback(
    (alternatives: string[]) => {
      const spoken = alternatives.map(tokenize).filter((t) => t.length > 0);
      if (!spoken.length || !words.length) return;
      const now = Date.now();
      lastSpeechRef.current = now;
      const next = advance(
        words,
        cursorRef.current,
        spoken,
        now - lastMatchRef.current,
      );
      if (next === null) return;
      lastMatchRef.current = now;
      if (next > cursorRef.current) moveTo(next);
    },
    [words, moveTo],
  );
  const speech = useSpeech(onSpeech);
  const { listening, available, blocked, toggle } = speech;

  useEffect(() => {
    const read = (): { label: string; tone: Tone } => {
      const now = Date.now();
      if (words.length > 0 && cursorRef.current >= words.length) {
        return { label: "Roteiro concluído", tone: listening ? "ok" : "idle" };
      }
      if (blocked) {
        return { label: "Voz indisponível: use ↑ ↓", tone: "warn" };
      }
      if (!available) return { label: "Navegação manual", tone: "idle" };
      if (!listening) return { label: "Microfone desligado", tone: "idle" };
      if (now - lastMatchRef.current < 2500) {
        return { label: "Acompanhando a leitura", tone: "ok" };
      }
      if (now - lastSpeechRef.current < 1500) {
        return { label: "Fora do roteiro: pausado", tone: "warn" };
      }
      return { label: "Aguardando você ler", tone: "wait" };
    };
    const refresh = () =>
      setStatus((current) => {
        const next = read();
        return next.label === current.label && next.tone === current.tone
          ? current
          : next;
      });
    refresh();
    const timer = setInterval(refresh, 300);
    return () => clearInterval(timer);
  }, [listening, available, blocked, words]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const actions: Record<string, (() => void) | undefined> = {
        " ": available ? toggle : undefined,
        ArrowDown: () => moveTo(cursorRef.current + 1),
        ArrowUp: () => moveTo(cursorRef.current - 1),
        Home: () => moveTo(0),
      };
      const action = actions[event.key];
      if (!action) return;
      event.preventDefault();
      if (event.key !== " " || !event.repeat) action();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [available, toggle, moveTo]);

  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else rootRef.current?.requestFullscreen?.().catch(() => {});
  };

  const setFontSize = (value: number) =>
    update({
      fontSize: Math.max(
        LIMITS.fontSize.min,
        Math.min(LIMITS.fontSize.max, value),
      ),
    });

  const tool = "h-10 min-w-10 px-2.5";

  return (
    <div ref={rootRef} className="flex h-dvh flex-col bg-black">
      <header className="flex shrink-0 flex-wrap items-center gap-2 border-b bg-[#0b0b0b] px-3 py-2">
        <Button asChild variant="ghost" className={tool}>
          <Link href={backHref}>
            <ArrowLeft aria-hidden="true" />
            Roteiros
          </Link>
        </Button>
        <h1 className="min-w-0 flex-1 truncate text-sm font-medium text-muted-foreground">
          {title}
        </h1>
        <output
          className={cn(
            "rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap",
            toneClass[status.tone],
          )}
        >
          {status.label}
        </output>
        <div className="flex w-full flex-wrap items-center gap-1.5 md:w-auto">
          {speech.supported && (
            <Button
              variant={listening ? "destructive" : "default"}
              className={tool}
              disabled={blocked}
              aria-pressed={listening}
              title="Acompanhar a leitura pelo microfone (Espaço)"
              onClick={toggle}
            >
              {listening ? (
                <Square aria-hidden="true" />
              ) : (
                <Mic aria-hidden="true" />
              )}
              {listening ? "Parar voz" : "Microfone"}
            </Button>
          )}
          <Button
            variant="secondary"
            className={tool}
            aria-label="Diminuir fonte"
            onClick={() => setFontSize(fontSize - 4)}
          >
            A−
          </Button>
          <Button
            variant="secondary"
            className={tool}
            aria-label="Aumentar fonte"
            onClick={() => setFontSize(fontSize + 4)}
          >
            A+
          </Button>
          <Button
            variant={mirrorH ? "default" : "secondary"}
            className={tool}
            aria-pressed={mirrorH}
            aria-label="Espelhar na horizontal"
            title="Espelhar na horizontal"
            onClick={() => update({ mirrorH: !mirrorH })}
          >
            <FlipHorizontal2 aria-hidden="true" />
          </Button>
          <Button
            variant={mirrorV ? "default" : "secondary"}
            className={tool}
            aria-pressed={mirrorV}
            aria-label="Espelhar na vertical"
            title="Espelhar na vertical"
            onClick={() => update({ mirrorV: !mirrorV })}
          >
            <FlipVertical2 aria-hidden="true" />
          </Button>
          <Button
            variant={showLayout ? "default" : "secondary"}
            className={tool}
            aria-expanded={showLayout}
            aria-label="Alinhamento e margens"
            title="Alinhamento e margens"
            onClick={() => setShowLayout(!showLayout)}
          >
            <SlidersHorizontal aria-hidden="true" />
          </Button>
          <Button
            variant="secondary"
            className={tool}
            aria-label="Voltar ao início"
            title="Voltar ao início (Home)"
            onClick={() => moveTo(0)}
          >
            <ArrowUpToLine aria-hidden="true" />
          </Button>
          <Button
            variant="secondary"
            className={tool}
            aria-label="Tela cheia"
            title="Tela cheia"
            onClick={toggleFullscreen}
          >
            <Maximize aria-hidden="true" />
          </Button>
          <Button asChild variant="ghost" className={tool}>
            <Link href={editHref} aria-label="Editar roteiro" title="Editar">
              <Pencil aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </header>

      {showLayout && <ReaderLayoutBar settings={settings} update={update} />}

      <div className="h-1 shrink-0 bg-secondary">
        <div
          ref={progressRef}
          className="h-full origin-left scale-x-0 bg-primary transition-transform duration-300"
        />
      </div>

      <div className="relative min-h-0 flex-1">
        <div ref={stageRef} className="absolute inset-0 overflow-y-auto">
          {words.length === 0 && (
            <p className="p-10 text-center text-muted-foreground">
              Este roteiro está vazio.
            </p>
          )}
          {/* biome-ignore lint/a11y/noStaticElementInteractions: clicar é um atalho; as setas fazem o mesmo */}
          {/* biome-ignore lint/a11y/useKeyWithClickEvents: as setas ↑ ↓ são tratadas na janela */}
          <div
            className="mx-auto max-w-[1100px] leading-normal font-medium text-white"
            style={{
              fontSize,
              textAlign: settings.align,
              // Folga nos dois lados: com espelho vertical o texto se inverte.
              paddingBlock: "70vh",
              paddingLeft: `${settings.marginLeft}vw`,
              paddingRight: `${settings.marginRight}vw`,
              transform: `scale(${mirrorH ? -1 : 1}, ${mirrorV ? -1 : 1})`,
            }}
            onClick={(event) => {
              const spoken = (event.target as HTMLElement).dataset.spoken;
              if (spoken !== undefined) moveTo(Number(spoken));
            }}
          >
            <ScriptText paragraphs={script.paragraphs} />
          </div>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[35%] border-t border-dashed border-primary/40"
        />
      </div>
    </div>
  );
}
