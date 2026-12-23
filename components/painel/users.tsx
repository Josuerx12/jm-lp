"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { UserPlus } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { ConfirmButton } from "@/components/painel/confirm-button";
import { Field, TextField } from "@/components/painel/field";
import { NativeSelect } from "@/components/painel/native-select";
import { Button } from "@/components/painel/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/painel/ui/dialog";
import { useAction } from "@/components/painel/use-action";
import {
  createUser,
  resetPassword,
  setUserActive,
  setUserRole,
} from "@/lib/painel/actions/users";
import { createUserSchema, resetPasswordSchema } from "@/lib/schemas";

const PASSWORD_HINT =
  "Mínimo de 10 caracteres. Envie à pessoa por um canal seguro.";

export function CreateUserDialog() {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <UserPlus aria-hidden="true" />
          Novo usuário
        </Button>
      </DialogTrigger>
      <DialogContent aria-describedby={undefined}>
        <DialogHeader>
          <DialogTitle>Novo usuário</DialogTitle>
        </DialogHeader>
        <CreateUserForm onDone={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}

function CreateUserForm({ onDone }: { onDone: () => void }) {
  const { pending, run } = useAction();
  const { register, handleSubmit, formState } = useForm({
    resolver: zodResolver(createUserSchema),
    defaultValues: {
      name: "",
      email: "",
      role: "EDITOR" as "EDITOR" | "ADMIN",
      password: "",
    },
  });
  const { errors } = formState;
  return (
    <form
      noValidate
      className="grid gap-4"
      onSubmit={handleSubmit((data) =>
        run(() => createUser(data), {
          success: "Usuário criado.",
          onSuccess: onDone,
        }),
      )}
    >
      <TextField
        id="user-name"
        label="Nome"
        autoComplete="off"
        error={errors.name?.message}
        {...register("name")}
      />
      <TextField
        id="user-email"
        label="E-mail"
        type="email"
        autoComplete="off"
        error={errors.email?.message}
        {...register("email")}
      />
      <Field id="user-role" label="Acesso">
        <NativeSelect id="user-role" {...register("role")}>
          <option value="EDITOR">Editor</option>
          <option value="ADMIN">Administrador</option>
        </NativeSelect>
      </Field>
      <TextField
        id="user-password"
        label="Senha inicial"
        type="password"
        autoComplete="new-password"
        hint={PASSWORD_HINT}
        error={errors.password?.message}
        {...register("password")}
      />
      <Button type="submit" disabled={pending} className="justify-self-end">
        Criar usuário
      </Button>
    </form>
  );
}

type User = {
  id: string;
  name: string;
  role: "ADMIN" | "EDITOR";
  active: boolean;
};

export function UserActions({ user }: { user: User }) {
  const { pending, run } = useAction();
  const nextRole = user.role === "ADMIN" ? "EDITOR" : "ADMIN";
  return (
    <div className="flex flex-wrap gap-2">
      <ConfirmButton
        variant="outline"
        size="sm"
        disabled={pending}
        title={`Mudar o acesso de ${user.name}?`}
        description={
          nextRole === "ADMIN"
            ? "Como administrador, terá acesso a tudo, inclusive chaves de API e usuários."
            : "Como editor, usará só o teleprompter e a consulta de leads."
        }
        confirmLabel="Mudar acesso"
        onConfirm={() =>
          run(() => setUserRole(user.id, nextRole), {
            success: "Acesso alterado.",
          })
        }
      >
        {nextRole === "ADMIN" ? "Tornar administrador" : "Tornar editor"}
      </ConfirmButton>
      <ResetPasswordDialog user={user} />
      {user.active ? (
        <ConfirmButton
          variant="outline"
          size="sm"
          disabled={pending}
          title={`Desativar ${user.name}?`}
          description="A pessoa perde o acesso imediatamente. Você pode reativar depois."
          confirmLabel="Desativar"
          onConfirm={() =>
            run(() => setUserActive(user.id, false), {
              success: "Usuário desativado.",
            })
          }
        >
          Desativar
        </ConfirmButton>
      ) : (
        <Button
          variant="outline"
          size="sm"
          disabled={pending}
          onClick={() =>
            run(() => setUserActive(user.id, true), {
              success: "Usuário reativado.",
            })
          }
        >
          Reativar
        </Button>
      )}
    </div>
  );
}

function ResetPasswordDialog({ user }: { user: User }) {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          Redefinir senha
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Redefinir senha de {user.name}</DialogTitle>
          <DialogDescription>
            As sessões abertas dessa pessoa serão encerradas.
          </DialogDescription>
        </DialogHeader>
        <ResetPasswordForm id={user.id} onDone={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}

function ResetPasswordForm({ id, onDone }: { id: string; onDone: () => void }) {
  const { pending, run } = useAction();
  const { register, handleSubmit, formState } = useForm({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: "" },
  });
  return (
    <form
      noValidate
      className="grid gap-4"
      onSubmit={handleSubmit((data) =>
        run(() => resetPassword(id, data), {
          success: "Senha redefinida.",
          onSuccess: onDone,
        }),
      )}
    >
      <TextField
        id="reset-password"
        label="Nova senha"
        type="password"
        autoComplete="new-password"
        hint={PASSWORD_HINT}
        error={formState.errors.password?.message}
        {...register("password")}
      />
      <Button type="submit" disabled={pending} className="justify-self-end">
        Redefinir senha
      </Button>
    </form>
  );
}
