import { createAdminClient, isAdminConfigured } from "@/lib/supabase/admin";
import type { Visibility } from "@/lib/content/types";

export interface Override {
  note_path: string;
  kind: "edit" | "new";
  body: string;
  frontmatter: Record<string, unknown>;
  file_hash: string | null;
  visibility: Visibility;
  /** Current title when the page was renamed (null = the original file name). */
  title: string | null;
  former_titles: string[];
  /** Folder the page was moved to (null = original folder, "" = root). */
  folder: string | null;
}

/** Latest approved web edit per note. Failures degrade to "no overrides" so reading never breaks. */
export async function loadOverrides(): Promise<Override[]> {
  if (!isAdminConfigured) return [];
  try {
    const { data, error } = await createAdminClient()
      .from("note_overrides")
      .select("note_path, kind, body, frontmatter, file_hash, visibility, title, former_titles, folder");
    if (error) throw error;
    return (data ?? []) as Override[];
  } catch (err) {
    console.error("[overrides] could not load approved edits:", err);
    return [];
  }
}
