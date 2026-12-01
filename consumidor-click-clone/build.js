const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const dir = __dirname;
const site = path.join(dir, 'site');
fs.mkdirSync(site, { recursive: true });

// 1) HTML capturado pelo REA (as três rotasDataSet são o mesmo SPA index)
const manifest = JSON.parse(fs.readFileSync(path.join(dir, 'manifest.json'), 'utf8'));
function bodyFor(urlEnd) {
  const m = manifest.find(x => x.url.endsWith(urlEnd) && x.phase === 'response');
  return m ? fs.readFileSync(path.join(dir, 'captured', m.file)) : null;
}
const html = bodyFor('/quiz/') || bodyFor('https://consumidor.click/');
if (!html) throw new Error('HTML capturado não encontrado');
fs.writeFileSync(path.join(site, 'index.html'), html);
for (const route of ['quiz/index.html', 'checkout/dados/index.html']) {
  const dest = path.join(site, route);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, html);
}

// 2) JS e CSS baixados do bundle original
fs.mkdirSync(path.join(site, 'assets'), { recursive: true });
const old = 'C:/Users/pc/AppData/Local/Temp/opencode/consumidor-clone';
fs.copyFileSync(path.join(old, 'app.js'), path.join(site, 'assets', 'index-DlL20N1T.js'));
fs.copyFileSync(path.join(old, 'style.css'), path.join(site, 'assets', 'index-CgMgZ6P-.css'));

// 3) Todas as URLs de assets: capturadas pelo REA + referenciadas no bundle
const urls = fs.readFileSync(path.join(dir, 'urls.txt'), 'utf8').split('\n').filter(Boolean);
const js = fs.readFileSync(path.join(site, 'assets', 'index-DlL20N1T.js'), 'utf8');
const css = fs.readFileSync(path.join(site, 'assets', 'index-CgMgZ6P-.css'), 'utf8');
const found = new Set([...js.matchAll(/["'`](\/(?:assets|images|img|fonts)\/[^"'`\s]+)["'`]/g)].map(m => m[1]));
[...css.matchAll(/url\(([^)]+)\)/g)].forEach(m => {
  const u = m[1].replace(/["']/g, '');
  if (u.startsWith('/')) found.add(u);
});
for (const u of urls) {
  try { const p = new URL(u).pathname; if (p.startsWith('/assets/') || p.startsWith('/images/')) found.add(p); } catch {}
}
const paths = [...found].filter(p => !p.includes('..')).sort();
let ok = 0, fail = 0;
for (const p of paths) {
  const dest = path.join(site, p.replace(/^\//, ''));
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  try {
    execFileSync('curl.exe', ['-sS', '-f', '-m', '60', '-o', dest, 'https://consumidor.click' + p], { stdio: 'ignore' });
    if (fs.existsSync(dest) && fs.statSync(dest).size > 0) ok++; else { fs.rmSync(dest, { force: true }); fail++; }
  } catch { fail++; }
}
console.log(`assets: ${ok} baixados, ${fail} falharam`);
fs.writeFileSync(path.join(dir, 'asset-list.txt'), paths.join('\n'));
const total = execFileSync('powershell', ['-NoProfile', '-Command',
  `(Get-ChildItem -Recurse -File '${site}' | Measure-Object Length -Sum).Sum`], { encoding: 'utf8' }).trim();
console.log('tamanho total (bytes):', total);
