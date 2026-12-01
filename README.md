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

## Set up Supabase (accounts, comments, proposals)

1. Create a project on supabase.com.
2. SQL editor: run, in order, `supabase/migrations/0001_profiles_and_roles.sql`
   then `supabase/migrations/0002_comments_and_revisions.sql`.
3. Project Settings > API: copy the project URL and the anon/publishable key into
   `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and the **service_role / secret**
   key into `SUPABASE_SERVICE_ROLE_KEY` (server-only, never commit it, never prefix it with `NEXT_PUBLIC_`).
4. Comment out `AUTH_DISABLED` in `.env.local`, restart `npm run dev`.
5. Authentication > Providers > Email: for a small group you can turn off "Confirm email".
6. Sign up on `/login`, then make yourself master in the SQL editor:
   `update public.profiles set role = 'master' where email = 'your@email.here';`
   The master is also the administrator: there is no separate admin role.

On Vercel add the same env vars (plus `NEXT_PUBLIC_SITE_URL`), and in Supabase
Authentication > URL Configuration add `https://your-site/auth/callback` to the redirect URLs.

## Who can do what

| | guest / pending | spectator | player | master |
|---|---|---|---|---|
| read public notes | yes | yes | yes | yes |
| read `players` notes (default) | no | yes | yes | yes |
| read `dm` notes | no | no | no | yes |
| comment | no | no | yes | yes |
| propose an edit / a new page | no | no | yes | — |
| edit own character sheet directly | no | no | yes | — |
| edit / create anything directly, review proposals, manage users | no | no | no | yes |

Per note: `visibility: public | players | dm` in the frontmatter (default `DEFAULT_VISIBILITY`, `players`).

## How web edits work

Your vault files stay the source of truth. A web edit (approved proposal, master edit, or a
player's edit of their own sheet) is saved in the database and laid over the file when the
page is rendered. Only the Markdown body can be edited from the web, not the frontmatter.

If you change the same note's file afterwards (e.g. edit it in Obsidian and redeploy), the web
edit is ignored as **stale** and your file wins; a pending proposal for it can no longer be
published and the author must redo it. Pages created from the web live only in the database
until the Obsidian sync (phase 6) brings them back into the vault.

Assign sheets to players at `/admin/schede` (notes under `Personaggi/PG/`, or `PG_PATH_PREFIX`).

## Known limits

- Files in `public/img/` are reachable by direct URL regardless of the note they belong to
  (private images will move to Supabase Storage later).
- Keep the GitHub repo **private**: `content/` holds the DM notes.
- Top-level names `admin`, `api`, `login`, `auth`, `modifica`, `nuova-pagina`, `proposte`, `img`
  are used by the app; a vault folder with one of these names would not be reachable.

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
- `src/app/` — `login`, `admin/users`, `admin/schede`, `modifica`, `nuova-pagina`, `proposte`, `auth/callback`.
- `supabase/migrations/` — schema and row-level security.

## Roadmap

1. Reader ✔ · 2. Accounts and roles ✔ · 3. Comments, proposals, sheet editing ✔ ·
4. Map and Cosmo · 5. Calendars · 6. Obsidian sync.
