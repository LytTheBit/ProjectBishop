import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import NoteEditor from "@/components/NoteEditor";
import NoteShell from "@/components/NoteShell";
import { getViewer } from "@/lib/auth/viewer";
import { getVault } from "@/lib/content/vault";
import { getEditMode } from "@/lib/data/permissions";
import { previewMarkdown, saveNote } from "../actions";

export const metadata: Metadata = { title: "Modifica" };
export const dynamic = "force-dynamic";

export default async function EditPage({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug = [] } = await params;
  const slugPath = slug.join("/");
  const viewer = await getViewer();
  if (viewer.role === "anonymous") redirect(`/login?next=${encodeURIComponent("/modifica/" + slugPath)}`);

  const vault = await getVault(viewer.role);
  const note = slugPath ? vault.bySlug.get(slugPath) : vault.home;
  if (!note) notFound();

  const mode = await getEditMode(viewer, note);
  if (!mode) notFound();

  return (
    <NoteShell viewer={viewer} tree={vault.tree}>
      <p className="crumbs">{note.path.split("/").slice(0, -1).join(" › ")}</p>
      <h1 className="page-title">
        {mode === "direct" ? "Modifica" : "Proponi una modifica"}: {note.title}
      </h1>
      <p className="editor-help">
        {mode === "direct"
          ? "Le modifiche saranno visibili subito."
          : "Il Master leggerà la tua proposta prima di pubblicarla. Puoi seguirne lo stato in “Proposte”."}{" "}
        Scrivi in Markdown, come in Obsidian: <code>[[Pagina]]</code> per i link, <code>## Titolo</code> per le sezioni.
        Le sezioni del frontmatter (tag, visibilità) non si modificano da qui.{" "}
        <Link href={note.isHome ? "/" : note.url}>Annulla</Link>
      </p>
      <NoteEditor action={saveNote} preview={previewMarkdown} path={note.path} initialBody={note.body} mode={mode} />
    </NoteShell>
  );
}
