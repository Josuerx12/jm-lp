"use client";

import { Button } from "@/components/painel/ui/button";

export default function PainelError({ reset }: { reset: () => void }) {
  return (
    <main className="grid min-h-[60vh] place-items-center p-6 text-center">
      <div>
        <h1 className="font-title text-2xl">Algo deu errado</h1>
        <p className="mt-2 mb-6 text-sm text-muted-foreground">
          Não foi possível carregar esta tela. Tente de novo em instantes.
        </p>
        <Button onClick={reset}>Tentar novamente</Button>
      </div>
    </main>
  );
}
