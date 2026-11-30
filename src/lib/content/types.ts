export type Visibility = "dm" | "players" | "public";

export interface Note {
  /** Vault-relative path without extension, e.g. "Personaggi/PG/Mata Mata". */
  path: string;
  /** URL-safe path, e.g. "personaggi/pg/mata-mata". Empty string for the home note. */
  slug: string;
  url: string;
  title: string;
  frontmatter: Record<string, unknown>;
  body: string;
  tags: string[];
  aliases: string[];
  visibility: Visibility;
  isHome: boolean;
  /** Extra CSS classes for the article wrapper (e.g. "dg-cards"). */
  contentClasses: string[];
}

export interface TreeNode {
  name: string;
  path: string;
  note?: Note;
  children: TreeNode[];
}

/**
 * Where notes come from. Today: a folder of .md files. In phase 2 a Supabase-backed
 * implementation replaces this without touching the rest of the reader.
 */
export interface NoteSource {
  listNotes(): Promise<Note[]>;
  /** Maps a lowercase image file name to its public URL path. */
  listImages(): Promise<Map<string, string>>;
}
