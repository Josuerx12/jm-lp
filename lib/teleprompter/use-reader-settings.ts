"use client";

import { useEffect, useState } from "react";
import { z } from "zod";

const KEY = "jm_teleprompter";

export const LIMITS = {
  fontSize: { min: 20, max: 120 },
  margin: { min: 0, max: 40 },
} as const;

const margin = z.number().min(LIMITS.margin.min).max(LIMITS.margin.max);

const settingsSchema = z.object({
  align: z.enum(["left", "center", "right", "justify"]),
  marginLeft: margin,
  marginRight: margin,
  fontSize: z.number().min(LIMITS.fontSize.min).max(LIMITS.fontSize.max),
  mirrorH: z.boolean(),
  mirrorV: z.boolean(),
});

export type ReaderSettings = z.infer<typeof settingsSchema>;

export const DEFAULTS: ReaderSettings = {
  align: "left",
  marginLeft: 6,
  marginRight: 6,
  fontSize: 44,
  mirrorH: false,
  mirrorV: false,
};

/** Preferências de leitura, guardadas em cada aparelho. */
export function useReaderSettings() {
  const [settings, setSettings] = useState(DEFAULTS);

  useEffect(() => {
    try {
      const saved = settingsSchema.safeParse(
        JSON.parse(localStorage.getItem(KEY) ?? "null"),
      );
      if (saved.success) setSettings(saved.data);
    } catch {
      // Armazenamento bloqueado ou inválido: usa o padrão.
    }
  }, []);

  const update = (change: Partial<ReaderSettings>) => {
    const next = { ...settings, ...change };
    setSettings(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      // Sem armazenamento, vale só para esta leitura.
    }
  };

  return { settings, update };
}
