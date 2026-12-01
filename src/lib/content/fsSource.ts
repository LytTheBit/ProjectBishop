import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import yaml from "js-yaml";
import { sha1 } from "./hash";
import { pathToSlug } from "./slug";
import type { Note, NoteSource, Visibility } from "./types";

const CONTENT_DIR = path.join(process.cwd(), "content");
const IMAGE_DIR = path.join(process.cwd(), "public", "img", "user");
const IMAGE_EXT = /\.(png|jpe?g|webp|gif|svg|avif)$/i;

// Obsidian writes [[Page\|Alias]] inside frontmatter; "\|" is an invalid YAML escape,
// so it is stripped before parsing (same trick as the old Eleventy site).
const matterOptions = {
  engines: {
    yaml: {
      parse: (str: string) => (yaml.load(str.replace(/\\\|/g, "|")) ?? {}) as object,
      stringify: (obj: object) => yaml.dump(obj),
    },
  },
};

function asStringArray(value: unknown): string[] {
  if (Array.isArray(value)) return value.map(String);
  if (typeof value === "string" && value.trim()) return [value];
  return [];
}

// Notes without an explicit `visibility` get this value. "players" = any approved account.
const DEFAULT_VISIBILITY: Visibility =
  process.env.DEFAULT_VISIBILITY === "public" || process.env.DEFAULT_VISIBILITY === "dm"
    ? process.env.DEFAULT_VISIBILITY
    : "players";

function asVisibility(value: unknown): Visibility {
  return value === "dm" || value === "public" || value === "players" ? value : DEFAULT_VISIBILITY;
}

function walk(dir: string, ext: RegExp): string[] {
  if (!fs.existsSync(dir)) return [];
  return (fs.readdirSync(dir, { recursive: true }) as string[])
    .filter((f) => ext.test(f))
    .map((f) => f.split(path.sep).join("/"));
}

export const fsNoteSource: NoteSource = {
  async listNotes() {
    const notes: Note[] = [];
    for (const file of walk(CONTENT_DIR, /\.md$/i)) {
      const raw = fs.readFileSync(path.join(CONTENT_DIR, file), "utf8");
      const { data, content } = matter(raw, matterOptions);

      // Same publishing rule as Digital Garden: a note must opt in with dg-publish.
      // Who may actually see it is decided per viewer (see lib/auth/roles.ts).
      if (data["dg-publish"] !== true) continue;
      const visibility = asVisibility(data.visibility);

      // NFC so accents match whether the file system stored them composed (Windows) or decomposed (macOS).
      const notePath = file.normalize("NFC").replace(/\.md$/i, "");
      const tags = asStringArray(data.tags);
      const isHome = tags.includes("gardenEntry");
      const slug = isHome ? "" : pathToSlug(notePath);

      notes.push({
        path: notePath,
        slug,
        url: "/" + slug,
        title: notePath.split("/").pop() as string,
        frontmatter: data,
        body: content,
        tags,
        aliases: asStringArray(data.aliases),
        visibility,
        isHome,
        contentClasses: asStringArray(data.contentClasses).flatMap((c) => c.split(/\s+/)),
        fileHash: sha1(content),
        source: "file",
        overridden: false,
      });
    }
    return notes;
  },

  async listImages() {
    const map = new Map<string, string>();
    for (const rel of walk(IMAGE_DIR, IMAGE_EXT)) {
      const name = rel.split("/").pop() as string;
      const key = name.normalize("NFC").toLowerCase();
      if (!map.has(key)) map.set(key, "/img/user/" + rel);
    }
    return map;
  },
};
