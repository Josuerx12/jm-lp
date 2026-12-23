"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { signOut } from "next-auth/react";
import { useForm } from "react-hook-form";

import { TextField } from "@/components/painel/field";
import { Button } from "@/components/painel/ui/button";
import { useAction } from "@/components/painel/use-action";
import { changeOwnPassword } from "@/lib/painel/actions/users";
import { changePasswordSchema } from "@/lib/schemas";

export function PasswordForm() {
  const { pending, run } = useAction();
  const { register, handleSubmit, formState } = useForm({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: { current: "", password: "", confirm: "" },
  });
  const { errors } = formState;
  return (
    <form
      noValidate
      className="grid gap-4"
      onSubmit={handleSubmit((data) =>
        run(() => changeOwnPassword(data), {
          onSuccess: () => signOut({ callbackUrl: "/login?senha=alterada" }),
        }),
      )}
    >
      <TextField
        id="current"
        label="Senha atual"
        type="password"
        autoComplete="current-password"
        error={errors.current?.message}
        {...register("current")}
      />
      <TextField
        id="password"
        label="Nova senha"
        type="password"
        autoComplete="new-password"
        hint="Mínimo de 10 caracteres."
        error={errors.password?.message}
        {...register("password")}
      />
      <TextField
        id="confirm"
        label="Repita a nova senha"
        type="password"
        autoComplete="new-password"
        error={errors.confirm?.message}
        {...register("confirm")}
      />
      <Button type="submit" disabled={pending} className="justify-self-end">
        Trocar senha
      </Button>
    </form>
  );
}
