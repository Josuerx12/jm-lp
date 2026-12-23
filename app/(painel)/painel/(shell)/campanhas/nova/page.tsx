import type { Metadata } from "next";

import { NewCampaignForm } from "@/components/painel/forms/form-editor";
import { PageHeader } from "@/components/painel/page-header";
import { requireAdmin } from "@/lib/auth/dal";

export const metadata: Metadata = { title: "Nova campanha" };

export default async function NewCampaignPage() {
  await requireAdmin();
  return (
    <>
      <PageHeader
        title="Nova campanha"
        description="Defina os campos do primeiro formulário. Você pode criar outros depois."
        back={{ href: "/painel/campanhas", label: "Campanhas" }}
      />
      <NewCampaignForm />
    </>
  );
}
