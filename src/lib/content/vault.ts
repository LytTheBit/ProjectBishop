import GithubSlugger from "github-slugger";
import { fsNoteSource } from "./fsSource";
import type { Note, NoteSource, TreeNode } from "./types";

/** Matches [[target#heading|alias]], also with the "\|" escape used inside tables. */
export const WIKILINK_RE = /(!?)\[\[([^\]|\\#]+?)(?:#([^\]|\\]+?))?(?:\\?\|([^\]]+?))?\]\]/g;

export interface Vault {
  notes: Note[];
  bySlug: Map<string, Note>;
  home?: Note;
  images: Map<string, string>;
  backlinks: Map<string, Note[]>;
  tree: TreeNode;
  /** Resolves a wikilink target ("Folder/Page" or just "Page", alias allowed). */
  resolve(target: string): Note | undefined;
}

const normalize = (s: string) =>
  s.trim().replace(/\.md$/i, "").replace(/\s+/g, " ").toLowerCase();

function buildTree(notes: Note[]): TreeNode {
  const root: TreeNode = { name: "", path: "", children: [] };
  for (const note of notes) {
    if (note.isHome) continue;
    const parts = note.path.split("/");
    let cursor = root;
    parts.forEach((part, i) => {
      const pathSoFar = parts.slice(0, i + 1).join("/");
      const isLeaf = i === parts.length - 1;
      let child = cursor.children.find((c) => c.name === part && !!c.note === isLeaf);
      if (!child) {
        child = { name: part, path: pathSoFar, children: [] };
        cursor.children.push(child);
      }
      if (isLeaf) child.note = note;
      cursor = child;
    });
  }
  const sort = (n: TreeNode) => {
    n.children.sort((a, b) => {
      if (!!a.note !== !!b.note) return a.note ? 1 : -1; // folders first
      return a.name.localeCompare(b.name, "it", { numeric: true });
    });
    n.children.forEach(sort);
  };
  sort(root);
  return root;
}

export async function loadVault(source: NoteSource): Promise<Vault> {
  const [notes, images] = await Promise.all([source.listNotes(), source.listImages()]);

  const byPath = new Map<string, Note>();
  const byName = new Map<string, Note[]>();
  const byAlias = new Map<string, Note>();
  const bySlug = new Map<string, Note>();

  for (const n of notes) {
    byPath.set(normalize(n.path), n);
    const name = normalize(n.title);
    byName.set(name, [...(byName.get(name) ?? []), n]);
    n.aliases.forEach((a) => byAlias.set(normalize(a), n));
    bySlug.set(n.slug, n);
  }

  const resolve = (target: string): Note | undefined => {
    const key = normalize(target);
    const exact = byPath.get(key) ?? byAlias.get(key);
    if (exact) return exact;
    const byBase = byName.get(key.split("/").pop() as string);
    if (byBase?.length) {
      // Prefer a note whose path ends with the requested folder path.
      return byBase.find((n) => normalize(n.path).endsWith(key)) ?? byBase[0];
    }
    return undefined;
  };

  // Backlinks: scan body + frontmatter (Obsidian counts property links too).
  const backlinks = new Map<string, Note[]>();
  for (const source of notes) {
    const text = source.body + "\n" + JSON.stringify(source.frontmatter);
    const seen = new Set<string>();
    for (const m of text.matchAll(WIKILINK_RE)) {
      if (m[1] === "!") continue; // embeds are not backlinks
      const target = resolve(m[2]);
      if (!target || target.path === source.path || seen.has(target.path)) continue;
      seen.add(target.path);
      backlinks.set(target.path, [...(backlinks.get(target.path) ?? []), source]);
    }
  }

  return {
    notes,
    bySlug,
    home: notes.find((n) => n.isHome),
    images,
    backlinks,
    tree: buildTree(notes),
    resolve,
  };
}

// Cached per server process. Restart `next dev` after changing the content folder.
let cached: Promise<Vault> | undefined;
export function getVault(): Promise<Vault> {
  cached ??= loadVault(fsNoteSource);
  return cached;
}

/** Same heading ids rehype-slug will generate (github-slugger, per document). */
export function extractToc(body: string): { depth: number; text: string; id: string }[] {
  const slugger = new GithubSlugger();
  const out: { depth: number; text: string; id: string }[] = [];
  let inFence = false;
  for (const line of body.split("\n")) {
    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
    if (inFence) continue;
    const m = /^(#{2,4})\s+(.+?)\s*#*\s*$/.exec(line);
    if (!m) continue;
    const text = m[2]
      .replace(WIKILINK_RE, (_, __, t: string, ___, alias?: string) => alias ?? t)
      .replace(/[*_`]/g, "");
    out.push({ depth: m[1].length, text, id: slugger.slug(text) });
  }
  return out;
}

export { GithubSlugger };
