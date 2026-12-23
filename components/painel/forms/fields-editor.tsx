"use client";

import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { useFieldArray, useFormContext, useWatch } from "react-hook-form";

import { Field, TextField } from "@/components/painel/field";
import { NativeSelect } from "@/components/painel/native-select";
import { Button } from "@/components/painel/ui/button";
import { Textarea } from "@/components/painel/ui/textarea";
import {
  type FieldType,
  fieldColumns,
  fieldTypes,
  hasColumn,
  hasOptions,
  keyFromLabel,
  MAX_FIELDS,
  newField,
} from "@/lib/forms/fields";
import type { FormInput } from "@/lib/schemas";

/** Editor da lista de campos; usa o `fields` do formulário em volta. */
export function FieldsEditor() {
  const { control, formState } = useFormContext<FormInput>();
  const { fields, append, remove, move } = useFieldArray({
    control,
    name: "fields",
  });
  const error =
    formState.errors.fields?.root?.message ?? formState.errors.fields?.message;

  return (
    <div className="grid gap-4">
      <ol className="grid gap-4">
        {fields.map((field, index) => (
          <li key={field.id} className="rounded-xl border bg-background p-4">
            <div className="mb-3 flex items-center gap-1">
              <span className="mr-auto text-sm text-muted-foreground">
                Campo {index + 1}
              </span>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                disabled={index === 0}
                aria-label={`Subir campo ${index + 1}`}
                onClick={() => move(index, index - 1)}
              >
                <ArrowUp aria-hidden="true" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                disabled={index === fields.length - 1}
                aria-label={`Descer campo ${index + 1}`}
                onClick={() => move(index, index + 1)}
              >
                <ArrowDown aria-hidden="true" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={`Remover campo ${index + 1}`}
                onClick={() => remove(index)}
              >
                <Trash2 aria-hidden="true" />
              </Button>
            </div>
            <FieldInputs index={index} />
          </li>
        ))}
      </ol>
      {error && (
        <p role="alert" className="text-sm text-warning">
          {error}
        </p>
      )}
      <Button
        type="button"
        variant="outline"
        className="justify-self-start"
        disabled={fields.length >= MAX_FIELDS}
        onClick={() => append(newField())}
      >
        <Plus aria-hidden="true" />
        Adicionar campo
      </Button>
    </div>
  );
}

function FieldInputs({ index }: { index: number }) {
  const { control, register, formState, getValues, setValue } =
    useFormContext<FormInput>();
  const type = useWatch({ control, name: `fields.${index}.type` });
  const errors = formState.errors.fields?.[index];
  const { range } = fieldTypes[type];
  const path = <T extends string>(name: T) =>
    `fields.${index}.${name}` as const;
  const id = (name: string) => `field-${index}-${name}`;

  const previousLabel = useWatch({ control, name: path("label") });
  const label = register(path("label"), {
    // O nome na API acompanha o rótulo enquanto ninguém o editar. Nomes já
    // salvos não mudam: a página da campanha depende deles.
    onChange: (event) => {
      const key = getValues(path("key"));
      const saved = formState.defaultValues?.fields?.some(
        (field) => key && field?.key === key,
      );
      if (!saved && key === keyFromLabel(previousLabel)) {
        setValue(path("key"), keyFromLabel(event.target.value));
      }
    },
  });

  return (
    <div className="grid items-start gap-4 sm:grid-cols-2">
      <TextField
        id={id("label")}
        label="Rótulo"
        placeholder="Ex.: Cargo que pretende disputar"
        autoComplete="off"
        error={errors?.label?.message}
        {...label}
      />
      <TextField
        id={id("key")}
        label="Nome na API"
        placeholder="Ex.: cargo"
        autoComplete="off"
        spellCheck={false}
        className="font-mono"
        error={errors?.key?.message}
        {...register(path("key"))}
      />
      <Field id={id("type")} label="Tipo">
        <NativeSelect id={id("type")} {...register(path("type"))}>
          {(Object.keys(fieldTypes) as FieldType[]).map((value) => (
            <option key={value} value={value}>
              {fieldTypes[value].label}
            </option>
          ))}
        </NativeSelect>
      </Field>
      {hasColumn(type) && (
        <Field
          id={id("column")}
          label="Mostrar no lead como"
          error={errors?.column?.message}
        >
          <NativeSelect id={id("column")} {...register(path("column"))}>
            <option value="">Resposta do formulário</option>
            {Object.entries(fieldColumns).map(([value, column]) => (
              <option key={value} value={value}>
                {column.label}
              </option>
            ))}
          </NativeSelect>
        </Field>
      )}
      {range && (
        <div className="grid grid-cols-2 items-start gap-4">
          <TextField
            id={id("min")}
            label={range === "length" ? "Mín. de letras" : "Valor mínimo"}
            inputMode="decimal"
            autoComplete="off"
            error={errors?.min?.message}
            {...register(path("min"))}
          />
          <TextField
            id={id("max")}
            label={range === "length" ? "Máx. de letras" : "Valor máximo"}
            inputMode="decimal"
            autoComplete="off"
            error={errors?.max?.message}
            {...register(path("max"))}
          />
        </div>
      )}
      {hasOptions(type) && (
        <div className="sm:col-span-2">
          <Field
            id={id("options")}
            label="Opções"
            error={errors?.options?.message}
            hint="Uma por linha. Se a página envia um valor diferente do texto, use valor = Texto."
          >
            <Textarea
              id={id("options")}
              className="min-h-28"
              placeholder={"vereador = Vereador\nprefeito = Prefeito ou vice"}
              {...register(path("options"))}
            />
          </Field>
        </div>
      )}
      <label className="flex items-center gap-2 self-center text-sm">
        <input
          type="checkbox"
          className="size-4 accent-primary"
          {...register(path("required"))}
        />
        {type === "consent"
          ? "Só aceitar o envio com o consentimento"
          : "Obrigatório"}
      </label>
      {type === "email" || type === "phone" ? (
        <p className="self-center text-xs text-muted-foreground">
          O primeiro campo deste tipo vira o contato do lead.
        </p>
      ) : null}
    </div>
  );
}
