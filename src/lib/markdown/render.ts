import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSanitize, { defaultSchema, type Options as SanitizeOptions } from "rehype-sanitize";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import { visit } from "unist-util-visit";
import type { Element, Root } from "hast";
import { remarkCallouts } from "./callouts";
import { preprocess } from "./preprocess";
import type { Note } from "@/lib/content/types";
import type { Vault } from "@/lib/content/vault";

/** Marks wikilinks (resolved / dead) so CSS can style them; dead ones lose their href. */
function rehypeWikilinks() {
  return (tree: Root) => {
    visit(tree, "element", (node: Element) => {
      if (node.tagName !== "a") return;
      const title = node.properties?.title;
      if (title === "wikilink") {
        node.properties = { ...node.properties, className: ["wikilink"], title: undefined };
      } else if (title === "wikilink-dead") {
        node.tagName = "span";
        node.properties = { className: ["wikilink-dead"], title: "Pagina non ancora scritta" };
      }
    });
  };
}

const textLength = (node: any): number =>
  node.type === "text" ? String(node.value).length : (node.children ?? []).reduce((n: number, c: any) => n + textLength(c), 0);

/** Runs after sanitizing: lazy images, readable alt text, safe external links, drop-cap class. */
function rehypeFinish() {
  return (tree: Root) => {
    // Illuminated initial only on a genuinely long opening paragraph.
    const first = tree.children.find((c): c is Element => c.type === "element" && c.tagName === "p");
    if (first && textLength(first) >= 120) {
      first.properties = { ...first.properties, className: ["has-dropcap"] };
    }
    visit(tree, "element", (node: Element) => {
      if (node.tagName === "img") {
        const alt = String(node.properties?.alt ?? "");
        node.properties = {
          ...node.properties,
          alt: alt.split("|").pop()?.replace(/\.\w+$/, "") ?? "",
          loading: "lazy",
        };
      }
      if (node.tagName === "a") {
        const href = String(node.properties?.href ?? "");
        if (/^https?:\/\//.test(href)) {
          node.properties = { ...node.properties, target: "_blank", rel: ["noopener", "noreferrer"] };
        }
      }
    });
  };
}

// Raw HTML in notes is never parsed (remark-rehype drops it); the schema below only
// widens what our own plugins emit (`aside` for infoboxes, `className` for styling).
// Players cannot inject attributes or tags through markdown.
const withoutClassRules = (rules: unknown[] = []) =>
  rules.filter((r) => !(Array.isArray(r) && r[0] === "className"));

const schema: SanitizeOptions = {
  ...defaultSchema,
  tagNames: [...(defaultSchema.tagNames ?? []), "aside"],
  attributes: {
    ...defaultSchema.attributes,
    // default `a` only allows className for footnote backrefs, which would drop ours
    a: [...withoutClassRules(defaultSchema.attributes?.a), "className"] as never,
    "*": [...withoutClassRules(defaultSchema.attributes?.["*"]), "className"] as never,
  },
};

export async function renderNote(note: Note, vault: Vault): Promise<string> {
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkCallouts)
    .use(remarkRehype)
    .use(rehypeWikilinks)
    .use(rehypeSanitize, schema)
    .use(rehypeSlug)
    .use(rehypeFinish)
    .use(rehypeStringify)
    .process(preprocess(note, vault));
  return String(file);
}
