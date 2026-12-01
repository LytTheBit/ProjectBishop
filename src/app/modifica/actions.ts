"use server";

import { redirect } from "next/navigation";
import { getViewer } from "@/lib/auth/viewer";
import type { Visibility } from "@/lib/content/types";
import { buildNewPath } from "@/lib/content/paths";
import { pathToSlug } from "@/lib/content/slug";
import { getAllNotes, getVault } from "@/lib/content/vault";
import { canUseDatabase, canWrite, getEditMode } from "@/lib/data/permissions";
import { renderNote } from "@/lib/markdown/render";
import { createClient } from "@/lib/supabase/server";

export interface ActionState {
  error?: string;
}

const MAX_BODY = 200_000;

function readBody(formData: FormData): string | { error: string } {
  const body = String(formData.get("body") ?? "").replace(/\r\n/g, "\n");
  if (!body.trim()) return { error: "Il testo non può essere vuoto." };
  if (body.length > MAX_BODY) return { error: "Il testo è troppo lungo." };
  return body;
}

const readMessage = (formData: FormData) => String(formData.get("message") ?? "").trim().slice(0, 500);

/** Edit of an existing page: live at once for master/owner, a proposal for everyone else. */
export async function saveNote(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const viewer = await getViewer();
  if (!viewer.user || !canWrite(viewer) || !canUseDatabase(viewer)) return { error: "Non hai i permessi per modificare." };

  const body = readBody(formData);
  if (typeof body !== "string") return body;

  const path = String(formData.get("path") ?? "");
  const vault = await getVault(viewer.role); // only notes this viewer can see
  const note = vault.notes.find((n) => n.path === path);
  if (!note) return { error: "Pagina non trovata." };

  const mode = await getEditMode(viewer, note);
  if (!mode) return { error: "Non hai i permessi per modificare questa pagina." };
  if (body === note.body) return { error: "Non hai cambiato nulla." };

  const now = new Date().toISOString();
  const supabase = await createClient();
  const { error } = await supabase.from("note_revisions").insert({
    note_path: note.path,
    kind: note.source === "db" ? "new" : "edit",
    body,
    file_hash: note.fileHash,
    visibility: note.visibility,
    message: readMessage(formData),
    author_id: viewer.user.id,
    status: mode === "direct" ? "approved" : "pending",
    reviewed_by: mode === "direct" ? viewer.user.id : null,
    reviewed_at: mode === "direct" ? now : null,
  });
  if (error) return { error: "Salvataggio non riuscito. Riprova." };

  redirect(mode === "direct" ? (note.isHome ? "/" : note.url) : "/proposte?inviata=1");
}

/** A page that does not exist yet: live at once for the master, a proposal for players. */
export async function createPage(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const viewer = await getViewer();
  if (!viewer.user || !canWrite(viewer) || !canUseDatabase(viewer)) return { error: "Non hai i permessi per creare pagine." };

  const body = readBody(formData);
  if (typeof body !== "string") return body;

  const built = buildNewPath(String(formData.get("folder") ?? ""), String(formData.get("title") ?? ""));
  if ("error" in built) return { error: built.error };

  // Check against every page (also hidden ones) without revealing which one clashes.
  const slug = pathToSlug(built.path);
  if ((await getAllNotes()).some((n) => n.path === built.path || n.slug === slug)) {
    return { error: "Esiste già una pagina con questo nome. Scegli un altro titolo." };
  }

  const direct = viewer.role === "master";
  const requested = String(formData.get("visibility") ?? "players");
  const visibility: Visibility = direct && (requested === "public" || requested === "dm") ? requested : "players";

  const now = new Date().toISOString();
  const supabase = await createClient();
  const { error } = await supabase.from("note_revisions").insert({
    note_path: built.path,
    kind: "new",
    body,
    file_hash: null,
    visibility,
    message: readMessage(formData),
    author_id: viewer.user.id,
    status: direct ? "approved" : "pending",
    reviewed_by: direct ? viewer.user.id : null,
    reviewed_at: direct ? now : null,
  });
  if (error) return { error: "Salvataggio non riuscito. Riprova." };

  redirect(direct ? "/" + slug : "/proposte?inviata=1");
}

/** Server-side Markdown preview, so the browser never renders unsanitised text. */
export async function previewMarkdown(body: string, path: string): Promise<string> {
  const viewer = await getViewer();
  if (!canWrite(viewer) || body.length > MAX_BODY) return "";

  const vault = await getVault(viewer.role);
  const existing = vault.notes.find((n) => n.path === path);
  const note = existing
    ? { ...existing, body }
    : {
        path: "",
        slug: "",
        url: "/",
        title: "",
        frontmatter: {},
        body,
        tags: [],
        aliases: [],
        visibility: "players" as const,
        isHome: false,
        contentClasses: [],
        fileHash: null,
        source: "db" as const,
        overridden: false,
      };
  return renderNote(note, vault);
}
