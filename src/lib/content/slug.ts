/** ASCII-only slug for one path segment ("Dea del acqua" -> "dea-del-acqua"). */
export function slugSegment(s: string): string {
  return (
    s
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "x"
  );
}

export function pathToSlug(path: string): string {
  return path.split("/").map(slugSegment).join("/");
}

/** Encodes a public file path for use inside a markdown link destination. */
export function encodeMarkdownPath(path: string): string {
  return path
    .split("/")
    .map((seg) => encodeURIComponent(seg).replace(/\(/g, "%28").replace(/\)/g, "%29"))
    .join("/");
}
