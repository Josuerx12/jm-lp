import type { Metadata } from "next";

import { PageHeader } from "@/components/painel/page-header";
import { Badge } from "@/components/painel/ui/badge";
import { CreateUserDialog, UserActions } from "@/components/painel/users";
import { requireAdmin } from "@/lib/auth/dal";
import { db } from "@/lib/db";

export const metadata: Metadata = { title: "Usuários" };

export default async function UsersPage() {
  const admin = await requireAdmin();
  const users = await db().user.findMany({
    orderBy: { createdAt: "asc" },
    select: { id: true, name: true, email: true, role: true, active: true },
  });

  return (
    <>
      <PageHeader
        title="Usuários"
        description="Editores usam o teleprompter e consultam leads. Administradores fazem tudo."
      >
        <CreateUserDialog />
      </PageHeader>
      <ul className="divide-y rounded-xl border bg-card">
        {users.map((user) => (
          <li
            key={user.id}
            className="flex flex-wrap items-center justify-between gap-3 p-4"
          >
            <div className="min-w-0">
              <p className="flex flex-wrap items-center gap-2 font-medium">
                {user.name}
                <Badge
                  variant={user.role === "ADMIN" ? "default" : "secondary"}
                >
                  {user.role === "ADMIN" ? "Administrador" : "Editor"}
                </Badge>
                {!user.active && <Badge variant="outline">Desativado</Badge>}
              </p>
              <p className="mt-0.5 text-sm break-all text-muted-foreground">
                {user.email}
              </p>
            </div>
            {user.id === admin.id ? (
              <span className="text-sm text-muted-foreground">Você</span>
            ) : (
              <UserActions user={user} />
            )}
          </li>
        ))}
      </ul>
    </>
  );
}
