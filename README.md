# Bishop — campaign wiki

Fantasy wiki for a D&D / Daggerheart campaign, fed by an Obsidian vault.
Stack: Next.js (App Router) + TypeScript, Supabase (accounts and data), Vercel.

## Run it locally

```bash
npm install
cp .env.example .env.local     # Windows: copy .env.example .env.local
npm run dev                    # http://localhost:3000
```

Put your vault's `.md` files in `content/` and images in `public/img/user/`
(same layout as the old Digital Garden site). Restart `npm run dev` after changing notes.
If file names show things like `divinit#U00e0`, run `npm run fix-names` once.

### Without Supabase (reading only)
In `.env.local` set `AUTH_DISABLED=true` (and optionally `DEV_ROLE=player|spectator|pending`
to preview what that role sees). Comments, editing and proposals need the database and are
hidden in this mode. Refused on Vercel.

## Set up Supabase (accounts, comments, proposals, avatars)

1. Create a project on supabase.com. In the creation form tick **Grant API access to new tables
   automatically** and **Enable RLS on new tables automatically**, and keep **Enable Data API**.
2. SQL editor: run, in order and one at a time, the files in `supabase/migrations/`
   (`0001` to `0006`; run any new one when it appears).
3. Project Settings > API Keys: copy the project URL (Connect button) into `NEXT_PUBLIC_SUPABASE_URL`,
   the publishable key into `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and the **secret** key into
   `SUPABASE_SERVICE_ROLE_KEY` (server-only: never commit it, never prefix it with `NEXT_PUBLIC_`).
4. Comment out `AUTH_DISABLED` and `DEV_ROLE` in `.env.local`, restart `npm run dev`.
5. Authentication > Providers > Email: for a small group you can turn off "Confirm email".
6. Sign up on `/login`, then make yourself master in the SQL editor (click an empty spot first, so no
   text is selected, then Run):
   `update public.profiles set role = 'master' where lower(email) = lower('your@email.here');`
   The master is also the administrator: there is no separate admin role.

On Vercel add the same env vars (plus `NEXT_PUBLIC_SITE_URL`), and in Supabase
Authentication > URL Configuration add `https://your-site/auth/callback` to the redirect URLs.

## Who can do what

| | guest | pending | spectator | player | master |
|---|---|---|---|---|---|
| read the world (`public` pages) | yes | yes | yes | yes | yes |
| read pages about real people (`players`) | no | no | no | yes | yes |
| read `dm` pages | no | no | no | no | yes |
| comment | no | no | yes | yes | yes |
| propose edits / new pages | no | no | no | yes | , |
| edit own character sheet directly | no | no | no | yes | , |
| edit/create anything, review proposals, manage users | no | no | no | no | yes |

A **guest** ("ospite") is anyone without an account: the login page has a "continue as guest" link.
A **pending** account (just signed up) is treated as a guest until the master approves it.

### Page visibility
Decided in this order: the page's own `visibility: public | players | dm`, then the page's
Template, then its folder, then the default. The rules live in `config/visibility-rules.yaml`
(by default pages with Template `Persona Reale` and the `Giocatori/` folder are `players`; everything
else is `public`). Photos in `public/img/user/(0) Immagini/Giocatori/` are protected the same way
(see `PRIVATE_IMAGE_PREFIXES`).

## Properties

Write them in Obsidian as usual. `config/note-types.yaml` describes each page type (the `Template`
property) and its fields, and the site uses it for:

- **Automatic infobox** on pages of a known type (a hand-written `> [!infobox]` still wins):
  links become links, lists become lists, dates are formatted, `Immagine` becomes the picture.
- **Typed form in the web editor**: date picker, number, checkbox, page search for links. Fields marked
  `readonly` only the master can change; `masterOnly` fields (secrets) never reach players or guests.
- **Automatic lists**, in any page:

````
```lista
tipo: Sessione - riassunto
Campagna: this
ordina: Sessione numero
mostra: Sessione numero, Data sessione
```
````

  `tipo` is required; any other `Property: value` line is a filter (`this`, a `[[link]]` or a text);
  `ordina` (prefix `-` for descending), `mostra`, `limite` and `formato: elenco|tabella` are optional.
  Only pages the viewer is allowed to see are listed.

