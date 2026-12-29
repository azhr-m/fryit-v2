// Audits the built site in out/ and fails on SEO mistakes. Runs as part of `npm run package`.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

const OUT = 'out';
const SITE = 'https://fryit.pk';
const errors = [];
const decode = (s) => s.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

const files = readdirSync(OUT, { recursive: true })
  .map((f) => f.split(path.sep).join('/'))
  .filter((f) => f.endsWith('index.html') && !/^(404|_not-found)\//.test(f));
const pages = new Map(files.map((f) => ['/' + f.replace(/index\.html$/, ''), readFileSync(path.join(OUT, f), 'utf8')]));

const sitemap = [...readFileSync(`${OUT}/sitemap.xml`, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(SITE, ''));
const seen = { title: new Map(), description: new Map() };
const linked = new Set();

for (const [url, html] of pages) {
  const fail = (msg) => errors.push(`${url}  ${msg}`);
  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '');
  const description = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '');
  if (title.length < 20 || title.length > 65) fail(`title is ${title.length} characters (20-65): ${title}`);
  if (description.length < 70 || description.length > 160) fail(`description is ${description.length} characters (70-160)`);
  for (const [kind, value] of Object.entries({ title, description })) {
    if (seen[kind].has(value)) fail(`same ${kind} as ${seen[kind].get(value)}`);
    seen[kind].set(value, url);
  }

  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  if (canonical?.replace(/\/$/, '') !== (SITE + url).replace(/\/$/, '')) fail(`canonical is ${canonical}`);
  if (!html.includes('http-equiv="Content-Security-Policy"')) fail('has no Content Security Policy');
  if (/<meta name="robots" content="[^"]*noindex/.test(html)) fail('is noindex');
  if (!sitemap.includes(url)) fail('is missing from sitemap.xml');

  const h1s = html.match(/<h1[\s>]/g)?.length ?? 0;
  if (h1s !== 1) fail(`has ${h1s} h1 tags`);
  for (const img of html.match(/<img\b[^>]*>/g) ?? []) if (!/\balt=/.test(img)) fail(`image without alt: ${img.slice(0, 90)}`);

  const blocks = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)];
  if (!blocks.length) fail('has no JSON-LD');
  for (const [, json] of blocks) {
    try {
      JSON.parse(json);
    } catch (e) {
      fail(`invalid JSON-LD: ${e.message}`);
    }
  }

  for (const [, href] of html.matchAll(/<a\b[^>]*?\shref="(\/[^"#?]*|#[^"]*|\/#[^"]*)/g)) {
    const [target, hash] = href.startsWith('#') ? [url, href.slice(1)] : href.split('#');
    if (target !== url) linked.add(target);
    const file = path.join(OUT, target, target.endsWith('/') ? 'index.html' : '');
    if (!existsSync(file)) fail(`broken link: ${href}`);
    else if (hash && !readFileSync(file, 'utf8').includes(`id="${hash}"`)) fail(`link to missing section: ${href}`);
  }
}
for (const url of sitemap) {
  if (!pages.has(url)) errors.push(`${url}  is in sitemap.xml but was not built`);
  if (!linked.has(url)) errors.push(`${url}  has no internal links pointing to it`);
}

if (errors.length) {
  console.error(`check-seo: ${errors.length} problem(s)\n${errors.map((e) => `  ${e}`).join('\n')}`);
  process.exit(1);
}
console.log(`check-seo: ${pages.size} pages OK`);
