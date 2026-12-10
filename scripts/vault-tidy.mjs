#!/usr/bin/env node
// One-off cleanup of the Obsidian vault (December 2026 reorganisation).
//
//   npm run tidy:vault                 preview: lists what would change, writes nothing
//   npm run tidy:vault -- --verbose    preview with every file listed
//   npm run tidy:vault -- --apply      asks for confirmation, then changes the vault
//   npm run tidy:vault -- --apply --yes   no confirmation
//   --vault "C:\path\to\vault"         default: VAULT_PATH from .env.local
//
// What it does:
//   1. Retires old files: they are MOVED (not deleted) to pull-backup/tidy-<date>/,
//      keeping their relative path. Old templates, the stale Lore/Tempo/Eventi folder, etc.
//   2. Renames the folder Fazioni/Organizazioni -> Fazioni/Organizzazioni (merging if the
//      new folder already exists, e.g. because the overlay zip was extracted first).
//   3. Edits frontmatter in every note, line by line (everything else stays byte-identical,
//      CRLF included):
//        - removes `dg-note-icon` (the `Template` property already says the same thing)
//        - "[[0-Template/Off game/Campagna]]" -> "[[Campagna]]"
//        - `Sognantore:` -> `Sognatore:`
//        - every "(Folder).md" index note gets `Template: "[[Indice]]"`
//
// Safe to run more than once: a second run finds nothing to do.

import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";

const args = process.argv.slice(2);
const has = (flag) => args.includes(flag);
function option(name) {
  const i = args.indexOf("--" + name);
  return i >= 0 ? args[i + 1] : undefined;
}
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
const backupRoot = path.resolve("pull-backup", `tidy-${stamp}`);

// ---------------------------------------------------------------------------
// 1. Files and folders to retire (paths relative to the vault, forward slashes)
// ---------------------------------------------------------------------------
const RETIRE = [
  "(0) Template/Dio.md",
  "(0) Template/Gruppi",
  "(0) Template/Oggetto.md",
  "(0) Template/Persona Reale.md",
  "(0) Template/Sessione X - Riassunto.md",
  "(0) Template/Specie",
  "Lore/Tempo/Eventi", // stale copy with JSON frontmatter; the new folder is /Eventi
  "Lore/Tempo/Notte senza stelle.md", // now Eventi/Notte senza stelle.md
  "Fazioni/Fazioni.md", // now Fazioni/(Fazioni).md
  ".png.md", // empty stray file
];

// ---------------------------------------------------------------------------
// 2. Folder renames
// ---------------------------------------------------------------------------
const RENAMES = [["Fazioni/Organizazioni", "Fazioni/Organizzazioni"]];

// ---------------------------------------------------------------------------
// helpers
// ---------------------------------------------------------------------------
const abs = (rel) => path.join(vault, ...rel.split("/"));
const rel = (p) => path.relative(vault, p).split(path.sep).join("/");

function walkMd(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".obsidian" || entry.name === ".trash") continue;
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walkMd(p, out);
    else if (entry.name.toLowerCase().endsWith(".md")) out.push(p);
  }
  return out;
}

function moveInto(src, dest) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  try {
    fs.renameSync(src, dest);
  } catch {
    // different drive or OneDrive lock: copy then delete
    fs.cpSync(src, dest, { recursive: true });
    fs.rmSync(src, { recursive: true, force: true });
  }
}

/** Moves every file of `from` into `to`, keeping existing files in `to` (they win). */
function mergeFolder(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    const s = path.join(from, entry.name);
    const d = path.join(to, entry.name);
    if (entry.isDirectory()) mergeFolder(s, d);
    else if (!fs.existsSync(d)) moveInto(s, d);
    else moveInto(s, path.join(backupRoot, rel(s))); // duplicate: keep a copy in the backup
  }
  fs.rmSync(from, { recursive: true, force: true });
}

const INDEX_NAME = /^\([^()]+\)\.md$/;

