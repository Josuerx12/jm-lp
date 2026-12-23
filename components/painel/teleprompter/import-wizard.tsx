"use client";

import { FileUp, LoaderCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/painel/ui/button";
import { Checkbox } from "@/components/painel/ui/checkbox";
import { Input } from "@/components/painel/ui/input";
import { Label } from "@/components/painel/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/painel/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/painel/ui/select";
import { useAction } from "@/components/painel/use-action";
import { importScripts } from "@/lib/painel/actions/teleprompter";
import { plural } from "@/lib/painel/format";
import { readDocument } from "@/lib/teleprompter/read-document";
import { splitScripts } from "@/lib/teleprompter/split-scripts";

type Item = { id: number; selected: boolean; title: string; text: string };

const withoutExtension = (name: string) =>
  name.replace(/\.[A-Za-z0-9]{1,6}$/, "") || name;

export function ImportWizard({
  folders,
}: {
  folders: { id: string; name: string }[];
}) {
  const router = useRouter();
  const { pending, run } = useAction();
  const [items, setItems] = useState<Item[]>([]);
  const [reading, setReading] = useState(false);
  const [failed, setFailed] = useState(false);
  const [destination, setDestination] = useState<"new" | "existing">("new");
  const [newFolder, setNewFolder] = useState("");
  const [folderId, setFolderId] = useState("");

  const selected = items.filter((item) => item.selected);
  const update = (id: number, change: Partial<Item>) =>
    setItems((all) =>
      all.map((item) => (item.id === id ? { ...item, ...change } : item)),
    );

  const read = async (file: File) => {
    setReading(true);
    setFailed(false);
    setItems([]);
    try {
      const scripts = splitScripts(await readDocument(file));
      if (!scripts.length) throw new Error("Arquivo sem texto.");
      setItems(scripts.map((s, id) => ({ id, selected: true, ...s })));
      setNewFolder(withoutExtension(file.name).slice(0, 120));
    } catch (error) {
      console.error(error);
      setFailed(true);
    } finally {
      setReading(false);
    }
  };

  const submit = () => {
    const scripts = selected.map(({ title, text }) => ({ title, text }));
    if (new Blob([JSON.stringify(scripts)]).size > 3_800_000) {
      toast.error("Texto grande demais. Importe em partes.");
      return;
    }
    run(
      () =>
        importScripts({
          destination: destination === "new" ? { newFolder } : { folderId },
          scripts,
        }),
      {
        success: "Roteiros importados.",
        onSuccess: (data) =>
          router.push(`/painel/teleprompter/${data.folderId}`),
      },
    );
  };

  return (
    <div className="grid max-w-4xl gap-6">
      <label className="flex cursor-pointer flex-col items-center gap-3 rounded-xl border border-dashed px-6 py-10 text-center text-sm text-muted-foreground transition-colors focus-within:border-primary hover:border-primary/60">
        {reading ? (
          <LoaderCircle className="size-6 animate-spin" aria-hidden="true" />
        ) : (
          <FileUp className="size-6 text-primary" aria-hidden="true" />
        )}
        {reading ? "Lendo o arquivo…" : "Clique para escolher o arquivo"}
        <input
          type="file"
          accept=".pdf,.docx,.doc,.txt,.md"
          disabled={reading || pending}
          className="sr-only"
          onChange={(event) => {
            const file = event.target.files?.[0];
            event.target.value = "";
            if (file) read(file);
          }}
        />
      </label>

      {failed && (
        <p role="alert" className="text-sm text-warning">
          Não consegui ler o texto deste arquivo. Se for um PDF digitalizado
          (imagem) ou um .doc antigo, salve como .docx ou .txt e importe de
          novo.
        </p>
      )}

      {items.length > 0 && (
        <>
          <div>
            <h2 className="font-title text-lg">
              {plural(
                items.length,
                "roteiro encontrado",
                "roteiros encontrados",
              )}
            </h2>
            <p className="text-sm text-muted-foreground">
              Ajuste os títulos ou desmarque o que não deve entrar.
            </p>
          </div>
          <ul className="grid gap-3">
            {items.map((item) => (
              <li
                key={item.id}
                className="flex items-start gap-3 rounded-xl border bg-card p-4"
              >
                <Checkbox
                  checked={item.selected}
                  onCheckedChange={(value) =>
                    update(item.id, { selected: value === true })
                  }
                  aria-label={`Importar ${item.title}`}
                  className="mt-2.5"
                />
                <div className="min-w-0 flex-1">
                  <Input
                    value={item.title}
                    maxLength={160}
                    onChange={(event) =>
                      update(item.id, { title: event.target.value })
                    }
                    aria-label="Título do roteiro"
                  />
                  <p className="mt-2 line-clamp-2 text-xs text-muted-foreground">
                    {plural(
                      item.text.split(/\s+/).length,
                      "palavra",
                      "palavras",
                    )}{" "}
                    · {item.text.slice(0, 200)}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="grid gap-4 rounded-xl border bg-card p-5">
            <h2 className="font-semibold">Onde importar?</h2>
            <RadioGroup
              value={destination}
              onValueChange={(value) =>
                setDestination(value === "existing" ? "existing" : "new")
              }
            >
              <div className="flex items-center gap-2">
                <RadioGroupItem value="new" id="dest-new" />
                <Label htmlFor="dest-new">Criar uma pasta</Label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem
                  value="existing"
                  id="dest-existing"
                  disabled={!folders.length}
                />
                <Label htmlFor="dest-existing">Usar uma pasta já criada</Label>
              </div>
            </RadioGroup>
            {destination === "new" ? (
              <Input
                value={newFolder}
                maxLength={120}
                onChange={(event) => setNewFolder(event.target.value)}
                aria-label="Nome da nova pasta"
              />
            ) : (
              <Select value={folderId} onValueChange={setFolderId}>
                <SelectTrigger aria-label="Pasta" className="w-full">
                  <SelectValue placeholder="Escolha a pasta" />
                </SelectTrigger>
                <SelectContent>
                  {folders.map((folder) => (
                    <SelectItem key={folder.id} value={folder.id}>
                      {folder.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
            <Button
              className="justify-self-end"
              onClick={submit}
              disabled={
                pending ||
                !selected.length ||
                (destination === "new" ? !newFolder.trim() : !folderId)
              }
            >
              Importar {plural(selected.length, "roteiro", "roteiros")}
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
