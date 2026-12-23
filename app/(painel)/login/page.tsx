import type { Metadata } from "next";
import Image from "next/image";
import { redirect } from "next/navigation";

import { LoginForm } from "@/components/painel/login-form";
import { getCurrentUser } from "@/lib/auth/dal";

export const metadata: Metadata = { title: "Entrar" };

/** Só caminhos do próprio painel, para o link não levar a outro site. */
const safeDestination = (value: unknown) =>
  typeof value === "string" && /^\/painel(?:[/?]|$)/.test(value)
    ? value
    : "/painel";

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const { de, senha } = await searchParams;
  const destination = safeDestination(de);
  if (await getCurrentUser()) redirect(destination);

  return (
    <main className="grid min-h-dvh place-items-center bg-[radial-gradient(circle_at_50%_0%,rgb(215_255_56/0.12)_0%,transparent_55%)] px-4 py-10">
      <div className="w-full max-w-sm">
        <Image
          src="/images/logo.png"
          alt="Jônatas Manhães"
          width={1658}
          height={878}
          sizes="200px"
          priority
          className="mx-auto mb-8 h-20 w-auto"
        />
        <div className="rounded-tr-3xl rounded-bl-3xl border bg-card p-6 sm:p-8">
          <h1 className="font-title text-2xl">Entrar no painel</h1>
          <p className="mt-1 mb-6 text-sm text-muted-foreground">
            {senha === "alterada"
              ? "Senha alterada. Entre com a nova senha."
              : "Acesso restrito à equipe."}
          </p>
          <LoginForm destination={destination} />
        </div>
      </div>
    </main>
  );
}
