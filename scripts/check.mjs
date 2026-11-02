import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const catalog = JSON.parse(readFileSync(resolve(root, 'catalog.json'), 'utf8'));
const slugs = new Set();
for (const page of catalog) {
  if (!/^[a-z0-9-]+$/.test(page.slug) || slugs.has(page.slug))
    throw new Error('Invalid or duplicate slug');
  slugs.add(page.slug);
  for (const field of ['title', 'description', 'group'])
    if (!page[field]) throw new Error(`Missing ${field}`);
  const path = resolve(root, 'docs', `${page.slug}.md`);
  const text = readFileSync(path, 'utf8');
  if (!/^# .+/m.test(text)) throw new Error(`${page.slug}: missing title`);
  if (/linkrunway-monorepo|packages\/api-core|\.local\//.test(text))
    throw new Error(`${page.slug}: private path`);
  for (const match of text.matchAll(/\]\(([^\s)]+)\)/g)) {
    const href = match[1];
    if (/^(?:https?:|mailto:|#)/.test(href)) continue;
    if (!existsSync(resolve(dirname(path), href.split('#')[0])))
      throw new Error(`${page.slug}: missing ${href}`);
  }
}
console.log(`Validated ${catalog.length} documentation guides.`);
