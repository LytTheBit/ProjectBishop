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
2. SQL editor: run, in order and one at a time, the three files in `supabase/migrations/`
   (`0001`, `0002`, `0003`).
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
- Top-level names `admin`, `api`, `login`, `auth`, `modifica`, `nuova-pagina`, `proposte`, `profilo`, `img` are used by the app; a vault folder with one of these names would not be reachable.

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
4. Guest mode, avatars, properties ✔ · 5. Map and Cosmo · 6. Calendars · 7. Obsidian sync.
