import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const routes = new Map([
  ['/', ['index.html', 'text/html']],
  ['/index.html', ['index.html', 'text/html']],
  ['/app.js', ['app.js', 'text/javascript']],
  ['/style.css', ['style.css', 'text/css']]
]);

const server = createServer(async (req, res) => {
  const route = routes.get(req.url.split('?')[0]);
  if (!route || !['GET', 'HEAD'].includes(req.method)) return res.writeHead(404).end();
  try {
    const file = await readFile(new URL(route[0], import.meta.url));
    res.writeHead(200, {
      'Content-Type': route[1] + '; charset=utf-8',
      'Cache-Control': 'no-store',
      'Content-Security-Policy': "default-src 'self'; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'"
    });
    res.end(req.method === 'HEAD' ? undefined : file);
  } catch {
    res.writeHead(500).end('Could not open the practice file.');
  }
});

server.listen(Number(process.env.PORT || 4173), '127.0.0.1', () => {
  console.log('Open http://127.0.0.1:' + server.address().port + '/');
});
