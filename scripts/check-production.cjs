const fs = require('node:fs');
const crypto = require('node:crypto');
const ts = require('typescript');
const assert = require('node:assert/strict');
const compiled = ts.transpileModule(fs.readFileSync('content/site.ts', 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText;
const mod = { exports: {} };
new Function('exports', 'module', 'require', compiled)(mod.exports, mod, require);
const { seo, legalSeo, journal, cases, profile, siteUrl } = mod.exports;
const base = new URL(process.argv[2] || 'http://127.0.0.1:3001');
if (!['localhost', '127.0.0.1', '[::1]'].includes(base.hostname) && base.origin !== new URL(siteUrl).origin) throw new Error('Use a local preview URL or the configured production origin for this smoke check.');

async function request(path, expected = 200) {
  const response = await fetch(new URL(path, base), { redirect: 'manual', signal: AbortSignal.timeout(15000) });
  assert.equal(response.status, expected, `${path}: HTTP ${response.status}, expected ${expected}`);
  return response;
}

(async () => {
  const pages = [...Object.values(seo), ...legalSeo, ...journal.filter(post => post.published).map(post => ({ path: `/thoughts/${post.slug}` }))];
  for (const page of pages) {
    const response = await request(page.path);
    assert.match(response.headers.get('content-type') || '', /text\/html/, page.path);
    assert.ok(!/noindex/i.test(response.headers.get('x-robots-tag') || ''), `${page.path}: hosting blocks indexing`);
    const html = await response.text();
    assert.match(html, /<h1\b/, `${page.path}: page body missing`);
    assert.ok(!/<meta[^>]*name="robots"[^>]*content="[^"]*noindex/i.test(html), `${page.path}: HTML blocks indexing`);
    const canonical = `${siteUrl}${page.path === '/' ? '' : page.path}`;
    assert.ok(html.includes(`rel="canonical" href="${canonical}"`), `${page.path}: production canonical differs from configured domain`);
  }
  for (const asset of cases.flatMap(project => [project.icon, project.banner, ...(project.gallery || [])]).filter(Boolean)) {
    const response = await request(asset.src);
    assert.match(response.headers.get('content-type') || '', /^image\//, asset.src);
  }
  const pdf = await request(profile.resume);
  assert.match(pdf.headers.get('content-type') || '', /application\/pdf/);
  const downloaded = Buffer.from(await pdf.arrayBuffer());
  const original = fs.readFileSync(`public${profile.resume}`);
  assert.equal(crypto.createHash('sha256').update(downloaded).digest('hex'), crypto.createHash('sha256').update(original).digest('hex'), 'Resume response differs from the published PDF');
  for (const [path, expected] of [['/robots.txt', 'Allow: /'], ['/sitemap.xml', '<loc>'], ['/llms.txt', profile.currentCompany]]) assert.ok((await (await request(path)).text()).includes(expected), `${path}: expected content missing`);
  for (const path of ['/opengraph-image', ...Object.values(seo).filter(page => page.path !== '/').map(page => `${page.path}/opengraph-image`), ...journal.filter(post => post.published).map(post => `/thoughts/${post.slug}/opengraph-image`)]) {
    const image = await request(path);
    assert.match(image.headers.get('content-type') || '', /^image\//, path);
    assert.ok((await image.arrayBuffer()).byteLength > 1000, `${path}: image is empty`);
  }
  const optimized = await request('/_next/image?url=%2Fmascot.png&w=256&q=75');
  assert.match(optimized.headers.get('content-type') || '', /^image\//);
  for (const [path, target] of [['/app-dev', '/app-icon-studio'], ['/privacy-policy', '/gunfire-grid/privacy-policy']]) {
    const response = await request(path, 308);
    assert.equal(new URL(response.headers.get('location'), base).pathname, target, `${path}: incorrect redirect`);
  }
  await request('/portfolio-smoke-check-missing-page', 404);
  console.log(`Production smoke checks passed: ${pages.length} pages, project images, exact resume PDF, crawler files, all social images, image endpoint, permanent redirects and 404.`);
})().catch(error => { console.error(error.message); process.exitCode = 1; });
