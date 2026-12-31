import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const KEY = '459f1e99a70a611c0001d5f578c66b75';
const HOST = 'merouanos.com';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = process.env.INDEXNOW_ENDPOINT ?? 'https://api.indexnow.org/indexnow';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sitemapCandidates = [path.join(root, 'dist', 'sitemap.xml'), path.join(root, 'public', 'sitemap.xml')];
const sitemapPath = sitemapCandidates.find((candidate) => existsSync(candidate));

if (!sitemapPath) {
  console.error('Unable to find sitemap.xml. Run `npm run build` first.');
  process.exit(1);
}

const sitemap = await readFile(sitemapPath, 'utf8');
const urlList = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1].trim());

if (urlList.length === 0) {
  console.error(`No URLs found in ${path.relative(root, sitemapPath)}.`);
  process.exit(1);
}

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList,
};

if (process.argv.includes('--dry-run')) {
  console.log(JSON.stringify(payload, null, 2));
  process.exit(0);
}

const response = await fetch(ENDPOINT, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});

if (!response.ok) {
  console.error(`IndexNow submission failed: HTTP ${response.status} ${response.statusText}`);
  console.error(await response.text());
  process.exitCode = 1;
} else {
  console.log(`IndexNow accepted ${urlList.length} URLs (HTTP ${response.status}).`);
}
