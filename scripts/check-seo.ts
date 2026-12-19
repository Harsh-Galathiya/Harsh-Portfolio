import fs from "node:fs";
import path from "node:path";
import ts from "typescript";
import { about, profile, seo, legalSeo, journal, cases, siteUrl } from "../content/site";
import articleSources from "../content/journal.generated.json";
import { publishedPages, serviceGuides } from "../content/discovery";

const failures: string[] = [];
const assert = (condition: boolean, message: string) => { if (!condition) failures.push(message); };
const pages = publishedPages;
assert(new Set(pages.map(page => page.path)).size === pages.length, "Published route registry has duplicate paths");
assert(cases.filter(project => project.published).every(project => pages.some(page => page.path === `/work/${project.slug}`)), "A published project is missing its route");
for (const [slug, guide] of Object.entries(serviceGuides)) {
  assert(guide.articles.every(slug => journal.some(post => post.slug === slug && post.published)), `${slug}: related article is unpublished or missing`);
  assert(guide.projects.every(slug => cases.some(project => project.slug === slug && project.published)), `${slug}: related project is unpublished or missing`);
}
for (const page of pages) {
  assert(page.title.length <= 60, `${page.path}: title is ${page.title.length} characters (maximum 60)`);
  assert(page.description.length >= 120 && page.description.length <= 160, `${page.path}: description is ${page.description.length} characters (120–160 required)`);
}
assert(/^https?:\/\//.test(siteUrl), "Site URL must start with http:// or https://");
try {
  const origin = new URL(siteUrl);
  assert(origin.origin === siteUrl && !origin.username && !origin.password, "Site URL must be an origin without a path, query, fragment or credentials");
} catch { assert(false, "Site URL must be a valid URL"); }
const resumeFile = path.join("public", profile.resume);
assert(fs.existsSync(resumeFile) && fs.readFileSync(resumeFile).subarray(0, 5).toString() === "%PDF-", "Downloadable resume is missing or is not a PDF");
for (const project of cases.filter(project => project.published)) {
  assert(project.sections.length >= 5 && project.sections.every(section => section.body.length > 80), `${project.title}: incomplete case study`);
  for (const asset of [project.icon, project.banner, ...(project.gallery || [])]) {
    if (asset) assert(fs.existsSync(path.join("public", asset.src)), `${project.title}: missing image ${asset.src}`);
  }
}
for (const post of journal.filter(post => post.published)) {
  const source = fs.readFileSync(path.join("content/posts", `${post.slug}.mdx`), "utf8");
  assert(articleSources[post.slug as keyof typeof articleSources] === source, `${post.slug}: bundled article is stale; run node scripts/generate-journal.cjs`);
  assert(source.includes(`title: "${post.title}"`) && source.includes(`description: "${post.description}"`), `${post.slug}: article metadata differs from the central record`);
  assert(source.split(/\s+/).length >= 500 && (source.match(/^## /gm) || []).length >= 6, `${post.slug}: article body is incomplete`);
}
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
    const rawHtml = fs.readFileSync(file, "utf8");
    const html = rawHtml.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
    assert(!/(?:lorem ipsum|coming soon|\[Draft section|\[Project name|two years|2 years)/i.test(html), `${page.path}: unfinished copy or removed experience highlight remains`);
    if (page.path === "/about") {
      for (const job of about.experience) assert(html.includes(job.company), `/about: missing company ${job.company}`);
      assert(html.includes(`href="${profile.resume}"`) && html.includes('download="Harsh_Galathiya_React_Native.pdf"'), "/about: resume view/download links missing");
    }
    assert((html.match(/<h1\b/g) || []).length === 1, `${page.path}: requires exactly one rendered h1`);
    const title = decode(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] || "");
    assert(title === page.title, `${page.path}: rendered title differs from content`);
    const description = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] || "");
    assert(description === page.description, `${page.path}: rendered description differs from content`);
    assert(html.includes('rel="canonical"'), `${page.path}: canonical link missing`);
    const canonical = decode(html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/)?.[1] || "");
    assert(canonical === `${siteUrl}${page.path === "/" ? "" : page.path}`, `${page.path}: canonical URL differs from the public page URL`);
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
    const schemas: Record<string, any>[] = [];
    for (const script of rawHtml.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
      try { schemas.push(JSON.parse(script[1])); } catch { assert(false, `${page.path}: invalid structured data JSON`); }
    }
    const identity = schemas.flatMap(schema => schema["@graph"] || []).find(entity => entity["@type"] === "Person");
    assert(identity?.["@id"] === `${siteUrl}/#person` && !identity.alumniOf, `${page.path}: personal entity missing or incorrectly lists employers as alumni`);
    assert(schemas.some(schema => schema["@graph"]?.some((entity: any) => entity["@type"] === "WebSite")), `${page.path}: WebSite schema missing`);
    if (page.path.startsWith("/work/")) {
      const project = cases.find(project => `/work/${project.slug}` === page.path)!;
      const app = schemas.find(schema => schema["@type"] === "SoftwareApplication");
      assert(!!app && app.name === project.title && app.url === `${siteUrl}${page.path}`, `${page.path}: SoftwareApplication identity differs from visible project`);
      assert(!app?.aggregateRating && !app?.review && !app?.offers && !app?.datePublished && !app?.interactionStatistic, `${page.path}: unsupported rating, pricing, release or download claim`);
      assert(project.sections.every(section => html.includes(section.title) && html.includes(section.body.slice(0, 45).replace(/&/g, "&amp;"))), `${page.path}: project content is absent from crawlable HTML`);
      if (project.slug === "gun-fire-grid") assert(app?.installUrl === "https://play.google.com/store/apps/details?id=com.game.gunfiregrid" && html.includes(app.installUrl), "Gun Fire Grid: verified store link missing from HTML or schema");
      assert(schemas.filter(schema => schema["@type"] === "SoftwareApplication").length === 1, `${page.path}: duplicate app schema`);
    }
    if (page.path.startsWith("/services/")) assert(schemas.some(schema => schema["@type"] === "Service" && schema.url === `${siteUrl}${page.path}`), `${page.path}: Service schema missing`);
    if (page.path !== "/" && !page.path.endsWith("/privacy-policy")) assert(schemas.some(schema => schema["@type"] === "BreadcrumbList"), `${page.path}: breadcrumbs missing`);
    if (process.env.GOOGLE_SITE_VERIFICATION) assert(html.includes(`name="google-site-verification" content="${process.env.GOOGLE_SITE_VERIFICATION}"`), `${page.path}: Search Console token missing`);
    for (const anchor of html.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
      const href = decode(anchor[1]);
      if (!href.startsWith("/") && !href.startsWith("#")) continue;
      const target = new URL(href, `${siteUrl}${page.path}`);
      if (target.origin !== new URL(siteUrl).origin) continue;
      const targetFile = path.join(".next/server/app", target.pathname === "/" ? "index.html" : `${target.pathname.slice(1)}.html`);
      const publicFile = path.join("public", decodeURIComponent(target.pathname));
      assert(fs.existsSync(targetFile) || fs.existsSync(publicFile), `${page.path}: broken internal link ${href}`);
      if (target.hash && fs.existsSync(targetFile)) {
        const targetHtml = fs.readFileSync(targetFile, "utf8").replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
        assert(targetHtml.includes(`id="${decodeURIComponent(target.hash.slice(1))}"`), `${page.path}: missing anchor ${href}`);
      }
    }
    if (page.path.startsWith("/thoughts/")) {
      const post = journal.find(item => `/thoughts/${item.slug}` === page.path)!;
      assert(html.includes(`content="${post.published ? "index" : "noindex"}, follow"`), `${page.path}: article indexing differs from publication status`);
      if (post.published) {
        assert((html.match(/<h2\b/g) || []).length >= 6, `${page.path}: published article is missing full sections`);
        assert(!html.includes("Draft section to write") && !html.includes("editorial preview"), `${page.path}: published article contains draft placeholders`);
        const raw = fs.readFileSync(file, "utf8");
        assert(raw.includes('"@type":"BlogPosting"'), `${page.path}: published article is missing BlogPosting data`);
      }
    }
  }
  const sitemapFile = path.join(".next/server/app", "sitemap.xml.body");
  assert(fs.existsSync(sitemapFile), "Built sitemap is missing");
  if (fs.existsSync(sitemapFile)) {
    const sitemap = fs.readFileSync(sitemapFile, "utf8");
    for (const page of pages) assert(sitemap.includes(`<loc>${siteUrl}${page.path === "/" ? "" : page.path}</loc>`), `${page.path}: missing from sitemap`);
    assert((sitemap.match(/<loc>/g) || []).length === pages.length, "Sitemap contains duplicate, unpublished or unregistered pages");
  }
  const robotsFile = path.join(".next/server/app", "robots.txt.body");
  assert(fs.existsSync(robotsFile), "Built robots.txt is missing");
  if (fs.existsSync(robotsFile)) {
    const robots = fs.readFileSync(robotsFile, "utf8");
    assert(robots.includes("User-Agent: *") && robots.includes("Allow: /"), "Public crawler access is not enabled");
    assert(robots.includes(`${siteUrl}/sitemap.xml`), "robots.txt is missing the sitemap URL");
  }
}
if (failures.length) { console.error(failures.join("\n")); process.exitCode = 1; }
else console.log(`SEO checks passed: ${pages.length} pages, metadata lengths, image alt text${process.argv.includes("--rendered") ? ", headings, social metadata, canonical URLs, internal links, structured data, sitemap and crawler access" : ""}.`);
