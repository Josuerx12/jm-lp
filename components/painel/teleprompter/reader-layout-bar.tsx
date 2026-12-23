"use client";

import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  Minus,
  Plus,
} from "lucide-react";

import { Button } from "@/components/painel/ui/button";
import {
  DEFAULTS,
  LIMITS,
  type ReaderSettings,
} from "@/lib/teleprompter/use-reader-settings";

type Props = {
  settings: ReaderSettings;
  update: (change: Partial<ReaderSettings>) => void;
};

const alignments = [
  { value: "left", label: "Esquerda", icon: AlignLeft },
  { value: "center", label: "Centro", icon: AlignCenter },
  { value: "right", label: "Direita", icon: AlignRight },
  { value: "justify", label: "Justificado", icon: AlignJustify },
] as const;

const margins = [
  { key: "marginLeft", label: "Margem esquerda" },
  { key: "marginRight", label: "Margem direita" },
] as const;

const STEP = 2;

export function ReaderLayoutBar({ settings, update }: Props) {
  return (
    <div className="flex shrink-0 flex-wrap items-center gap-x-6 gap-y-2 border-b bg-[#0b0b0b] px-3 py-2 text-xs text-muted-foreground">
      <div className="flex gap-1">
        {alignments.map(({ value, label, icon: Icon }) => (
          <Button
            key={value}
            size="icon"
            variant={settings.align === value ? "default" : "secondary"}
            aria-pressed={settings.align === value}
            aria-label={`Alinhamento: ${label}`}
            title={label}
            onClick={() => update({ align: value })}
          >
            <Icon aria-hidden="true" />
          </Button>
        ))}
      </div>
      {margins.map(({ key, label }) => (
        <div key={key} className="flex items-center gap-1.5">
          {label}
          <Button
            size="icon"
            variant="secondary"
            aria-label={`Diminuir ${label.toLowerCase()}`}
            onClick={() =>
              update({
                [key]: Math.max(LIMITS.margin.min, settings[key] - STEP),
              })
            }
          >
            <Minus aria-hidden="true" />
          </Button>
          <span className="w-9 text-center text-foreground tabular-nums">
            {settings[key]}%
          </span>
          <Button
            size="icon"
            variant="secondary"
            aria-label={`Aumentar ${label.toLowerCase()}`}
            onClick={() =>
              update({
                [key]: Math.min(LIMITS.margin.max, settings[key] + STEP),
              })
            }
          >
            <Plus aria-hidden="true" />
          </Button>
        </div>
      ))}
      <Button
        size="sm"
        variant="ghost"
        onClick={() =>
          update({
            align: DEFAULTS.align,
            marginLeft: DEFAULTS.marginLeft,
            marginRight: DEFAULTS.marginRight,
          })
        }
      >
        Restaurar
      </Button>
    </div>
  );
}
