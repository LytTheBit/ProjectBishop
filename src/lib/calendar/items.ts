import fs from "node:fs";
import path from "node:path";
import yaml from "js-yaml";
import type { Note } from "@/lib/content/types";
import type { Vault } from "@/lib/content/vault";
import { normKey, templateName } from "@/lib/properties/schema";
import { itemsOf } from "@/lib/properties/values";
import {
  DAYS_PER_MONTH,
  dayInYearlyRange,
  parseGameDate,
  parseGameDay,
  toOrdinal,
  type GameDate,
  type GameDay,
} from "./harret";

export type ItemKind = "sessione" | "evento" | "festa" | "compleanno";

export interface DayItem {
  kind: ItemKind;
  label: string;
  href: string;
  /** Extra line: "giorno 2 di 3", "compie 21 anni"... */
  detail?: string;
}

interface Span {
  note: Note;
  kind: "sessione" | "evento";
  start: GameDate;
  end: GameDate;
}
interface Feast {
  note: Note;
  from: GameDay;
  to: GameDay;
}
interface Birthday {
  note: Note;
  at: GameDay;
  birthYear: number | null;
}

export interface CalendarData {
  spans: Span[];
  feasts: Feast[];
  birthdays: Birthday[];
}

/** Reads a frontmatter value whatever the key's capitalisation. */
function prop(note: Note, key: string): unknown {
  const wanted = normKey(key);
  for (const [k, v] of Object.entries(note.frontmatter)) if (normKey(k) === wanted) return v;
  return undefined;
}
const first = (raw: unknown) => itemsOf(raw)[0];

/** Picks sessions, events, feasts and birthdays out of the pages the viewer may see. */
export function collectCalendarData(vault: Vault): CalendarData {
  const spans: Span[] = [];
  const feasts: Feast[] = [];
  const birthdays: Birthday[] = [];

  for (const note of vault.notes) {
    const type = normKey(templateName(note.frontmatter) ?? "");

    const start = parseGameDate(first(prop(note, "Inizio in game")));
    if (start) {
      let end = parseGameDate(first(prop(note, "Fine in game"))) ?? start;
      if (toOrdinal(end) < toOrdinal(start)) end = start;
      spans.push({ note, kind: type.startsWith("sessione") ? "sessione" : "evento", start, end });
    }

    if (type === "festa") {
      const from = parseGameDay(first(prop(note, "Data annuale")));
      if (from) feasts.push({ note, from, to: parseGameDay(first(prop(note, "Fine annuale"))) ?? from });
    }

    if (type === "pg") {
      const at = parseGameDay(first(prop(note, "Compleanno")));
      if (at) {
        const year = Number(first(prop(note, "Anno di nascita")));
        birthdays.push({ note, at, birthYear: Number.isFinite(year) ? year : null });
      }
    }
  }

  // A session often has both a summary and a transcript with the same dates: show one.
  const seen = new Set<string>();
  const unique = spans
    .sort((a, b) => Number(/riassunto/i.test(b.note.title)) - Number(/riassunto/i.test(a.note.title)))
    .filter((s) => {
      if (s.kind !== "sessione") return true;
      const key = [String(first(prop(s.note, "Campagna")) ?? ""), String(first(prop(s.note, "Sessione numero")) ?? s.note.path)].join("|");
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });

  return { spans: unique, feasts, birthdays };
}

/** What happens on each day (1-30) of the given month. */
export function itemsForMonth(data: CalendarData, y: number, m: number): Map<number, DayItem[]> {
  const out = new Map<number, DayItem[]>();
  const add = (d: number, item: DayItem) => out.set(d, [...(out.get(d) ?? []), item]);
  const href = (n: Note) => (n.isHome ? "/" : n.url);

  for (let d = 1; d <= DAYS_PER_MONTH; d++) {
    const here = toOrdinal({ y, m, d });
    for (const s of data.spans) {
      const a = toOrdinal(s.start), b = toOrdinal(s.end);
      if (here < a || here > b) continue;
      add(d, {
        kind: s.kind,
        label: s.note.title,
        href: href(s.note),
        detail: b > a ? `giorno ${here - a + 1} di ${b - a + 1}` : undefined,
      });
    }
    for (const f of data.feasts) {
      if (dayInYearlyRange(f.from, f.to, m, d)) add(d, { kind: "festa", label: f.note.title, href: href(f.note) });
    }
    for (const b of data.birthdays) {
      if (b.at.m !== m || b.at.d !== d) continue;
      const age = b.birthYear !== null ? y - b.birthYear : null;
      add(d, {
        kind: "compleanno",
        label: `Compleanno di ${b.note.title}`,
        href: href(b.note),
        detail: age !== null && age > 0 ? `compie ${age} anni` : undefined,
      });
    }
  }
  return out;
}

/** The in-game "today" from config/calendar.yaml (falls back to 1 Primembre 1227). */
export function getToday(): GameDate {
  try {
    const doc = yaml.load(fs.readFileSync(path.join(process.cwd(), "config", "calendar.yaml"), "utf8")) as { today?: unknown } | null;
    const parsed = parseGameDate(typeof doc?.today === "string" ? doc.today : String(doc?.today ?? ""));
    if (parsed) return parsed;
  } catch {
    /* no config: use the default below */
  }
  return { y: 1227, m: 1, d: 1 };
}
