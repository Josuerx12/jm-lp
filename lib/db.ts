import "server-only";

import { PrismaMariaDb } from "@prisma/adapter-mariadb";

import { databaseConfig } from "@/lib/db-config";
import { PrismaClient } from "@/lib/generated/prisma/client";

const createClient = () =>
  new PrismaClient({ adapter: new PrismaMariaDb(databaseConfig()) });

const store = globalThis as unknown as {
  prisma?: ReturnType<typeof createClient>;
};

/**
 * Criado no primeiro uso, para o build não exigir banco. Guardado no
 * globalThis para o hot reload não abrir um pool novo a cada alteração.
 */
export function db() {
  store.prisma ??= createClient();
  return store.prisma;
}
