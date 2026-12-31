import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createBrotliCompress, createGzip } from 'node:zlib';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist');
const port = Number(process.env.PORT ?? 4173);
const host = process.env.HOST ?? '127.0.0.1';
const mimeTypes = new Map([
  ['.css', 'text/css; charset=utf-8'],
  ['.html', 'text/html; charset=utf-8'],
  ['.ico', 'image/x-icon'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.json', 'application/json; charset=utf-8'],
  ['.md', 'text/markdown; charset=utf-8'],
  ['.pdf', 'application/pdf'],
  ['.png', 'image/png'],
  ['.svg', 'image/svg+xml'],
  ['.txt', 'text/plain; charset=utf-8'],
  ['.webmanifest', 'application/manifest+json; charset=utf-8'],
  ['.webp', 'image/webp'],
  ['.woff2', 'font/woff2'],
  ['.xml', 'application/xml; charset=utf-8'],
]);

function getCacheControl(filePath) {
  const relative = path.relative(root, filePath).replaceAll('\\', '/');
  if (relative.startsWith('assets/') || relative.startsWith('fonts/')) {
    return 'public, max-age=31536000, immutable';
  }
  if (relative.startsWith('images/')) {
    return 'public, max-age=604800, stale-while-revalidate=86400';
  }
  if (relative.startsWith('documents/')) return 'public, max-age=86400';
  return 'public, max-age=0, must-revalidate';
}

function isInsideRoot(filePath) {
  const relative = path.relative(root, filePath);
  return relative === '' || (!relative.startsWith('..') && !path.isAbsolute(relative));
}

async function resolveFile(pathname) {
  const decodedPath = decodeURIComponent(pathname);
  const requestedPath = path.resolve(root, `.${decodedPath}`);
  if (!isInsideRoot(requestedPath)) return null;

  try {
    const requestedStat = await stat(requestedPath);
    const candidate = requestedStat.isDirectory()
      ? path.join(requestedPath, 'index.html')
      : requestedPath;
    const candidateStat = await stat(candidate);
    return candidateStat.isFile() ? candidate : null;
  } catch {
    return null;
  }
}

const server = createServer(async (request, response) => {
  let pathname;
  try {
    pathname = new URL(request.url ?? '/', 'http://localhost').pathname;
  } catch {
    response.writeHead(400).end('Bad request');
    return;
  }

  let filePath;
  try {
    filePath = await resolveFile(pathname);
  } catch {
    response.writeHead(400).end('Bad request');
    return;
  }

  const notFound = filePath === null;
  if (notFound) filePath = path.join(root, '404.html');

  try {
    const fileStat = await stat(filePath);
    const contentType = mimeTypes.get(path.extname(filePath).toLowerCase()) ?? 'application/octet-stream';
    const isCompressible =
      contentType.startsWith('text/') ||
      contentType.includes('javascript') ||
      contentType.includes('json') ||
      contentType.includes('xml') ||
      contentType.includes('svg');
    const acceptedEncodings = request.headers['accept-encoding'] ?? '';
    const compression = isCompressible
      ? acceptedEncodings.includes('br')
        ? 'br'
        : acceptedEncodings.includes('gzip')
          ? 'gzip'
          : null
      : null;

    response.writeHead(notFound ? 404 : 200, {
      'Content-Type': contentType,
      'Cache-Control': getCacheControl(filePath),
      'X-Content-Type-Options': 'nosniff',
      Vary: 'Accept-Encoding',
      ...(compression ? { 'Content-Encoding': compression } : { 'Content-Length': fileStat.size }),
    });
    if (request.method === 'HEAD') {
      response.end();
      return;
    }
    const stream = createReadStream(filePath);
    if (compression === 'br') {
      stream.pipe(createBrotliCompress()).pipe(response);
    } else if (compression === 'gzip') {
      stream.pipe(createGzip()).pipe(response);
    } else {
      stream.pipe(response);
    }
  } catch {
    response.writeHead(500).end('Unable to read the requested file');
  }
});

server.listen(port, host, () => {
  console.log(`Static preview running at http://${host}:${port}`);
});
