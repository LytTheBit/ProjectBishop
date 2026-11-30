import Link from "next/link";
import Sidebar from "./Sidebar";
import type { Note, TreeNode } from "@/lib/content/types";

interface Props {
  tree: TreeNode;
  note?: Note;
  html?: string;
  toc?: { depth: number; text: string; id: string }[];
  backlinks?: Note[];
  children?: React.ReactNode;
}

export default function NoteShell({ tree, note, html, toc = [], backlinks = [], children }: Props) {
  return (
    <div className="shell">
      <Sidebar tree={tree} current={note?.path ?? ""} />

      <main className="main">
        {note && !note.isHome && <p className="crumbs">{note.path.split("/").slice(0, -1).join(" › ")}</p>}
        {note && !note.isHome && <h1 className="page-title">{note.title}</h1>}
        {note && html !== undefined && (
          <article
            className={["prose", ...note.contentClasses].join(" ")}
            dangerouslySetInnerHTML={{ __html: html }}
          />
        )}
        {children}
      </main>

      <aside className="rail" aria-label="In questa pagina">
        {toc.length > 0 && (
          <section>
            <h2>In questa pagina</h2>
            <ul className="toc">
              {toc.map((h) => (
                <li key={h.id} style={{ paddingLeft: `${(h.depth - 2) * 0.9}rem` }}>
                  <a href={`#${h.id}`}>{h.text}</a>
                </li>
              ))}
            </ul>
          </section>
        )}
        {backlinks.length > 0 && (
          <section>
            <h2>Citata in</h2>
            <ul className="backlinks">
              {backlinks.map((b) => (
                <li key={b.path}>
                  <Link href={b.url}>{b.title}</Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </aside>
    </div>
  );
}
