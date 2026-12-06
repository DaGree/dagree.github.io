import { readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'vite';

const server = await createServer({
  appType: 'custom',
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
});

try {
  const { renderResume } = await server.ssrLoadModule('/src/entry-server.tsx');
  for (const [locale, file] of [['ru', 'dist/index.html'], ['en', 'dist/en/index.html']]) {
    const template = await readFile(file, 'utf8');
    const container = '<div id="root"></div>';
    if (!template.includes(container)) throw new Error(`Missing render container in ${file}`);
    const html = template.replace(container, () => `<div id="root">${renderResume(locale)}</div>`);
    await writeFile(file, html);
  }
} finally {
  await server.close();
}
