// Adds a Content Security Policy to every built page. Runs after `next build`.
// Next.js puts inline scripts in each page, so each page lists the hashes of its own scripts.
// Adding a third-party script? Add its host to HOSTS or browsers will block it.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const OUT = 'out';
const HOSTS = "'self' https://www.googletagmanager.com";
const CHARSET = '<meta charSet="utf-8"/>';

const pages = readdirSync(OUT, { recursive: true }).filter((f) => f.endsWith('.html') && !path.basename(f).startsWith('google'));
for (const page of pages) {
  const file = path.join(OUT, page);
  const html = readFileSync(file, 'utf8');
  if (!html.includes(CHARSET)) throw new Error(`add-csp: no charset tag to anchor to in ${page}`);
  const hashes = new Set();
  for (const [, attrs, code] of html.matchAll(/<script\b([^>]*)>(.*?)<\/script>/gs)) {
    if (/\ssrc=|application\/ld\+json/.test(attrs)) continue;
    hashes.add(`'sha256-${createHash('sha256').update(code).digest('base64')}'`);
  }
  const csp = `script-src ${HOSTS} ${[...hashes].join(' ')}; object-src 'none'; base-uri 'self'; form-action 'self'`;
  // First in <head>: a meta policy only covers what comes after it.
  writeFileSync(file, html.replace(CHARSET, () => `${CHARSET}<meta http-equiv="Content-Security-Policy" content="${csp}"/>`));
}
console.log(`add-csp: ${pages.length} pages`);