Dates: use `2026-11-15` (Obsidian's Date type); `15/11/2026` is also understood.

## Images

The site looks for images in **`public/img/user/`** (the old Digital Garden site called it
`src/site/img/user/`). Keep the same folder names as in your vault, e.g. `public/img/user/(0) Immagini/...`.
Copy them with Explorer, or with the helper (it skips files already there):

```bash
npm run copy-images -- "C:\path\to\old-site\src\site\img\user\(0) Immagini"
```

Restart `npm run dev` afterwards (the image list is read at start-up). Embeds (`![[Foto.png]]`) find an
image by its file name, so names must be unique. Before publishing, compress the images or move them to
a storage service: hundreds of MB inside the repository and every deploy is a lot.

## Maps

An interactive map is a fenced block in a note:

````
```mappa
{
  "width": 1600, "height": 2263, "zoomOut": 1,
  "layers": [
    {"label": "Politica", "image": "Mappa-Politica.png"},
    {"label": "Geografica", "image": "Mappa-Geografica.png"}
  ],
  "tags": {
    "Città": {"icon": "building-community", "color": "#8b5a2b"},
    "Regni": {"kind": "region", "color": "#c9302c", "fillColor": "#e8a33d"}
  },
  "markers": [
    {"name": "Castel Wissen", "x": 520, "y": 520, "tag": "Città", "link": "[[Accademia di Wissen]]", "note": "Sede dell'Accademia"}
  ],
  "regions": [
    {"name": "Regno del Nord", "tag": "Regni", "points": [{"x":200,"y":300},{"x":700,"y":300},{"x":700,"y":700}], "link": "[[Il Regno]]"}
  ]
}
```
````

- **Layers**: maps replace each other (one visible at a time). All must have the
  same proportions; `x`/`y` are pixels of the first base map. `image` is a file name from `public/img/user`.
- **Tags** group points or regions; the map shows a button per tag to show/hide it. A tag can set a default
  `icon` (see `src/lib/maps/icons.ts`, 43 Tabler icons), `color` and `fillColor`; an item can override them.
- **link** is a `[[page]]`, a site path, an old permalink or an https address; links to pages a visitor cannot
  see are dropped. `"visibility": "players"` or `"dm"` on an item hides it from other roles.
- Old notes with the raw `<div id="map-canvas">` + `<script id="map-data">` (size in `mapWidth`/`mapHeight`)
  keep working: they are converted on the fly.

**Editor** (master only, `/admin/mappe`): add layers, draw points and regions (new vertices snap to existing
ones, so shared borders stay exact), pick icons and colours, link pages, organise tags, then copy the
generated block into the note. Your work is kept in the browser while you edit; the note is the source of truth.

## Cosmo

`public/cosmo.html` is the interactive Cosmo (three.js, served from `public/vendor/`). It is at `/cosmo`,
and any note can show a small version with a `cosmo` block (optional `altezza: 500`). Which page each body
opens is set in `config/cosmo-links.yaml`; bodies whose page is missing or not visible simply have no link.

## How web edits work

Your vault files stay the source of truth. A web edit (approved proposal, master edit, or a
player's edit of their own sheet) is saved in the database and laid over the file when the page
is rendered: the text and any changed properties. Tags and visibility are managed in Obsidian.

If you change that note's file afterwards (e.g. in Obsidian, then redeploy), the web edit is
ignored as **stale** and your file wins; a pending proposal for it can no longer be published and
the author must redo it. Pages created from the web live only in the database until the Obsidian
sync (phase 6) brings them back into the vault. Assign sheets to players at `/admin/schede`
(notes under `Personaggi/PG/`, or `PG_PATH_PREFIX`).

## Profile pictures

Each account can upload a picture at `/profilo`: it is cropped to a square, shrunk to 256 px and
stored in the public `avatars` bucket. The ring around it shows the role: gold master, silver
player, bronze spectator.

## Known limits

- Files in `public/img/` are reachable by direct URL regardless of the note they belong to, except
  the folders in `PRIVATE_IMAGE_PREFIXES`. Other private images will move to Supabase Storage later.
- Avatars are public (they appear next to comments that guests can read).
- Keep the GitHub repo **private**: `content/` holds the DM notes.
- Top-level names `admin`, `api`, `login`, `auth`, `modifica`, `nuova-pagina`, `proposte`, `profilo`, `cosmo`, `vendor`, `img` are used by the app; a vault folder with one of these names would not be reachable.

## Publishing rules

- A note is shown only if its frontmatter has `dg-publish: true`.
- `tags: [gardenEntry]` marks the home page.
- `contentClasses: dg-cards` turns tables (image + link) into cards.

## Supported Obsidian syntax

Wikilinks (`[[Page]]`, `[[Folder/Page#Heading|Alias]]`), image embeds (`![[img.png]]`),
callouts (`> [!warning] Title`), infobox (`> [!infobox|right]`), GFM tables,
inline Dataview `` `= this["Field"]` ``. Raw HTML is never rendered.

## Layout

- `src/lib/content/` — note loading, slugs, link resolution, backlinks, tree, web-edit overlay.
- `src/lib/auth/`, `src/lib/supabase/`, `src/lib/data/`, `src/middleware.ts` — viewer, roles, permissions, database access.
- `src/lib/markdown/` — Obsidian → HTML pipeline.
- `src/lib/properties/` — page types, typed values, editor form helpers. `config/` — page types and visibility rules.
- `src/app/` — `login`, `profilo`, `admin/users`, `admin/schede`, `modifica`, `nuova-pagina`, `proposte`, `auth/callback`.
- `supabase/migrations/` — schema and row-level security.

## Roadmap

1. Reader ✔ · 2. Accounts and roles ✔ · 3. Comments, proposals, sheet editing ✔ ·
4. Guest mode, avatars, properties ✔ · 5. Map and Cosmo ✔ · 6. Calendars · 7. Obsidian sync.

## Cosmo, palette and layout notes

- **Cosmo link**: `[[Mappamondo]]` opens a page with the interactive Cosmo. The old Digital Garden stub
  (a script redirecting to `cosmo-harret.html`) is converted automatically; any note can also hold a
  ```` ```cosmo ```` block with `altezza: 780` (pixels) and `pannello: sì` (keeps the layer panel).
- **Fade**: `/cosmo.html?fade=<rem>` is used by the page (7) and the embeds (2.5). The host iframe is larger than the
  visible scene by that margin (and by the page padding at the sides) and an eased mask dissolves the margin into
  the page background (`.cosmo-frame` in `globals.css`). `cosmo.html` moves its panel inside the clear area.
- **Map editor**: colours come from a fixed palette of 12 colours x 3 shades (`src/lib/maps/palette.ts`; old custom
  hex values keep working and show as "personalizzato"); icons and colours open on click; help texts are folded
  (`Hint.tsx`). A new map starts with the tags Città, Luoghi (points) and Regni, Montagne, Boschi, Oceani (regions).
  There are no overlay layers: old blocks with `"overlay": true` layers simply skip them.
- **Layout**: navigation far left, the article centred (max 70rem), "in this page" far right (`.shell` grid). The root
  font size grows on very wide screens. Scrollbars are themed (slim brass thumb) in `globals.css`.
- **Images in notes** (`src/lib/markdown/imageOptions.ts`), Obsidian style, options combine in any order:
  `![[map.png|300]]` width in px, `|300x200` cropped box, `|40%` share of the column, `|left` `|right` `|center`,
  `|small` `|medium` `|large` `|full`. The same works in the alt text of a normal image (`![text|right|300](url)`)
  or after a `#` (`![[map.png#right]]`).
- **Cards**: the whole card is clickable (the name link is stretched over it).
- A lone `\` line ending a paragraph is not shown (see `src/lib/markdown/strayBackslash.ts`).

## Images and PDFs from the editor

In the page editor, **Immagine** / **PDF** (or drag & drop, or paste) uploads the file to the `uploads`
bucket (migration `0004`) and inserts `![[up:<user id>/<name>.<ext>]]` at the cursor.

- Images are shrunk to 1600 px and re-encoded (WebP) in the browser; GIFs up to 8 MB; PDFs up to 25 MB.
- Image options work as usual: `![[up:...|300|right]]`.
- A PDF becomes a book you can leaf through (pdf.js + StPageFlip, first 80 pages), with a link to the full file.
- Only players and the master can upload. Files are public-by-URL with unguessable names (like avatars);
  a file never shown on a page you cannot see is not discoverable. Files of rejected proposals stay in storage.

## In-game calendar

`/calendario` shows the calendar of Harret (12 months x 30 days, 6-day weeks, 6 seasons, years D.I./P.I.).
Rules live in `src/lib/calendar/harret.ts`; the in-game "today" in `config/calendar.yaml`.

- Pages of type **Sessione**, **Evento**: `Inizio in game` and `Fine in game` (`DD/MM/YYYY`, end optional).
- Pages with `Data annuale` / `Fine annuale` (`DD/MM`, type **Evento**, folder `Lore/Tempo/Eventi/`) repeat every year (feasts).
- A page titled `(Folder name)` inside a folder is that folder's index page: the folder links to it in the sidebar.
- The editor can rename and move a page (migrations `0005`, `0006`); old links and URLs keep working.
- Pages of type **PG**: `Compleanno` (`DD/MM`) and `Anno di nascita` (the age is shown).
- The editor has day / month / year pickers for these fields (types `gdate` and `gday` in `config/note-types.yaml`).
- A page may set a numeric `Ordine` property to be listed in that order in the sidebar.

## DM-only boxes

```
> [!DM] Optional title
> Text only the master can read.
```

(`> ![DM]` works too; a box ends at the first blank line.) The master sees a violet box. For everyone
else the box is cut out on the server (`src/lib/content/dmBlocks.ts`): it is not in the page, the
search index, the backlinks or the editor. A `%%DM#n%%` marker stays in its place so a player's edit
does not delete it; the box is put back when the edit is saved or approved. The editor has a
"Riquadro DM" button for the master.

## Publishing the Obsidian vault (vault -> site)

The vault is the source of truth. `npm run sync:vault` copies its published part into the project:

```powershell
# once: put the vault path in .env.local
#   VAULT_PATH=C:\Users\Utente\OneDrive\Obsidian\Harret
npm run sync:vault                      # preview: shows what would change, writes nothing
npm run sync:vault -- --apply           # copy notes (content/) and images (public/img/user/)
npm run sync:vault -- --apply --prune   # also remove what is no longer in the vault
npm run sync:vault -- --apply --push    # then git add / commit / push (Vercel redeploys)
```

- Notes: every page with `dg-publish: true`, copied as written in Obsidian (same sub-folders).
- Images: only the ones the published notes mention, downscaled to 1600 px and recompressed (name and
  format are kept, so `![[name.png]]` still works). Results are cached in `.sync-cache.json`.
- The report lists broken frontmatter, missing images, links to unpublished pages and Dataview code.

## Bringing web edits back into the vault (site -> vault)

Edits approved on the site live in Supabase. `npm run pull:edits` writes them into the Obsidian vault.
Run it **before** `sync:vault`: a page changed by the sync makes older web edits of that page obsolete.

```powershell
npm run pull:edits                          # preview: lists what would change, writes nothing
npm run pull:edits -- --apply               # asks for confirmation, then writes the vault
npm run pull:edits -- --dismiss <id>        # mark a conflicting edit as done after merging it by hand
npm run sync:vault -- --apply --prune --push   # then publish (--prune removes the old names)
```

- Text, properties (patched in place, the rest of the frontmatter is untouched) and new pages.
- Renames and moves: the file is renamed or moved, `[[Old]]` becomes `[[New]]` in the other notes (link text and
  `#section` are kept; links with a folder keep it and get the new path), and the old name is added to `aliases`.
- Images uploaded from the editor are downloaded to the `Allegati dal sito` folder of the vault and the embed becomes
  `![[name.webp]]`. PDFs stay `![[up:...]]` embeds (the site reads them from Supabase).
- If the vault page changed after the web edit it is a conflict: nothing is overwritten, the site's version is saved
  in `pull-conflicts/` (git-ignored). Originals are copied to `pull-backup/` before every write.
- Needs migration `0007_pull_support.sql` (run it before deploying the code that saves the starting text of each edit).

## Deploying on Vercel

1. vercel.com > Add New > Project > import the GitHub repo (framework: Next.js, nothing to change).
2. Environment Variables (Production and Preview), from `.env.example`:
   `NEXT_PUBLIC_SITE_NAME`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`,
   `SUPABASE_SERVICE_ROLE_KEY` (mark it Sensitive), `NEXT_PUBLIC_SITE_URL` (the site's address).
   Do NOT set `AUTH_DISABLED` or `DEV_ROLE`. `NEXT_PUBLIC_*` values are baked in at build time: redeploy after changing them.
3. Supabase > Authentication > URL Configuration: Site URL = the site's address; add `https://<address>/**`
   (and keep `http://localhost:3000/**`) to Redirect URLs.
4. Set `CRON_SECRET` (any long random string, Production only). `vercel.json` runs `/api/keepalive` every
   day at 06:00 UTC: a tiny database query that stops the free Supabase project from being paused after
   a week of inactivity. Without the secret the endpoint answers 503 and the pause protection does nothing.
   Check it in Vercel > Project > Settings > Cron Jobs (Run button) or in the function logs.
5. The site reads `content/` and `config/` from disk at runtime: `next.config.mjs` lists them for the
   serverless functions (and keeps `public/` out of them). `scripts/build-image-index.mjs` writes the
   image list (`src/generated/`, not committed) before `dev`, `build` and `typecheck`.

## Dataview

The site runs the common part of Obsidian's Dataview (`src/lib/markdown/dataview.ts`) when a page is shown:
`TABLE [WITHOUT ID]` / `LIST`, `FROM` (folders, #tags, and/or), `WHERE`, `SORT`, `LIMIT`, and the functions
`contains`, `icontains`, `startswith`, `endswith`, `length`, `lower`, `upper`, `default`, `choice`.
It only sees the pages the visitor may see. `GROUP BY`, `FLATTEN`, `TASK`, `CALENDAR` and `dataviewjs` are not run
(the master sees a warning in their place). A page with `cssclasses: dg-cards` shows its tables as cards.
