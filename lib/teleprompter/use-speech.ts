"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** Parte da Web Speech API usada aqui; o TypeScript não traz esses tipos. */
type SpeechResult = ArrayLike<{ transcript: string }>;
type SpeechResultEvent = { results: ArrayLike<SpeechResult> };
interface Recognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: SpeechResultEvent) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  abort(): void;
}
type SpeechWindow = {
  SpeechRecognition?: new () => Recognition;
  webkitSpeechRecognition?: new () => Recognition;
};

const recognitionClass = () => {
  const source = window as unknown as SpeechWindow;
  return source.SpeechRecognition ?? source.webkitSpeechRecognition;
};

const BLOCKING_ERRORS = ["not-allowed", "service-not-allowed", "audio-capture"];

/**
 * Hipóteses para a última fala, cada uma precedida do contexto recente. O
 * motor escolhe a que melhor bate com o roteiro.
 */
function hypotheses({ results }: SpeechResultEvent) {
  const last = results.length - 1;
  if (last < 0) return [];
  let context = "";
  for (let i = Math.max(0, last - 11); i < last; i++) {
    context += ` ${results[i][0].transcript}`;
  }
  return Array.from(
    results[last],
    ({ transcript }) => `${context} ${transcript}`,
  );
}

/**
 * Microfone com reconhecimento de voz. O navegador encerra a escuta de tempos
 * em tempos, então ela é reiniciada até a pessoa desligar. A tela fica acesa
 * enquanto isso.
 */
export function useSpeech(onSpeech: (alternatives: string[]) => void) {
  const [supported, setSupported] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [listening, setListening] = useState(false);
  const handler = useRef(onSpeech);

  useEffect(() => {
    handler.current = onSpeech;
  }, [onSpeech]);

  useEffect(() => setSupported(Boolean(recognitionClass())), []);

  useEffect(() => {
    if (!listening) return;
    const SpeechRecognition = recognitionClass();
    if (!SpeechRecognition) return;

    let active = true;
    let recognition: Recognition | undefined;
    let restart: ReturnType<typeof setTimeout> | undefined;
    let wakeLock: WakeLockSentinel | undefined;

    const start = () => {
      recognition = new SpeechRecognition();
      recognition.lang = "pt-BR";
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.maxAlternatives = 3;
      recognition.onresult = (event) => {
        if (active) handler.current(hypotheses(event));
      };
      recognition.onerror = ({ error }) => {
        if (!active || !BLOCKING_ERRORS.includes(error)) return;
        setBlocked(true);
        setListening(false);
      };
      recognition.onend = () => {
        if (active) restart = setTimeout(start, 300);
      };
      try {
        recognition.start();
      } catch {
        setListening(false);
      }
    };

    // O bloqueio de tela cai quando a aba fica oculta: pede de novo na volta.
    const keepAwake = async () => {
      if (document.visibilityState !== "visible") return;
      try {
        const lock = await navigator.wakeLock?.request("screen");
        if (active) wakeLock = lock;
        else await lock?.release();
      } catch {
        // Sem suporte ou bateria fraca: a leitura segue normalmente.
      }
    };

    start();
    keepAwake();
    document.addEventListener("visibilitychange", keepAwake);
    return () => {
      active = false;
      clearTimeout(restart);
      recognition?.abort();
      wakeLock?.release().catch(() => {});
      document.removeEventListener("visibilitychange", keepAwake);
    };
  }, [listening]);

  const available = supported && !blocked;
  const toggle = useCallback(() => {
    if (available) setListening((value) => !value);
  }, [available]);

  return { supported, blocked, available, listening, toggle };
}
