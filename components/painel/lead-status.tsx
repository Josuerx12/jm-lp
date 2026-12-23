import { CircleCheck, CircleDot, CircleX, MessageCircle } from "lucide-react";

import { Badge } from "@/components/painel/ui/badge";

export const leadStatuses = {
  NEW: { label: "Novo", icon: CircleDot, variant: "default" },
  CONTACTED: {
    label: "Contatado",
    icon: MessageCircle,
    variant: "secondary",
  },
  QUALIFIED: { label: "Qualificado", icon: CircleCheck, variant: "secondary" },
  DISCARDED: { label: "Descartado", icon: CircleX, variant: "outline" },
} as const;

export type LeadStatusKey = keyof typeof leadStatuses;

export function LeadStatusBadge({ status }: { status: LeadStatusKey }) {
  const { label, icon: Icon, variant } = leadStatuses[status];
  return (
    <Badge variant={variant}>
      <Icon aria-hidden="true" />
      {label}
    </Badge>
  );
}

/** Nem todo formulário pede nome: cai para o contato. */
export const leadTitle = (lead: {
  name: string | null;
  email: string | null;
  phone: string | null;
}) => lead.name ?? lead.email ?? lead.phone ?? "Sem nome";
