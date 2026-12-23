import "dotenv/config";

import { stdin, stdout } from "node:process";
import { createInterface } from "node:readline/promises";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { createConnection } from "mariadb";

import { hashPassword } from "../lib/auth/password";
import { databaseConfig, isLocalDatabase } from "../lib/db-config";
import { PrismaClient } from "../lib/generated/prisma/client";
import { createUserSchema } from "../lib/schemas";

/** Acesso só para desenvolvimento: recusado fora do banco local. */
const TEST_USER = {
  name: "Usuário de Teste",
  email: "teste@painel.local",
  password: "painel-teste-local",
  role: "ADMIN",
};

/**
 * Testa a conexão antes de perguntar os dados. O pool esconde o motivo da
 * falha; a conexão direta mostra.
 */
async function checkConnection() {
  const { host, port, user, password, database, ssl, allowPublicKeyRetrieval } =
    databaseConfig();
  try {
    const connection = await createConnection({
      host,
      port,
      user,
      password,
      database,
      ssl,
      allowPublicKeyRetrieval,
      connectTimeout: 10_000,
    });
    await connection.end();
  } catch (error) {
    const { code, sqlMessage, message } = error as Error & {
      code?: string;
      sqlMessage?: string;
    };
    const reason =
      code === "ER_SERVER_SSL_DISABLED"
        ? "O servidor MySQL está com TLS desligado, e o painel só conecta com criptografia fora da máquina local. Ative o TLS no servidor, use o banco local ou veja DATABASE_SSL no .env.example."
        : (sqlMessage ?? message);
    throw new Error(`Sem conexão com o banco em ${host}:${port}.\n${reason}`);
  }
}

/** Lê NEW_USER_* do ambiente e pergunta no terminal o que faltar. */
async function readUser() {
  const env = process.env;
  const ask = createInterface({ input: stdin, output: stdout });
  try {
    const name = env.NEW_USER_NAME ?? (await ask.question("Nome: "));
    const email = env.NEW_USER_EMAIL ?? (await ask.question("E-mail: "));
    const role =
      env.NEW_USER_ROLE ??
      (await ask.question("Acesso, ADMIN ou EDITOR (Enter = ADMIN): "));
    const password =
      env.NEW_USER_PASSWORD ??
      (await ask.question("Senha (mínimo 10 caracteres, visível): "));
    return {
      name,
      email,
      password,
      role: role.trim().toUpperCase() || "ADMIN",
    };
  } finally {
    ask.close();
  }
}

async function main() {
  const isTest = process.argv.includes("--teste");
  if (isTest && !isLocalDatabase()) {
    throw new Error("O usuário de teste só pode ser criado no banco local.");
  }

  await checkConnection();

  const parsed = createUserSchema.safeParse(
    isTest ? TEST_USER : await readUser(),
  );
  if (!parsed.success) {
    const fields = parsed.error.issues.map(
      (issue) => `${issue.path.join(".")}: ${issue.message}`,
    );
    throw new Error(fields.join("\n"));
  }

  const { password, ...data } = parsed.data;
  const prisma = new PrismaClient({
    adapter: new PrismaMariaDb(databaseConfig()),
  });
  try {
    const exists = await prisma.user.findUnique({
      where: { email: data.email },
    });
    if (exists && !isTest) {
      throw new Error("Já existe um usuário com este e-mail.");
    }
    const passwordHash = await hashPassword(password);
    // O de teste é restaurado, para o comando sempre devolver um acesso válido.
    await prisma.user.upsert({
      where: { email: data.email },
      create: { ...data, passwordHash },
      update: { ...data, passwordHash, active: true },
    });
    console.log(`Usuário criado: ${data.email} (${data.role})`);
    if (isTest) console.log(`Senha: ${password}`);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error: Error) => {
  console.error(error.message);
  process.exitCode = 1;
});
