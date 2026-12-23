import { requireUser } from "@/lib/auth/dal";
import { db } from "@/lib/db";
import { toIsoDay } from "@/lib/painel/format";

/** Mesmo formato do HTML original, para servir nos dois sentidos. */
export async function GET() {
  await requireUser();
  const folders = await db().scriptFolder.findMany({
    orderBy: { createdAt: "asc" },
    include: { scripts: { orderBy: { createdAt: "asc" } } },
  });
  const data = {
    folders: folders.map((folder) => ({
      id: folder.id,
      name: folder.name,
      scripts: folder.scripts.map((script) => ({
        id: script.id,
        title: script.title,
        text: script.text,
        updated: script.updatedAt.getTime(),
      })),
    })),
  };
  return new Response(JSON.stringify(data, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": `attachment; filename="roteiros-${toIsoDay(new Date())}.json"`,
      "Cache-Control": "no-store",
    },
  });
}
