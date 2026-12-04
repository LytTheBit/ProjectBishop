import { isIconId } from "@/lib/maps/icons";
import { isSafeColor } from "@/lib/maps/pin";

export type Pt = { x: number; y: number };
export type Visibility = "public" | "players" | "dm" | "";

export interface EMarker {
  id: string;
  name: string;
  x: number;
  y: number;
  tag: string;
  icon?: string;
  color?: string;
  link?: string;
  note?: string;
  visibility?: Visibility;
}
export interface ERegion {
  id: string;
  name: string;
  points: Pt[];
  tag: string;
  color?: string;
  fillColor?: string;
  link?: string;
  note?: string;
  visibility?: Visibility;
}
export interface ELayer {
  label: string;
  image: string;
  overlay: boolean;
  opacity: number;
}
export interface ETag {
  name: string;
  kind: "m" | "r";
  icon?: string;
  color?: string;
  fillColor?: string;
}
export interface Doc {
  zoomOut: number;
  layers: ELayer[];
  tags: ETag[];
  markers: EMarker[];
  regions: ERegion[];
}

let counter = 0;
export const uid = () => `i${Date.now().toString(36)}${(counter++).toString(36)}`;

export const emptyDoc = (): Doc => ({ zoomOut: 1, layers: [], tags: [], markers: [], regions: [] });

const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v);
const str = (v: unknown, max = 400) => (typeof v === "string" && v.trim() ? v.trim().slice(0, max) : undefined);
const num = (v: unknown) => {
  const n = typeof v === "string" && v.trim() !== "" ? Number(v) : v;
  return typeof n === "number" && Number.isFinite(n) ? n : undefined;
};
const vis = (v: unknown): Visibility => (v === "public" || v === "players" || v === "dm" ? v : "");
const colorOf = (v: unknown) => (isSafeColor(v) ? v.trim() : undefined);

export interface Imported {
  doc: Doc;
  width?: number;
  height?: number;
}

/**
 * Reads a ```mappa block, plain JSON, or the old <script id="map-data"> markup.
 * Layers may name their file ("image") or give the old "/img/..." path ("url").
 */
export function parseInput(input: string): { ok: true; value: Imported } | { ok: false; error: string } {
  let text = input.trim();
  const legacy = /<script[^>]*id=["']map-data["'][^>]*>([\s\S]*?)<\/script>/i.exec(text);
  const fenced = /^```mappa[^\n]*\n([\s\S]*?)\n?```\s*$/i.exec(text);
  if (legacy) text = legacy[1];
  else if (fenced) text = fenced[1];

  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return { ok: false, error: "Il testo non è un JSON valido." };
  }
  if (!isObj(raw)) return { ok: false, error: "Mi aspettavo un oggetto JSON." };

  const doc = emptyDoc();
  doc.zoomOut = Math.min(4, Math.max(0, num(raw.zoomOut) ?? 1));

  for (const l of Array.isArray(raw.layers) ? raw.layers : []) {
    if (!isObj(l)) continue;
    let image = str(l.image);
    if (!image && str(l.url)) {
      const url = str(l.url)!;
      try {
        image = decodeURIComponent(url).split("/").pop();
      } catch {
        image = url.split("/").pop();
      }
    }
    if (!image) continue;
    const overlay = l.overlay === true;
    doc.layers.push({
      label: str(l.label, 40) ?? "Mappa",
      image: image.split("/").pop() as string,
      overlay,
      opacity: Math.min(1, Math.max(0.05, num(l.opacity) ?? (overlay ? 0.6 : 1))),
    });
  }

  const styles = isObj(raw.tags) ? raw.tags : {};
  const tagUsage = new Map<string, "m" | "r">();

  for (const m of Array.isArray(raw.markers) ? raw.markers : []) {
    if (!isObj(m)) continue;
    const x = num(m.x), y = num(m.y), name = str(m.name, 80);
    if (x === undefined || y === undefined || !name) continue;
    const tag = str(m.tag, 40) ?? "Luoghi";
    tagUsage.set(tag, tagUsage.get(tag) ?? "m");
    doc.markers.push({
      id: uid(), name, x, y, tag,
      icon: isIconId(m.icon) ? m.icon : undefined,
      color: colorOf(m.color),
      link: str(m.link),
      note: str(m.note, 300),
      visibility: vis(m.visibility),
    });
  }
  for (const r of Array.isArray(raw.regions) ? raw.regions : []) {
    if (!isObj(r)) continue;
    const name = str(r.name, 80);
    const points = (Array.isArray(r.points) ? r.points : []).flatMap((p) =>
      isObj(p) && num(p.x) !== undefined && num(p.y) !== undefined ? [{ x: num(p.x)!, y: num(p.y)! }] : [],
    );
    if (!name || points.length < 3) continue;
    const tag = str(r.tag, 40) ?? "Regioni";
    tagUsage.set(tag, "r");
    doc.regions.push({
      id: uid(), name, points, tag,
      color: colorOf(r.color),
      fillColor: colorOf(r.fillColor),
      link: str(r.link),
      note: str(r.note, 300),
      visibility: vis(r.visibility),
    });
  }

  const names = new Set<string>([...Object.keys(styles), ...tagUsage.keys()]);
  for (const name of names) {
    const s = isObj(styles[name]) ? (styles[name] as Record<string, unknown>) : {};
    doc.tags.push({
      name,
      kind: tagUsage.get(name) ?? (s.kind === "region" ? "r" : "m"),
      icon: isIconId(s.icon) ? s.icon : undefined,
      color: colorOf(s.color),
      fillColor: colorOf(s.fillColor),
    });
  }

  return { ok: true, value: { doc, width: num(raw.width), height: num(raw.height) } };
}

