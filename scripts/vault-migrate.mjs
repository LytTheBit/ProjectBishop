#!/usr/bin/env node
// One-off migration of the Obsidian vault (December 2026, second reorganisation).
//
//   npm run migrate:vault                preview: lists what would change, writes nothing
//   npm run migrate:vault -- --verbose   preview with every file listed
//   npm run migrate:vault -- --apply     asks for confirmation, then changes the vault
//   npm run migrate:vault -- --apply --yes   no confirmation
//   --vault "C:\path\to\vault"           default: VAULT_PATH from .env.local
//
// Every changed or removed file is first copied to pull-backup/migrate-<date>/ (git ignores it).
// Safe to run more than once: a second run finds nothing to do.
//
// What it does, note by note (only the lines concerned change, CRLF is kept):
//  - characters (NPC, NPC-Araldo, PG): "Stato" becomes "Anno di morte" (right after "Anno di nascita"),
//    and the age row of the infobox gets the new formula
//  - sessions: "Inizio in game"/"Fine in game" become "Data di inizio"/"Data di fine"
//  - removes properties that are gone: Ordine (Mese, Giorno), Tipo di mostro (Voce bestiario), Origine
//    (Specie Senziente), Data (Lore), Campagna/Sessione/Luogo/Partecipanti (Evento), dg-show-inline-title,
//    mapWidth, mapHeight (the map size is read from the image; mapZoomOut moves into the map block)
//  - tags: drops "V2"; every folder index "(Name)" gets the tag "Indice"
//  - dataview queries: "Template = [[Indice]]" -> contains(tags, "Indice")
//  - fixes links broken by the reorganisation, and pictures that do not exist (placeholder takes over)
//  - fills Tipo/Cielo/Elemento of the planets, Sistema/Lingua of the manuals
//  - removes lines holding only a "." and the file Lore/Test.md

import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";

