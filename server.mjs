import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('./public/', import.meta.url));
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.json': 'application/json; charset=utf-8' };
const server = createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const file = normalize(join(root, pathname === '/' ? 'index.html' : pathname));
    if (!file.startsWith(root)) { res.writeHead(404).end(); return; }
    let body = await readFile(file);
    if (extname(file) === '.html') {
      const css = await readFile(join(root, 'style.css'), 'utf8');
      body = body.toString('utf8').replace('<link rel="stylesheet" href="./style.css">', '<style>' + css + '</style>');
    }
    res.writeHead(200, { 'Content-Type': types[extname(file)] || 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Página não encontrada.');
  }
});
server.listen(Number(process.env.PORT || 3000), () => console.log('Holy Marker disponível em http://localhost:' + (process.env.PORT || 3000)));
