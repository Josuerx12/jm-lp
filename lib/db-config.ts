import type { PoolConfig } from "mariadb";

const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "::1", "mysql"]);

export const isLocalDatabase = (rawUrl = process.env.DATABASE_URL) =>
  Boolean(rawUrl) && LOCAL_HOSTS.has(new URL(rawUrl ?? "").hostname);

/**
 * Traduz a DATABASE_URL para o driver. O pool é pequeno porque na Vercel cada
 * instância abre o seu. Fora da máquina local a conexão sempre usa TLS;
 * `?sslaccept=accept_invalid_certs` desliga só a verificação do certificado.
 * DATABASE_SSL="off" desliga a criptografia: senha e leads ficam expostos na
 * rede. Existe para servidores sem TLS; remova assim que ele for ativado.
 */
export function databaseConfig(
  rawUrl = process.env.DATABASE_URL,
  env: Record<string, string | undefined> = process.env,
): PoolConfig {
  if (!rawUrl) throw new Error("DATABASE_URL não configurada.");
  const url = new URL(rawUrl);
  const plain = isLocalDatabase(rawUrl) || env.DATABASE_SSL === "off";

  return {
    host: url.hostname,
    port: url.port ? Number(url.port) : 3306,
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: decodeURIComponent(url.pathname.slice(1)),
    connectionLimit: Number(env.DATABASE_POOL_SIZE) || 3,
    connectTimeout: 10_000,
    ...(plain
      ? { allowPublicKeyRetrieval: true }
      : {
          ssl: {
            rejectUnauthorized:
              url.searchParams.get("sslaccept") !== "accept_invalid_certs",
            ...(env.DATABASE_SSL_CA ? { ca: env.DATABASE_SSL_CA } : {}),
          },
        }),
  };
}
