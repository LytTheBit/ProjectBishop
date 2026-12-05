import { visit } from "unist-util-visit";
import type { Element, Root } from "hast";

/**
 * Image options, written the way Obsidian users already do:
 *   ![[map.png|300]]            width in pixels
 *   ![[map.png|300x200]]        width x height (cropped to fit)
 *   ![[map.png|40%]]            width as a share of the text column
 *   ![[map.png|right]]          float right  (left | right | center)
 *   ![[map.png|right|300]]      options combine, in any order
 *   ![[map.png|small]]          small | medium | large | full
 *   ![text|left|300](url)       same options in the alt text of a normal image
 *   ![text](url#right)          or after a "#" in the address
 * Everything that is not an option stays as the alt text.
 */
const ALIGN = new Set(["left", "right", "center"]);
const SIZE: Record<string, string> = { small: "12rem", medium: "20rem", large: "32rem", wide: "100%", full: "100%" };

interface Parsed {
  alt: string;
  align?: string;
  width?: string;
  height?: number;
  size?: string;
}

function readToken(token: string, out: Parsed): boolean {
  const t = token.trim().toLowerCase();
  if (ALIGN.has(t)) { out.align = t; return true; }
  if (t in SIZE) { out.size = SIZE[t]; return true; }
  if (t === "inline") return true;
  let m = /^(\d{1,4})$/.exec(t);
  if (m) { out.width = `${m[1]}px`; return true; }
  m = /^(\d{1,4})x(\d{1,4})$/.exec(t);
  if (m) { out.width = `${m[1]}px`; out.height = Number(m[2]); return true; }
  m = /^(\d{1,3})%$/.exec(t);
  if (m) { out.width = `${Math.min(100, Number(m[1]))}%`; return true; }
  return false;
}

export function parseImageOptions(altRaw: string, src: string): { parsed: Parsed; src: string } {
  const out: Parsed = { alt: "" };

  const names: string[] = [];
  for (const token of altRaw.split("|")) {
    if (!readToken(token, out) && token.trim()) names.push(token.trim());
  }
  // The last readable name wins (an Obsidian alias comes after the file name).
  out.alt = (names[names.length - 1] ?? "").replace(/\.\w{2,5}$/, "");

  let cleanSrc = src;
  const hash = src.indexOf("#");
  if (hash >= 0) {
    const tokens = src.slice(hash + 1).split(/[&,|]/);
    const probe: Parsed = { alt: "" };
    if (tokens.length > 0 && tokens.every((t) => readToken(t, probe))) {
      Object.assign(out, { ...probe, alt: out.alt });
      cleanSrc = src.slice(0, hash);
    }
  }
  return { parsed: out, src: cleanSrc };
}

/** Runs after sanitizing, so the classes and styles added here are kept. */
export function rehypeImageOptions() {
  return (tree: Root) => {
    visit(tree, "element", (node: Element) => {
      if (node.tagName !== "img") return;
      const { parsed, src } = parseImageOptions(String(node.properties?.alt ?? ""), String(node.properties?.src ?? ""));

      const style: string[] = [];
      const width = parsed.width ?? parsed.size;
      if (width) style.push(`width:${width}`);
      if (parsed.height) style.push(`height:${parsed.height}px`, "object-fit:cover");

      const classes: string[] = [];
      if (parsed.align) classes.push(`img-${parsed.align}`);

      node.properties = {
        ...node.properties,
        src,
        alt: parsed.alt,
        ...(classes.length ? { className: classes } : {}),
        ...(style.length ? { style: style.join(";") } : {}),
      };
    });
  };
}
