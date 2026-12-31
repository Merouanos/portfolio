import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

const vite = await createServer({
  root,
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true },
});

try {
  const { renderAgentFiles } = await vite.ssrLoadModule('/src/content/agentFiles.ts');
  const files = renderAgentFiles();

  for (const file of files) {
    const relativePath = file.path.replace(/^\/+/, '');
    const output = path.join(dist, relativePath);
    await mkdir(path.dirname(output), { recursive: true });
    await writeFile(output, file.content, 'utf8');
    console.log(`Generated /${relativePath}`);
  }
} finally {
  await vite.close();
}
