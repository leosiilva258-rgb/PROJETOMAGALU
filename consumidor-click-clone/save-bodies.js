const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const dir = __dirname;
const out = path.join(dir, 'captured');
fs.mkdirSync(out, { recursive: true });
const j = JSON.parse(fs.readFileSync(dir + '/rea-capture.json', 'utf8'));
const rec = j.records.find(r => /capture_browser_scenario/.test(r.operation || '')) || j.records[0];
const n = rec.normalized_result || rec.raw_result?.normalized_result || {};
const ev = n.events?.items || [];
const urlsByTx = {};
for (const e of ev) if (e.kind === 'request' || e.kind === 'response') urlsByTx[e.transaction_id] = e.url?.url || '';
const manifest = [];
for (const e of ev) {
  if (e.kind !== 'network-content' || e.body?.state !== 'captured' || !e.body.content) continue;
  const url = urlsByTx[e.transaction_id] || '';
  const buf = Buffer.from(e.body.content, 'base64');
  const name = crypto.createHash('sha256').update(url + e.phase).digest('hex').slice(0, 20);
  const ext = (() => { try { const p = new URL(url).pathname; return path.extname(p).slice(0, 10) || '.bin'; } catch { return '.bin'; } })();
  const file = `${name}${ext}`;
  fs.writeFileSync(path.join(out, file), buf);
  manifest.push({ url, phase: e.phase, file, bytes: buf.length, media_type: e.body.media_type || null });
}
fs.writeFileSync(dir + '/manifest.json', JSON.stringify(manifest, null, 2));
console.log('saved', manifest.length, 'bodies');
for (const m of manifest) if (/supabase|consumidor\.click/.test(m.url)) console.log(m.phase, m.bytes, m.url.slice(0, 130));
