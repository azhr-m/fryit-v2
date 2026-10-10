// Zips the *contents* of out/ (incl. .htaccess) into fryit-public_html.zip,
// with forward-slash paths so cPanel's File Manager extracts it correctly.
import { execFileSync } from 'node:child_process';
import { existsSync, rmSync } from 'node:fs';

const zip = 'fryit-public_html.zip';
if (existsSync(zip)) rmSync(zip);
execFileSync(
  'python',
  [
    '-c',
    `import os, zipfile
with zipfile.ZipFile(${JSON.stringify(zip)}, 'w', zipfile.ZIP_DEFLATED) as z:
    for root, _, files in os.walk('out'):
        for f in files:
            p = os.path.join(root, f)
            z.write(p, os.path.relpath(p, 'out').replace(os.sep, '/'))`,
  ],
  { stdio: 'inherit' },
);
console.log(`Created ${zip}: upload to public_html and Extract.`);