/** Returns the new text, or null if nothing changes. */
function tidyText(text, fileName) {
  const eol = text.includes("\r\n") ? "\r\n" : "\n";
  const lines = text.split(/\r?\n/);
  if (lines[0].trim() !== "---") {
    // no frontmatter: only index notes need one
    if (!INDEX_NAME.test(fileName)) return null;
    return ["---", 'Template: "[[Indice]]"', "---", ...lines].join(eol);
  }
  const end = lines.findIndex((l, i) => i > 0 && l.trim() === "---");
  if (end < 0) return null;

  const changes = [];
  let fm = lines.slice(1, end);

  const before = fm.length;
  fm = fm.filter((l) => !/^dg-note-icon\s*:/.test(l));
  if (fm.length !== before) changes.push("dg-note-icon");

  fm = fm.map((l) => {
    let n = l.replace("[[0-Template/Off game/Campagna]]", "[[Campagna]]");
    n = n.replace(/^Sognantore(\s*):/, "Sognatore$1:");
    if (n !== l) changes.push(n.startsWith("Sognatore") ? "Sognatore" : "Campagna link");
    return n;
  });

  if (INDEX_NAME.test(fileName)) {
    const i = fm.findIndex((l) => /^(Template|Tipo)\s*:/.test(l));
    const wanted = 'Template: "[[Indice]]"';
    if (i < 0) {
      fm.push(wanted);
      changes.push("Template Indice");
    } else if (fm[i].trim() !== wanted) {
      fm[i] = wanted;
      changes.push("Template Indice");
    }
  }

  if (changes.length === 0) return null;
  return { text: [lines[0], ...fm, ...lines.slice(end)].join(eol), changes };
}

// ---------------------------------------------------------------------------
// plan
// ---------------------------------------------------------------------------
const retire = RETIRE.filter((r) => fs.existsSync(abs(r)));
const renames = RENAMES.filter(([from]) => fs.existsSync(abs(from)));
const retiredAbs = retire.map(abs);

const edits = [];
for (const file of walkMd(vault)) {
  if (retiredAbs.some((r) => file === r || file.startsWith(r + path.sep))) continue;
  const text = fs.readFileSync(file, "utf8");
  const res = tidyText(text, path.basename(file));
  if (!res) continue;
  if (typeof res === "string") edits.push({ file, text: res, changes: ["Template Indice"] });
  else edits.push({ file, ...res });
}

// ---------------------------------------------------------------------------
// report
// ---------------------------------------------------------------------------
console.log(`Vault: ${vault}\n`);
console.log(`Files/folders to retire (moved to the backup folder): ${retire.length}`);
retire.forEach((r) => console.log("  - " + r));
console.log(`\nFolders to rename: ${renames.length}`);
renames.forEach(([a, b]) => console.log(`  - ${a} -> ${b}`));

const counts = {};
edits.forEach((e) => e.changes.forEach((c) => (counts[c] = (counts[c] ?? 0) + 1)));
console.log(`\nNotes to edit: ${edits.length}`);
Object.entries(counts).forEach(([k, v]) => console.log(`  - ${k}: ${v}`));
if (VERBOSE) edits.forEach((e) => console.log(`    ${rel(e.file)}  [${e.changes.join(", ")}]`));

if (retire.length + renames.length + edits.length === 0) {
  console.log("\nNothing to do: the vault is already tidy.");
  process.exit(0);
}
if (!APPLY) {
  console.log("\nPreview only. Run with --apply to change the vault.");
  process.exit(0);
}

async function confirm() {
  if (has("--yes")) return true;
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const answer = await new Promise((r) => rl.question("\nApply these changes to the vault? (s/N) ", r));
  rl.close();
  return /^(s|si|sì|y|yes)$/i.test(answer.trim());
}

if (!(await confirm())) {
  console.log("Cancelled, nothing changed.");
  process.exit(0);
}

// ---------------------------------------------------------------------------
// apply
// ---------------------------------------------------------------------------
fs.mkdirSync(backupRoot, { recursive: true });

// edits first (backup of each original), so a retired path is never touched
for (const e of edits) {
  const backup = path.join(backupRoot, rel(e.file));
  fs.mkdirSync(path.dirname(backup), { recursive: true });
  fs.copyFileSync(e.file, backup);
  fs.writeFileSync(e.file, e.text, "utf8");
}
for (const r of retire) moveInto(abs(r), path.join(backupRoot, ...r.split("/")));
for (const [from, to] of renames) {
  if (fs.existsSync(abs(to))) mergeFolder(abs(from), abs(to));
  else moveInto(abs(from), abs(to));
}

console.log(`\nDone. Originals and retired files are in: ${backupRoot}`);
console.log("Next: extract the overlay zip into the vault (if you haven't yet), check it in Obsidian,");
console.log("then: npm run sync:vault -- --apply --prune --push");
