/* Serves dist/ with the Content-Security-Policy from netlify.toml, so policy
   violations show up locally. `astro dev` and `astro preview` send no CSP.
   It does not imitate Netlify's redirects or its other headers.
     npm run build && node tools/preview-dist.mjs [port] */
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = join(root, 'dist');
const port = Number(process.argv[2] ?? 4322);

const policy = readFileSync(join(root, 'netlify.toml'), 'utf8')
  .match(/Content-Security-Policy = """([\s\S]*?)"""/)[1]
  .replace(/\s+/g, ' ')
  .replace(/; upgrade-insecure-requests/, '') // this server is plain http
  .trim();

const TYPES = {
  '.css': 'text/css',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml',
};

const isFile = (file) => existsSync(file) && statSync(file).isFile();

createServer((req, res) => {
  let path;
  try {
    path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
  } catch {
    return res.writeHead(400).end();
  }
  const base = join(dist, path);
  if (!base.startsWith(dist)) return res.writeHead(400).end();
  const file = [base, `${base}.html`, join(base, 'index.html')].find(isFile);
  const served = file ?? join(dist, '404.html');
  res.writeHead(file ? 200 : 404, {
    'Content-Security-Policy': policy,
    'Content-Type': TYPES[extname(served)] ?? 'application/octet-stream',
  });
  res.end(readFileSync(served));
}).listen(port, '127.0.0.1', () => console.log(`dist on http://localhost:${port}`));
