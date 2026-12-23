import Link from "next/link";

import { Button } from "@/components/painel/ui/button";

export default function PainelNotFound() {
  return (
    <main className="grid min-h-[60vh] place-items-center p-6 text-center">
      <div>
        <h1 className="font-title text-2xl">Não encontrado</h1>
        <p className="mt-2 mb-6 text-sm text-muted-foreground">
          Este item não existe ou foi excluído.
        </p>
        <Button asChild>
          <Link href="/painel">Voltar ao painel</Link>
        </Button>
      </div>
    </main>
  );
}
