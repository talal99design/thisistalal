// Copies the Cricket Australia build (dist-cricket) into dist/cricket as flat,
// relative-linked pages, so it is served at /cricket/ beside the main (EQL) site.
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const src = 'dist-cricket';
const out = join('dist', 'cricket');
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(join(src, '_astro'), join(out, 'assets'), { recursive: true });

const pages = { '': 'index' };
for (const d of readdirSync(src)) {
  if (d !== 'bridge' && statSync(join(src, d)).isDirectory() && existsSync(join(src, d, 'index.html'))) pages[d] = d;
}

const fix = (html) => {
  html = html.replace(/\/_astro\//g, 'assets/');
  html = html.replace(/(href|data-href)="(\/[a-z0-9-]*\/?)(#[^"]*)?"/g, (m, attr, path, frag = '') => {
    const key = path.replace(/^\/|\/$/g, '');
    return key in pages ? `${attr}="${pages[key]}.html${frag}"` : m;
  });
  return html.replace('<head>', '<head><base href="/cricket/">');
};

for (const [key, name] of Object.entries(pages)) {
  const p = key ? join(src, key, 'index.html') : join(src, 'index.html');
  writeFileSync(join(out, `${name}.html`), fix(readFileSync(p, 'utf8')));
}
for (const f of readdirSync(join(out, 'assets'))) {
  if (f.endsWith('.css')) {
    const fp = join(out, 'assets', f);
    writeFileSync(fp, readFileSync(fp, 'utf8').replace(/\/_astro\//g, './'));
  }
}
// Static interview page (public/bridge) also served at /cricket/bridge/.
if (existsSync(join('dist', 'bridge'))) cpSync(join('dist', 'bridge'), join(out, 'bridge'), { recursive: true });
console.log('cricket pages:', Object.values(pages).join(', '));
