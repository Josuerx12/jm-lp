"use client";

import { useEffect } from "react";

/**
 * Marca com .is-visible os elementos [data-reveal] quando entram na tela
 * (uma vez só). Os efeitos ficam em app/(site)/globals.css. O texto continua no HTML
 * desde o servidor, então não afeta o SEO.
 */
const RevealObserver = () => {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(
      "[data-reveal]:not(.is-visible)",
    );

    if (
      !("IntersectionObserver" in window) ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      for (const el of elements) el.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      },
      // Dispara quando o elemento passa de 10% da base da tela. threshold 0
      // porque o Chrome desconta o clip-path do próprio alvo (data-reveal="image"
      // começa todo recortado e nunca atingiria uma razão maior que 0).
      { rootMargin: "0px 0px -10% 0px", threshold: 0 },
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return null;
};

export default RevealObserver;
