import fs from "node:fs";
import path from "node:path";
import ts from "typescript";
import { seo, journal, siteUrl } from "../content/site";

const failures: string[] = [];
const assert = (condition: boolean, message: string) => { if (!condition) failures.push(message); };
const pages = [...Object.values(seo), ...journal.map(post => ({ path: `/thoughts/${post.slug}`, title: post.title, description: post.description }))];
for (const page of pages) {
  assert(page.title.length <= 60, `${page.path}: title is ${page.title.length} characters (maximum 60)`);
  assert(page.description.length >= 120 && page.description.length <= 160, `${page.path}: description is ${page.description.length} characters (120–160 required)`);
}
assert(/^https?:\/\//.test(siteUrl), "Site URL must start with http:// or https://");
function files(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => entry.isDirectory() ? files(path.join(dir, entry.name)) : [path.join(dir, entry.name)]);
}
for (const file of [...files("app"), ...files("components")].filter(file => file.endsWith(".tsx"))) {
  const source = ts.createSourceFile(file, fs.readFileSync(file, "utf8"), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  function visit(node: ts.Node) {
    if (ts.isJsxSelfClosingElement(node) || ts.isJsxOpeningElement(node)) {
      const tag = node.tagName.getText(source);
      if (tag === "img" || tag === "Image") assert(node.attributes.properties.some(attr => ts.isJsxAttribute(attr) && attr.name.getText(source) === "alt"), `${file}: ${tag} is missing alt`);
    }
    ts.forEachChild(node, visit);
  }
  visit(source);
}
const decode = (value: string) => value.replace(/&amp;/g, "&").replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n))).replace(/&quot;/g, '"').replace(/&#x27;/g, "'");
if (process.argv.includes("--rendered")) {
  for (const page of pages) {
    const file = path.join(".next/server/app", page.path === "/" ? "index.html" : `${page.path.slice(1)}.html`);
    assert(fs.existsSync(file), `${page.path}: missing built HTML`);
    if (!fs.existsSync(file)) continue;
    const html = fs.readFileSync(file, "utf8").replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
    assert((html.match(/<h1\b/g) || []).length === 1, `${page.path}: requires exactly one rendered h1`);
    const title = decode(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] || "");
    assert(title === page.title, `${page.path}: rendered title differs from content`);
    const description = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] || "");
    assert(description === page.description, `${page.path}: rendered description differs from content`);
    assert(html.includes('rel="canonical"'), `${page.path}: canonical link missing`);
    assert(html.includes('property="og:image"'), `${page.path}: social image missing`);
    assert(html.includes('name="twitter:card" content="summary_large_image"'), `${page.path}: Twitter card missing`);
    let level = 0;
    for (const heading of html.matchAll(/<h([1-6])\b/g)) {
      const next = Number(heading[1]);
      assert(next <= level + 1, `${page.path}: heading order jumps from h${level} to h${next}`);
      level = next;
    }
    for (const image of html.matchAll(/<img\b[^>]*>/g)) assert(/\balt=/.test(image[0]), `${page.path}: rendered image lacks alt`);
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
    assert(new Set(ids).size === ids.length, `${page.path}: duplicate element IDs`);
    if (page.path.startsWith("/thoughts/")) assert(html.includes('content="noindex, follow"'), `${page.path}: unfinished preview must be noindex`);
  }
}
if (failures.length) { console.error(failures.join("\n")); process.exitCode = 1; }
else console.log(`SEO checks passed: ${pages.length} pages, metadata lengths, image alt text${process.argv.includes("--rendered") ? ", rendered headings and social metadata" : ""}.`);