const args = process.argv.slice(2);
const has = (f) => args.includes(f);
const option = (n) => {
  const i = args.indexOf("--" + n);
  return i >= 0 ? args[i + 1] : undefined;
};
function envFromFile(key) {
  try {
    const line = fs.readFileSync(".env.local", "utf8").split(/\r?\n/).find((l) => l.startsWith(key + "="));
    return line ? line.slice(key.length + 1).trim().replace(/^["']|["']$/g, "") : undefined;
  } catch {
    return undefined;
  }
}

const vaultArg = option("vault") ?? process.env.VAULT_PATH ?? envFromFile("VAULT_PATH");
if (!vaultArg) {
  console.error('No vault given. Use --vault "C:\\path\\to\\vault" or put VAULT_PATH=... in .env.local');
  process.exit(1);
}
const vault = path.resolve(vaultArg);
if (!fs.existsSync(path.join(vault, ".obsidian"))) {
  console.error(`"${vault}" does not look like an Obsidian vault (no .obsidian folder).`);
  process.exit(1);
}
const APPLY = has("--apply");
const VERBOSE = has("--verbose");
const stamp = new Date().toISOString().slice(0, 19).replace(/[:T]/g, "-");
const backupRoot = path.resolve("pull-backup", `migrate-${stamp}`);

// ---------------------------------------------------------------------------
// Data of the migration
// ---------------------------------------------------------------------------
const RETIRE = ["Lore/Test.md"];

/** Death year of characters that only said "Morto". */
const DEATH_YEAR = { "Ruggie Kerma": "1222", "G0-P1-T": "1227" };

/** New age formula (Anno di morte empty = alive). */
const AGE =
  '= choice(this["Anno di nascita"], choice(this["Anno di morte"], "Morto (a " + string(number(default(this["Anno di morte"], 0)) - number(default(this["Anno di nascita"], 0))) + " anni)", string(number([[Dati]]["Anno corrente"]) - number(default(this["Anno di nascita"], 0)))), "???")';

/** Properties removed, by note type ("*" = every note). */
const REMOVE_KEYS = {
  "*": ["dg-show-inline-title", "mapWidth", "mapHeight"],
  Mese: ["Ordine"],
  Giorno: ["Ordine"],
  "Voce bestiario": ["Tipo di mostro"],
  "Specie Senziente": ["Origine"],
  Lore: ["Data"],
  Evento: ["Campagna", "Sessione", "Luogo", "Partecipanti"],
  "Sessione - trascrizione": ["Data di inizio", "Data di fine", "Inizio in game", "Fine in game"],
};

/** Properties filled in for the planets (name of the note -> values). */
const PLANETS = {
  "(Pianeta di Harret)": { Tipo: "Pianeta", Cielo: "Centro del Cosmo", Elemento: "" },
  "(Pianeta di Gelior)": { Tipo: "Pianeta errante", Cielo: "Cielo degli Erranti", Elemento: "Acqua" },
  "(Pianeta di Ignar)": { Tipo: "Pianeta errante", Cielo: "Cielo degli Erranti", Elemento: "Fuoco" },
  "(Pianeta di Luma)": { Tipo: "Pianeta errante", Cielo: "Cielo degli Erranti", Elemento: "Luce" },
  "(Pianeta di Nocthar)": { Tipo: "Pianeta errante", Cielo: "Cielo degli Erranti", Elemento: "Buio" },
  "(Pianeta di Sylvara)": { Tipo: "Pianeta errante", Cielo: "Cielo degli Erranti", Elemento: "Terra" },
  "(Pianeta di Venthar)": { Tipo: "Pianeta errante", Cielo: "Cielo degli Erranti", Elemento: "Aria" },
};

/** Links to fix: [from target, to target, keep the old text as label?]. */
const RELINK = [
  ["(Draghi)", "Arcidraghi", "Draghi"],
  ["(Mostri)", "(Bestiario)", "Mostri"],
  ["Pianeta di Noctharì", "(Pianeta di Nocthar)", "Noctharì"],
  ["Daggerheart", "(Daggerheart)", "Daggerheart"],
  ["Gilgamesh Lugalin d'Aurelian", "Gilgamesh Lugalin d’Aurelian", true],
  ["Lugalin Gilgamesh d'Aurelian", "Gilgamesh Lugalin d’Aurelian", true],
  ["Konstruckt", "Konstrukt", "Konstrukt"],
  ["Lettera da Duca Aurelian a Gilgamesh - 3", "(Falsa) Lettera da Duca Aurelian a Gilgamesh - 3", "Lettera da Duca Aurelian a Gilgamesh - 3"],
  ["Stagione Ombrosa", "Stagioni su Harret#Stagione Ombrosa", "Stagione Ombrosa"],
  ["Stagione Radiosa", "Stagioni su Harret#Stagione Radiosa", "Stagione Radiosa"],
  ["Costellazioni", "(Dei)", "Costellazioni"],
  ["pianeti", "(Erranti)", "pianeti"],
  ["Regni", "(Nazioni)", "Regni"],
];

/** Pictures that do not exist: the property is emptied and the infobox shows the property (-> placeholder). */
const MISSING_IMAGES = ["Ignar.png", "Sylvara.png", "Venthar.png", "Seimane.png", "Dragonidi.png"];
/** Pictures with the wrong extension. */
const RENAME_IMAGES = { "Stagioni su Harret.png": "Stagioni su Harret.jpeg" };

// ---------------------------------------------------------------------------
// Frontmatter helpers (the frontmatter is handled as a list of lines)
// ---------------------------------------------------------------------------
const KEY = /^([^\s#:][^:]*):(.*)$/;

function split(text) {
  const eol = text.includes("\r\n") ? "\r\n" : "\n";
  const lines = text.split(/\r?\n/);
  if (lines[0].trim() !== "---") return { eol, fm: null, body: lines };
  const end = lines.findIndex((l, i) => i > 0 && l.trim() === "---");
  if (end < 0) return { eol, fm: null, body: lines };
  return { eol, fm: lines.slice(1, end), body: lines.slice(end + 1) };
}
const join = ({ eol, fm, body }) => (fm ? ["---", ...fm, "---", ...body] : body).join(eol);

/** [start, end) of a key's lines (the key line plus its indented / list lines). */
function span(fm, key) {
  const start = fm.findIndex((l) => KEY.exec(l)?.[1].trim() === key);
  if (start < 0) return null;
  let end = start + 1;
  // continuation lines: indented ones, list items, blanks
  while (end < fm.length && (/^\s+\S/.test(fm[end]) || /^-\s/.test(fm[end]) || fm[end].trim() === "")) end++;
  return [start, end];
}
const valueOf = (fm, key) => {
  const s = span(fm, key);
  return s ? KEY.exec(fm[s[0]])[2].trim().replace(/^["']|["']$/g, "") : undefined;
};
function removeKey(fm, key) {
  const s = span(fm, key);
  if (!s) return false;
  fm.splice(s[0], s[1] - s[0]);
  return true;
}
function setKey(fm, key, value, afterKey) {
  const s = span(fm, key);
  const line = `${key}:${value === "" ? "" : " " + value}`;
  if (s) {
    if (KEY.exec(fm[s[0]])[2].trim() === (value === "" ? "" : String(value))) return false;
    fm.splice(s[0], s[1] - s[0], line);
    return true;
  }
  const a = afterKey ? span(fm, afterKey) : null;
  if (a) fm.splice(a[1], 0, line);
  else fm.push(line);
  return true;
}
const typeOf = (fm) => {
  const t = valueOf(fm, "Template") ?? valueOf(fm, "Tipo") ?? "";
  return t.replace(/\[\[|\]\]/g, "").split("|")[0].trim();
};

function tagList(fm) {
  const s = span(fm, "tags");
  if (!s) return null;
  const first = KEY.exec(fm[s[0]])[2].trim();
  const items = [];
  if (first.startsWith("[")) first.slice(1, -1).split(",").forEach((x) => x.trim() && items.push(x.trim().replace(/^["']|["']$/g, "")));
  for (let i = s[0] + 1; i < s[1]; i++) {
    const m = /^\s*-\s*(.*)$/.exec(fm[i]);
    if (m && m[1].trim()) items.push(m[1].trim().replace(/^["']|["']$/g, ""));
  }
  return { s, items };
}
function writeTags(fm, items) {
  const t = tagList(fm);
  const lines = items.length ? ["tags:", ...items.map((i) => `  - ${i}`)] : ["tags:"];
  if (t) fm.splice(t.s[0], t.s[1] - t.s[0], ...lines);
  else {
    const a = span(fm, "aliases");
    fm.splice(a ? a[1] : fm.length, 0, ...lines);
  }
}

// ---------------------------------------------------------------------------
// The migration of one note
// ---------------------------------------------------------------------------
const INDEX_NAME = /^\([^()]+\)$/;

function migrate(text, name, relPath) {
  const doc = split(text);
  const changes = new Set();
  const isIndex = INDEX_NAME.test(name);
  let fm = doc.fm;
  let body = doc.body.join("\n");
  const eolBody = (s) => s;
  const type = fm ? typeOf(fm) : "";

  if (fm) {
    // --- characters: Stato -> Anno di morte
    if (["NPC", "NPC-Araldo", "PG"].includes(type)) {
      const stato = valueOf(fm, "Stato");
      const hasDeath = span(fm, "Anno di morte");
      if (stato !== undefined) {
        let death = "";
        if (/^-?\d+$/.test(stato)) death = stato;
        else if (stato.toLowerCase() === "morto") death = DEATH_YEAR[name] ?? "";
        removeKey(fm, "Stato");
        if (!hasDeath) setKey(fm, "Anno di morte", death, "Anno di nascita");
        changes.add("Anno di morte");
      } else if (!hasDeath) {
        setKey(fm, "Anno di morte", "", "Anno di nascita");
        changes.add("Anno di morte");
      }
    }
    // --- sessions
    if (type === "Sessione - riassunto") {
      const a = valueOf(fm, "Inizio in game");
      const b = valueOf(fm, "Fine in game");
      if (a !== undefined) (removeKey(fm, "Inizio in game"), setKey(fm, "Data di inizio", a, "Data sessione"), changes.add("Data di inizio"));
      if (b !== undefined) (removeKey(fm, "Fine in game"), setKey(fm, "Data di fine", b, "Data di inizio"), changes.add("Data di fine"));
    }
    // --- removed properties (and the infobox rows that showed them)
    for (const key of [...REMOVE_KEYS["*"], ...(REMOVE_KEYS[type] ?? [])]) {
      if (removeKey(fm, key)) changes.add(key.startsWith("map") || key.startsWith("dg-") ? key : "remove " + key);
      if (!key.startsWith("map") && !key.startsWith("dg-")) {
        const row = new RegExp(`^>\\s*\\|.*this(?:\\.${key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b|\\["${key}"\\]).*(?:\\r?\\n|$)`, "gm");
        const cleaned = body.replace(row, "");
        if (cleaned !== body) ((body = cleaned), changes.add("infobox row " + key));
      }
    }
    // the in-game dates of the sessions were renamed: the infobox expressions follow
    if (type === "Sessione - riassunto") {
      const renamed = body.replaceAll('this["Inizio in game"]', 'this["Data di inizio"]').replaceAll('this["Fine in game"]', 'this["Data di fine"]');
      if (renamed !== body) ((body = renamed), changes.add("session infobox"));
    }
    // template of the sentient species: the size comes with the usual choices
    if (relPath.startsWith("(0) Template/") && type === "Specie Senziente" && valueOf(fm, "Taglia") === "") {
      setKey(fm, "Taglia", "Piccola / Media / Grande / Enorme / Mastodontica");
      changes.add("Taglia choices");
    }
    // mapZoomOut moves into the map block
    const zoom = valueOf(fm, "mapZoomOut");
    if (zoom !== undefined) {
      removeKey(fm, "mapZoomOut");
      const n = Number(zoom);
      if (Number.isFinite(n) && n > 0) {
        body = body.replace(/(<script[^>]*id=["']map-data["'][^>]*>\s*\{)/i, (all, head) => (/"zoomOut"/.test(all) ? all : `${head}\n  "zoomOut": ${n},`));
      }
      changes.add("mapZoomOut");
    }
    // --- tags
    const tl = tagList(fm);
    let items = tl ? [...tl.items] : [];
    const before = items.join("|");
    items = items.filter((t) => t !== "V2");
    if (isIndex && !items.includes("Indice")) items.push("Indice");
    if (items.join("|") !== before || (!tl && isIndex)) (writeTags(fm, items), changes.add("tags"));
    // --- campaign index is a campaign
    if (name === "(Tales of the Accademy)" && type === "Indice") (setKey(fm, "Template", '"[[Campagna]]"'), changes.add("Template Campagna"));
    // --- planets
    if (PLANETS[name]) {
      const vals = PLANETS[name];
      let touched = false;
      let after = "Template"; // the properties keep this order, one after the other
      for (const [k, v] of Object.entries(vals)) {
        if (!span(fm, k)) (setKey(fm, k, v, after), (touched = true));
        after = k;
      }
      if (touched) changes.add("planet properties");
    }
    // --- manuals
    if (type === "Manuale") {
      const lang = /\(Ing\)/i.test(name) ? "Inglese" : /\(It\)/i.test(name) ? "Italiano" : "";
      let touched = false;
      // the system is the name of the folder under Regolamento ("Daggerheart", "Nimble", "Dungeon & Dragons")
      const system = /^Regolamento\/([^/]+)\//.exec(relPath)?.[1];
      if (system && !valueOf(fm, "Sistema")) (setKey(fm, "Sistema", system.includes("&") ? `"${system}"` : system, "Template"), (touched = true));
      if (lang && !valueOf(fm, "Lingua")) (setKey(fm, "Lingua", lang, "Sistema"), (touched = true));
      if (touched) changes.add("manual properties");
    }
    // --- the quest placeholder "Persona NPC"
    if (/^Mandante:\s*"?\[\[Persona NPC\]\]"?\s*$/m.test(fm.join("\n"))) {
      setKey(fm, "Mandante", "");
      changes.add("Mandante");
    }
    // --- pictures
    for (const img of MISSING_IMAGES) {
      const s = span(fm, "Immagine");
      if (s && fm[s[0]].includes(`[[${img}]]`)) (setKey(fm, "Immagine", ""), changes.add("missing image " + img));
    }
  }

  if (name === "(Cibi)" && /^## IppoLippo\s*$/m.test(body)) {
    body = body.replace(/## IppoLippo[\s\S]*$/m, `## Elenco
\`\`\`dataview
TABLE WITHOUT ID
  (Immagine) as " ",
  file.link as "Cibi"
FROM "Lore/Cibi"
WHERE Template = [[Cibo]] AND dg-publish = true
SORT file.name ASC
\`\`\`
`);
    if (fm && !/dg-content-classes/.test(fm.join("\n"))) fm.push("dg-content-classes: dg-cards");
    changes.add("(Cibi) list");
  }

  // --- body-level changes (the whole text, frontmatter included for links)
  const asText = () => join({ ...doc, fm, body: body.split("\n") });
  let full = asText();

  // lone "." lines
  const noDots = full.replace(/^\.[ \t]*(\r?\n|$)/gm, "");
  if (noDots !== full) (changes.add("dot lines"), (full = noDots));

  // dataview queries: folder indexes are found by their tag
  const q = full
    .replace(/Template\s*=\s*\[\[Indice\]\]/g, 'contains(tags, "Indice")')
    .replace(/Template\s*!=\s*\[\[Indice\]\]/g, '!contains(tags, "Indice")');
  if (q !== full) (changes.add("index queries"), (full = q));

  // links
  full = full.replace(/(!?)\[\[([^\]|#\\]+(?:#[^\]|\\]*)?)(\\?\|[^\]]*)?\]\]/g, (all, bang, target, alias) => {
    if (bang) {
      const t = target.trim();
      for (const img of MISSING_IMAGES) if (t === img) return (changes.add("missing image " + img), ""); // an embed of a missing picture
      if (RENAME_IMAGES[t]) return `![[${RENAME_IMAGES[t]}${alias ?? ""}]]`;
      return all;
    }
    const base = target.trim().replace(/#.*$/, "");
    for (const [from, to, label] of RELINK) {
      if (target.trim() !== from) continue;
      const text = alias ? alias.replace(/^\\?\|/, "") : label === true ? from : label;
      changes.add("link " + from);
      return `[[${to}|${text}]]`;
    }
    return all;
  });
  // infobox lines that embed a missing picture become the Immagine property
  for (const img of MISSING_IMAGES) full = full.replace(new RegExp(`^(>\\s*)!\\[\\[${img.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}[^\\]]*\\]\\]\\s*$`, "gm"), (all, pre) => (changes.add("missing image " + img), `${pre}\`= this.Immagine\``));
  if (full.includes("Stagioni su Harret.png")) (changes.add("image extension"), (full = full.replaceAll("Stagioni su Harret.png", "Stagioni su Harret.jpeg")));

  // age row of the infobox (characters only)
  if (["NPC", "NPC-Araldo", "PG"].includes(type)) {
    const next = full.replace(/^(>\s*\|\s*Età\s*\|\s*)`[^`]*`(\s*\|.*)$/gm, `$1\`${AGE}\`$2`);
    if (next !== full) (changes.add("age formula"), (full = next));
  }

  return { text: full, changes: [...changes], same: full === text };
}

// ---------------------------------------------------------------------------
// Plan
// ---------------------------------------------------------------------------
function walkMd(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === ".obsidian" || e.name === ".trash") continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walkMd(p, out);
    else if (e.name.toLowerCase().endsWith(".md")) out.push(p);
  }
  return out;
}
const rel = (p) => path.relative(vault, p).split(path.sep).join("/");

// New notes and templates (scripts/data/vault-new-notes.json): written only when the file does not exist yet.
const newFiles = JSON.parse(fs.readFileSync(new URL("./data/vault-new-notes.json", import.meta.url), "utf8")).filter(
  (f) => !fs.existsSync(path.join(vault, ...f.path.split("/"))),
);

const retire = RETIRE.filter((r) => fs.existsSync(path.join(vault, ...r.split("/"))));
const edits = [];
for (const file of walkMd(vault)) {
  if (retire.includes(rel(file))) continue;
  const text = fs.readFileSync(file, "utf8");
  const r = migrate(text, path.basename(file).replace(/\.md$/i, ""), rel(file));
  if (!r.same) edits.push({ file, ...r });
}

console.log(`Vault: ${vault}\n`);
console.log(`New notes and templates to create: ${newFiles.length}`);
newFiles.forEach((f) => console.log("  + " + f.path));
console.log(`\nFiles to remove (moved to the backup folder): ${retire.length}`);
retire.forEach((r) => console.log("  - " + r));
const counts = {};
edits.forEach((e) => e.changes.forEach((c) => (counts[c] = (counts[c] ?? 0) + 1)));
console.log(`\nNotes to edit: ${edits.length}`);
Object.entries(counts).sort().forEach(([k, v]) => console.log(`  - ${k}: ${v}`));
if (VERBOSE) edits.forEach((e) => console.log(`    ${rel(e.file)}  [${e.changes.join(", ")}]`));

if (retire.length + edits.length + newFiles.length === 0) {
  console.log("\nNothing to do: the vault is already migrated.");
  process.exit(0);
}
if (!APPLY) {
  console.log("\nPreview only. Run with --apply to change the vault.");
  process.exit(0);
}

if (!has("--yes")) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const answer = await new Promise((r) => rl.question("\nApply these changes to the vault? (s/N) ", r));
  rl.close();
  if (!/^(s|si|sì|y|yes)$/i.test(answer.trim())) {
    console.log("Cancelled, nothing changed.");
    process.exit(0);
  }
}

fs.mkdirSync(backupRoot, { recursive: true });
for (const e of edits) {
  const backup = path.join(backupRoot, rel(e.file));
  fs.mkdirSync(path.dirname(backup), { recursive: true });
  fs.copyFileSync(e.file, backup);
  fs.writeFileSync(e.file, e.text, "utf8");
}
for (const f of newFiles) {
  const to = path.join(vault, ...f.path.split("/"));
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.writeFileSync(to, f.content, "utf8");
}
for (const r of retire) {
  const from = path.join(vault, ...r.split("/"));
  const to = path.join(backupRoot, ...r.split("/"));
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.renameSync(from, to);
}
console.log(`\nDone. Originals and removed files are in: ${backupRoot}`);
console.log("Next: check the vault in Obsidian,");
console.log("then: npm run pull:edits, npm run move:note-data, npm run sync:vault -- --apply --prune --push");
