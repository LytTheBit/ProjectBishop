import { NextResponse } from "next/server";
import { getVault } from "@/lib/content/vault";

export const dynamic = "force-static";

/** Plain-text version of a note body, good enough for full-text search. */
function toPlainText(md: string): string {
  return md
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[\[[^\]]*\]\]|!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[\[([^\]|\\#]+)(?:#[^\]|\\]+)?(?:\\?\|([^\]]+))?\]\]/g, (_, t: string, a?: string) => a ?? t)
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[>#*_`|~-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export async function GET() {
  const vault = await getVault();
  return NextResponse.json(
    vault.notes.map((n) => ({
      id: n.path,
      title: n.title,
      path: n.path,
      url: n.url,
      text: toPlainText(n.body).slice(0, 4000),
    })),
  );
}
