# Bishop — campaign wiki

Fantasy wiki for a D&D / Daggerheart campaign, fed by an Obsidian vault.
Stack: Next.js (App Router) + TypeScript, Supabase (phase 2+), Vercel.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

Put your vault's `.md` files in `content/` and your images in `public/img/user/`
(same layout as the old Digital Garden site). Restart `npm run dev` after changing notes.

## Publishing rules

- A note is shown only if its frontmatter has `dg-publish: true`.
- `visibility: dm` hides it from the reader (default is `players`).
- `tags: [gardenEntry]` marks the home page.
- `contentClasses: dg-cards` turns tables (image + link) into cards.

## Supported Obsidian syntax

Wikilinks (`[[Page]]`, `[[Folder/Page#Heading|Alias]]`), image embeds (`![[img.png]]`),
callouts (`> [!warning] Title`), infobox (`> [!infobox|right]`), GFM tables,
inline Dataview `` `= this["Field"]` `` (frontmatter value). Raw HTML is never rendered.

## Layout

- `src/lib/content/` — note loading, slugs, link resolution, backlinks, tree (`NoteSource` is the seam for Supabase).
- `src/lib/markdown/` — Obsidian → HTML pipeline (preprocess, callouts, sanitize).
- `src/components/` — sidebar tree, search palette (Ctrl+K), theme toggle, page shell.
- `supabase/migrations/` — draft schema and RLS for master / player / spectator.

## Roadmap

1. Reader (this) · 2. Accounts and roles · 3. Comments, proposals, PG editor ·
4. Map and Cosmo · 5. Calendars · 6. Obsidian sync.
