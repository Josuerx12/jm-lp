"use client";

import { useState } from "react";

import { formatNumber, plural } from "@/lib/painel/format";

type Day = { day: string; count: number };

const shortDay = (day: string) => `${day.slice(8)}/${day.slice(5, 7)}`;

/** Topo do eixo: o próximo número redondo e par, para a metade ser inteira. */
function niceMax(value: number) {
  if (value <= 2) return 2;
  const power = 10 ** Math.floor(Math.log10(value));
  const step = [1, 2, 4, 6, 8, 10].find((n) => n * power >= value) ?? 10;
  return Math.ceil((step * power) / 2) * 2;
}

export function LeadsChart({ days }: { days: Day[] }) {
  const [active, setActive] = useState<number | null>(null);
  const max = niceMax(Math.max(...days.map(({ count }) => count)));
  const current = active === null ? null : days[active];

  return (
    <section className="min-w-0 rounded-xl border bg-card p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-semibold">Leads por dia</h2>
          <p className="text-sm text-muted-foreground">
            Últimos {days.length} dias
          </p>
        </div>
        <p aria-hidden="true" className="h-5 text-sm tabular-nums">
          {current &&
            `${shortDay(current.day)}: ${plural(current.count, "lead", "leads")}`}
        </p>
      </div>

      <div aria-hidden="true" className="mt-5 flex gap-3">
        <div className="flex h-44 flex-col justify-between text-right text-xs leading-none text-muted-foreground tabular-nums">
          {[max, max / 2, 0].map((tick) => (
            <span key={tick}>{formatNumber(tick)}</span>
          ))}
        </div>
        <div className="min-w-0 flex-1">
          <div className="relative h-44">
            {[0, 50, 100].map((top) => (
              <div
                key={top}
                className="absolute inset-x-0 border-t border-white/10"
                style={{ top: `${top}%` }}
              />
            ))}
            <div
              className="absolute inset-0 flex"
              onPointerLeave={() => setActive(null)}
            >
              {days.map(({ day, count }, i) => (
                <div
                  key={day}
                  className="flex h-full flex-1 items-end px-px"
                  onPointerEnter={() => setActive(i)}
                  onPointerDown={() => setActive(i)}
                >
                  <div
                    className="mx-auto w-full max-w-5 rounded-t bg-primary transition-opacity"
                    style={{
                      height: `${(count / max) * 100}%`,
                      opacity: active === null || active === i ? 1 : 0.4,
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="mt-2 flex justify-between text-xs text-muted-foreground tabular-nums">
            {[0, Math.floor(days.length / 2), days.length - 1].map((i) => (
              <span key={i}>{shortDay(days[i].day)}</span>
            ))}
          </div>
        </div>
      </div>

      <details className="mt-4 text-sm">
        <summary className="cursor-pointer text-muted-foreground hover:text-foreground">
          Ver em tabela
        </summary>
        <table className="mt-3 w-full max-w-xs tabular-nums">
          <thead>
            <tr className="text-left text-muted-foreground">
              <th className="py-1 font-medium">Dia</th>
              <th className="py-1 text-right font-medium">Leads</th>
            </tr>
          </thead>
          <tbody>
            {days
              .filter(({ count }) => count > 0)
              .map(({ day, count }) => (
                <tr key={day} className="border-t">
                  <td className="py-1">{shortDay(day)}</td>
                  <td className="py-1 text-right">{formatNumber(count)}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </details>
    </section>
  );
}
