import type { Metadata } from "next";

import { PageHeader } from "@/components/painel/page-header";
import { PasswordForm } from "@/components/painel/password-form";
import { requireUser } from "@/lib/auth/dal";

export const metadata: Metadata = { title: "Minha conta" };

export default async function AccountPage() {
  const user = await requireUser();
  return (
    <>
      <PageHeader
        title="Minha conta"
        description={`${user.name} · ${user.email}`}
      />
      <section className="max-w-md rounded-xl border bg-card p-5">
        <h2 className="font-semibold">Trocar senha</h2>
        <p className="mt-1 mb-4 text-sm text-muted-foreground">
          Você sairá de todos os aparelhos e entrará com a nova senha.
        </p>
        <PasswordForm />
      </section>
    </>
  );
}
