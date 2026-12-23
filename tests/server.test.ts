import { describe, expect, it } from "vitest";

import { generateApiKey, hashApiKey, readBearerKey } from "@/lib/api-keys";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import { csvRow } from "@/lib/csv";
import { databaseConfig } from "@/lib/db-config";
import { backupSchema, parseOrigins } from "@/lib/schemas";

describe("chaves de API", () => {
  it("gera, lê e identifica pelo hash", () => {
    const { key, prefix, keyHash } = generateApiKey();
    expect(readBearerKey(`Bearer ${key}`)).toBe(key);
    expect(hashApiKey(key)).toBe(keyHash);
    expect(key.startsWith(prefix)).toBe(true);
    expect(generateApiKey().key).not.toBe(key);
  });

  it("recusa cabeçalhos malformados", () => {
    for (const header of [null, "", "Bearer x", "Basic jm_live_abc"]) {
      expect(readBearerKey(header)).toBeNull();
    }
  });
});

it("confere senhas", async () => {
  const stored = await hashPassword("uma senha boa");
  expect(await verifyPassword("uma senha boa", stored)).toBe(true);
  expect(await verifyPassword("outra senha", stored)).toBe(false);
  expect(await verifyPassword("x", "lixo")).toBe(false);
});

it("protege o CSV contra fórmulas e separadores", () => {
  expect(csvRow(["=1+1", "+55 21", 'a;"b"', null, "ok"])).toBe(
    `'=1+1;+55 21;"a;""b""";;ok\r\n`,
  );
});

it("normaliza origens", () => {
  expect(parseOrigins("https://a.com/pagina\nhttps://a.com, b.com")).toEqual({
    origins: ["https://a.com"],
    invalid: ["b.com"],
  });
});

it("aceita o backup do HTML original", () => {
  const backup = {
    folders: [
      {
        id: "x",
        name: "Cliente",
        scripts: [{ id: "y", title: "T", text: "Olá", updated: 1 }],
      },
    ],
  };
  expect(backupSchema.parse(backup).folders[0].scripts[0].text).toBe("Olá");
  expect(backupSchema.safeParse({ folders: [] }).success).toBe(false);
});

it("usa TLS fora da máquina local", () => {
  expect(databaseConfig("mysql://u:p%40@localhost/db", {})).toMatchObject({
    password: "p@",
    port: 3306,
  });
  expect(databaseConfig("mysql://u:p@localhost/db", {}).ssl).toBeUndefined();
  expect(databaseConfig("mysql://u:p@db.host.com/db", {}).ssl).toEqual({
    rejectUnauthorized: true,
  });
  const plain = { DATABASE_SSL: "off" };
  expect(databaseConfig("mysql://u:p@db.host.com/db", plain).ssl).toBe(
    undefined,
  );
});
