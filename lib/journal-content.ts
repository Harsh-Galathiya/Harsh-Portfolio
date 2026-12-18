import { journal } from "@/content/site";
import articleSources from "@/content/journal.generated.json";

export type ArticleBlock = { type: "heading"; text: string; id: string } | { type: "paragraph"; text: string } | { type: "list"; items: string[] };
export function getJournalContent(slug: string) {
  if (!journal.some(post => post.slug === slug)) throw new Error("Unknown article");
  const article = articleSources[slug as keyof typeof articleSources];
  if (!article) throw new Error("Article body is missing");
  const source = article.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "").trim();
  const blocks: ArticleBlock[] = source.split(/\r?\n\s*\r?\n/).map(part => {
    if (part.startsWith("## ")) {
      const text = part.slice(3).trim();
      return { type: "heading", text, id: text.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"") };
    }
    if (part.startsWith("- ")) return { type: "list", items: part.split(/\r?\n/).map(line => line.replace(/^- /,"")) };
    return { type: "paragraph", text: part.replace(/\r?\n/g," ") };
  });
  return { blocks, headings: blocks.filter((block): block is Extract<ArticleBlock,{type:"heading"}> => block.type === "heading"), wordCount: source.split(/\s+/).length };
}