const compact = (o: Record<string, unknown>) =>
  JSON.stringify(Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined && v !== "" && v !== null)));

/** The ```mappa block to paste into a note: one line per item, easy to read and to diff. */
export function toBlock(doc: Doc, size: { w: number; h: number }): string {
  const list = (key: string, rows: string[]) =>
    rows.length === 0 ? [`  "${key}": [],`] : [`  "${key}": [`, ...rows.map((r, i) => `    ${r}${i < rows.length - 1 ? "," : ""}`), "  ],"];

  const layers = doc.layers.map((l) =>
    compact({ label: l.label, image: l.image, overlay: l.overlay || undefined, opacity: l.overlay || l.opacity !== 1 ? Number(l.opacity.toFixed(2)) : undefined }),
  );
  const tags = doc.tags
    .filter((t) => t.icon || t.color || t.fillColor || t.kind === "r")
    .map((t) => `${JSON.stringify(t.name)}: ${compact({ kind: t.kind === "r" ? "region" : undefined, icon: t.icon, color: t.color, fillColor: t.fillColor })}`);
  const markers = doc.markers.map((m) =>
    compact({ name: m.name, x: Math.round(m.x), y: Math.round(m.y), tag: m.tag, icon: m.icon, color: m.color, link: m.link, note: m.note, visibility: m.visibility }),
  );
  const regions = doc.regions.map((r) => {
    const { points, ...rest } = r;
    const head = compact({ name: rest.name, tag: rest.tag, color: rest.color, fillColor: rest.fillColor, link: rest.link, note: rest.note, visibility: rest.visibility });
    const pts = points.map((p) => `{"x":${Math.round(p.x)},"y":${Math.round(p.y)}}`).join(",");
    return head.replace(/}$/, `,"points":[${pts}]}`);
  });

  return [
    "```mappa",
    "{",
    `  "width": ${size.w}, "height": ${size.h}, "zoomOut": ${doc.zoomOut},`,
    ...list("layers", layers),
    tags.length ? `  "tags": {\n    ${tags.join(",\n    ")}\n  },` : `  "tags": {},`,
    ...list("markers", markers),
    ...list("regions", regions).map((l, i, a) => (i === a.length - 1 ? l.replace(/,$/, "") : l)),
    "}",
    "```",
  ].join("\n");
}

/** Vertices of every region, used to snap new borders onto existing ones. */
export const allVertices = (doc: Doc, skipRegionId?: string): Pt[] =>
  doc.regions.filter((r) => r.id !== skipRegionId).flatMap((r) => r.points);

/** Moves every vertex sitting at `from` to `to` (shared borders stay shared). */
export function moveSharedVertex(doc: Doc, from: Pt, to: Pt, onlyRegionId?: string, onlyIndex?: number): Doc {
  const same = (p: Pt) => Math.abs(p.x - from.x) < 0.5 && Math.abs(p.y - from.y) < 0.5;
  return {
    ...doc,
    regions: doc.regions.map((r) => {
      if (onlyRegionId) {
        return r.id === onlyRegionId ? { ...r, points: r.points.map((p, i) => (i === onlyIndex ? to : p)) } : r;
      }
      return r.points.some(same) ? { ...r, points: r.points.map((p) => (same(p) ? to : p)) } : r;
    }),
  };
}
