// Renames files/folders whose accents were mangled by unzip ("divinit#U00e0" -> "divinità").
// Usage: npm run fix-names
import fs from "node:fs";
import path from "node:path";

const ROOTS = ["content", path.join("public", "img", "user")];
const MANGLED = /#U([0-9a-fA-F]{4})/g;
const decode = (name) =>
  name.replace(MANGLED, (_, hex) => String.fromCodePoint(parseInt(hex, 16))).normalize("NFC");

let renamed = 0;

function fixDir(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    // Children first, so renaming a folder never invalidates paths we still need.
    if (entry.isDirectory()) fixDir(full);
    const fixed = decode(entry.name);
    if (fixed !== entry.name) {
      const target = path.join(dir, fixed);
      if (fs.existsSync(target)) {
        console.warn(`skip (target exists): ${full}`);
        continue;
      }
      fs.renameSync(full, target);
      console.log(`${entry.name}  ->  ${fixed}`);
      renamed++;
    }
  }
}

for (const root of ROOTS) if (fs.existsSync(root)) fixDir(root);
console.log(renamed ? `Renamed ${renamed} item(s).` : "Nothing to rename.");
