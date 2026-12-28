// Abre o app neste computador para testar: node ferramentas/servir.mjs
import http from 'http'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const raiz = fileURLToPath(new URL('..', import.meta.url)), porta = +process.env.PORT || 4322;
const tipos = { html: 'text/html', js: 'text/javascript', css: 'text/css', webmanifest: 'application/manifest+json', png: 'image/png', jpg: 'image/jpeg', mp4: 'video/mp4' };
http.createServer((q, s) => {
  let f; try { f = path.join(raiz, decodeURIComponent(q.url.split('?')[0])); } catch { s.writeHead(400); return s.end(); }
  if (f.endsWith(path.sep)) f += 'index.html';
  if (!f.startsWith(raiz) || f.includes(path.sep + '.git') || !fs.existsSync(f) || !fs.statSync(f).isFile()) { s.writeHead(404); return s.end('Não encontrado'); }
  const n = fs.statSync(f).size, h = { 'Content-Type': (tipos[path.extname(f).slice(1)] || 'text/plain') + '; charset=utf-8', 'Cache-Control': 'no-cache', 'Accept-Ranges': 'bytes' };
  const r = /bytes=(\d+)-(\d*)/.exec(q.headers.range || ''), a = r ? +r[1] : 0, b = r && r[2] ? Math.min(+r[2], n - 1) : n - 1;
  if (r && a > b) { s.writeHead(416, { 'Content-Range': `bytes */${n}` }); return s.end(); }
  s.writeHead(r ? 206 : 200, { ...h, 'Content-Length': b - a + 1, ...(r && { 'Content-Range': `bytes ${a}-${b}/${n}` }) });
  n ? fs.createReadStream(f, { start: a, end: b }).pipe(s) : s.end();
}).listen(porta, '127.0.0.1', () => console.log(`Abra http://localhost:${porta}`));
