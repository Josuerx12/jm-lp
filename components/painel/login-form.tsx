"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle } from "lucide-react";
import { signIn } from "next-auth/react";
import { useForm } from "react-hook-form";

import { TextField } from "@/components/painel/field";
import { Button } from "@/components/painel/ui/button";
import { loginSchema } from "@/lib/schemas";

const messages: Record<string, string> = {
  CredentialsSignin: "E-mail ou senha incorretos.",
  MUITAS_TENTATIVAS: "Muitas tentativas. Aguarde 15 minutos.",
};

export function LoginForm({ destination }: { destination: string }) {
  const { register, handleSubmit, setError, formState } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });
  const { errors, isSubmitting, isSubmitSuccessful } = formState;
  const busy = isSubmitting || isSubmitSuccessful;

  const submit = handleSubmit(async (data) => {
    const fallback = "Não foi possível entrar agora. Tente novamente.";
    try {
      const result = await signIn("credentials", { ...data, redirect: false });
      if (!result?.ok || result.error) {
        setError("root", {
          message: messages[result?.error ?? ""] ?? fallback,
        });
        return;
      }
      // Navegação completa: garante que a próxima página já leve o cookie.
      window.location.assign(destination);
    } catch {
      setError("root", { message: fallback });
    }
  });

  return (
    <form onSubmit={submit} method="post" noValidate className="grid gap-4">
      <TextField
        id="email"
        label="E-mail"
        type="email"
        autoComplete="username"
        error={errors.email?.message}
        {...register("email")}
      />
      <TextField
        id="password"
        label="Senha"
        type="password"
        autoComplete="current-password"
        error={errors.password?.message}
        {...register("password")}
      />
      {errors.root && (
        <p role="alert" className="text-sm text-warning">
          {errors.root.message}
        </p>
      )}
      <Button type="submit" size="lg" disabled={busy} className="mt-2">
        {busy && <LoaderCircle className="animate-spin" aria-hidden="true" />}
        Entrar
      </Button>
    </form>
  );
}
