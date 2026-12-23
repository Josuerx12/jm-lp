import { ShellNav } from "@/components/painel/shell-nav";
import { requireUser } from "@/lib/auth/dal";

export default async function ShellLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { name, role } = await requireUser();
  return (
    <>
      <ShellNav user={{ name, role }} />
      <main className="px-4 py-6 sm:px-6 lg:ml-60 lg:px-10 lg:py-10">
        <div className="mx-auto max-w-6xl">{children}</div>
      </main>
    </>
  );
}
