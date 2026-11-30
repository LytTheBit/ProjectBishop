import type { Metadata } from "next";
import { notFound } from "next/navigation";
import NoteShell from "@/components/NoteShell";
import { extractToc, getVault } from "@/lib/content/vault";
import { renderNote } from "@/lib/markdown/render";

type Params = { slug?: string[] };

export const dynamicParams = false;

export async function generateStaticParams(): Promise<Params[]> {
  const vault = await getVault();
  return vault.notes.map((n) => ({ slug: n.isHome ? [] : n.slug.split("/") }));
}

async function findNote(params: Promise<Params>) {
  const { slug = [] } = await params;
  const vault = await getVault();
  const note = slug.length ? vault.bySlug.get(slug.join("/")) : vault.home;
  return { vault, note };
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { note } = await findNote(params);
  return note && !note.isHome ? { title: note.title } : {};
}

export default async function NotePage({ params }: { params: Promise<Params> }) {
  const { vault, note } = await findNote(params);
  if (!note) notFound();

  const html = await renderNote(note, vault);
  return (
    <NoteShell
      tree={vault.tree}
      note={note}
      html={html}
      toc={extractToc(note.body)}
      backlinks={vault.backlinks.get(note.path) ?? []}
    />
  );
}
