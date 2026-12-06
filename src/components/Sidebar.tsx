import Link from "next/link";
import SearchBox from "./SearchBox";
import AccountBadge from "./AccountBadge";
import ThemeToggle from "./ThemeToggle";
import type { Viewer } from "@/lib/auth/roles";
import type { TreeNode } from "@/lib/content/types";

function TreeView({ node, current }: { node: TreeNode; current: string }) {
  if (node.note) {
    const active = node.note.path === current;
    return (
      <li>
        <Link
          href={node.note.url}
          className={active ? "tree-leaf is-current" : "tree-leaf"}
          aria-current={active ? "page" : undefined}
        >
          {node.name}
        </Link>
      </li>
    );
  }
  // Folders open by default only along the path to the current note.
  const open = current.startsWith(node.path + "/");
  return (
    <li>
      <details open={open}>
        <summary>{node.name}</summary>
        <ul>
          {node.children.map((c) => (
            <TreeView key={c.path + (c.note ? "#n" : "")} node={c} current={current} />
          ))}
        </ul>
      </details>
    </li>
  );
}

export default function Sidebar({ viewer, tree, current }: { viewer: Viewer; tree: TreeNode; current: string }) {
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME ?? "Harret";
  return (
    <>
      <input type="checkbox" id="nav-toggle" className="nav-toggle" aria-hidden="true" />
      <header className="topbar">
        <label htmlFor="nav-toggle" className="icon-btn" aria-label="Apri menu">
          ☰
        </label>
        <Link href="/" className="topbar-title">
          {siteName}
        </Link>
        <ThemeToggle />
      </header>

      <nav className="sidebar" aria-label="Indice della wiki">
        <div className="sidebar-head">
          <Link href="/" aria-label={`${siteName} – home`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" alt={siteName} className="logo" />
          </Link>
          <ThemeToggle />
        </div>
        <SearchBox />
        <p className="quick-links">
          <Link href="/cosmo">✦ Cosmo interattivo</Link>
          <br />
          <Link href="/calendario">☾ Calendario di Harret</Link>
        </p>
        <ul className="tree">
          {tree.children.map((c) => (
            <TreeView key={c.path + (c.note ? "#n" : "")} node={c} current={current} />
          ))}
        </ul>
        <AccountBadge viewer={viewer} />
      </nav>
    </>
  );
}
