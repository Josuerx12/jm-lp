const TIME_ZONE = "America/Sao_Paulo";

const date = new Intl.DateTimeFormat("pt-BR", {
  timeZone: TIME_ZONE,
  dateStyle: "short",
});
const dateTime = new Intl.DateTimeFormat("pt-BR", {
  timeZone: TIME_ZONE,
  dateStyle: "short",
  timeStyle: "short",
});
const isoDay = new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE });

export const formatDate = (value: Date) => date.format(value);
export const formatDateTime = (value: Date) => dateTime.format(value);
export const formatNumber = (value: number) => value.toLocaleString("pt-BR");

/** Dia no Brasil, como `2026-01-31`. */
export const toIsoDay = (value: Date) => isoDay.format(value);

/** Meia-noite no Brasil (UTC-3 o ano todo desde 2019). */
export const startOfDay = (day: string) => new Date(`${day}T00:00:00-03:00`);

export const plural = (count: number, one: string, many: string) =>
  `${formatNumber(count)} ${count === 1 ? one : many}`;

/**
 * Endereço que as campanhas chamam. Vem de NEXTAUTH_URL, a URL final do site:
 * no redirecionamento de sem www para www o cabeçalho Authorization se perde.
 */
export const apiEndpoint = () =>
  new URL(
    "/api/v1/leads",
    process.env.NEXTAUTH_URL ?? "https://www.jonatasmanhaes.com.br",
  ).href;
