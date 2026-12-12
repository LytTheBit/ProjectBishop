import type { Metadata } from "next";
import NoteShell from "@/components/NoteShell";
import GraphView from "@/components/GraphView";
import { getViewer } from "@/lib/auth/viewer";
import { getVault } from "@/lib/content/vault";
import { buildGraph } from "@/lib/graph/build";

export const metadata: Metadata = { title: "Grafo delle pagine" };
export const dynamic = "force-dynamic";

export default async function GraphPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const viewer = await getViewer();
  const vault = await getVault(viewer.role);
  const graph = buildGraph(vault);

  // ?pagina=<slug> opens the graph around one page (the "local graph" of Obsidian).
  const wanted = Array.isArray(params.pagina) ? params.pagina[0] : params.pagina;
  const focus = wanted ? vault.bySlug.get(wanted)?.path ?? null : null;

  return (
    <NoteShell viewer={viewer} tree={vault.tree} wide>
      <h1 className="page-title">Grafo delle pagine</h1>
      <GraphView data={graph} focusId={focus} />
    </NoteShell>
  );
}
