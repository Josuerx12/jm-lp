import type { ComponentProps, ReactNode } from "react";

import { Input } from "@/components/painel/ui/input";
import { Label } from "@/components/painel/ui/label";

type FieldProps = {
  id: string;
  label: string;
  error?: string;
  hint?: ReactNode;
  children: ReactNode;
};

/** Rótulo, controle, dica e erro. O controle deve usar o mesmo `id`. */
export function Field({ id, label, error, hint, children }: FieldProps) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {hint && !error && (
        <p className="text-xs text-muted-foreground">{hint}</p>
      )}
      {error && (
        <p id={`${id}-erro`} role="alert" className="text-xs text-warning">
          {error}
        </p>
      )}
    </div>
  );
}

export function TextField({
  id,
  label,
  error,
  hint,
  ...input
}: Omit<FieldProps, "children"> & ComponentProps<"input">) {
  return (
    <Field id={id} label={label} error={error} hint={hint}>
      <Input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-erro` : undefined}
        {...input}
      />
    </Field>
  );
}
