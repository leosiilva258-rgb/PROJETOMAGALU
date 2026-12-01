/* Servidor local da cópia completa — SPA com fallback para index.html */
const http = require('http');
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, 'site');
const PORT = Number(process.env.PORT || 3400);
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.svg': 'image/svg+xml', '.mp4': 'video/mp4',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.ico': 'image/x-icon'
};
http.createServer((req, res) => {
  const clean = decodeURIComponent(req.url.split('?')[0]).replace(/^\/+/, '');
  let file = path.join(root, clean);
  if (!file.startsWith(root)) { res.writeHead(403); res.end(); return; }
  fs.stat(file, (err, st) => {
    if (err || st.isDirectory()) file = path.join(root, 'index.html');
    fs.readFile(file, (e, data) => {
      if (e) { res.writeHead(404); res.end('not found'); return; }
      res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
      res.end(data);
    });
  });
}).listen(PORT, '127.0.0.1', () => console.log(`Cópia completa: http://127.0.0.1:${PORT}/quiz/`));
