const fs = require('fs');
const dir = __dirname;
const j = JSON.parse(fs.readFileSync(dir + '/rea-capture.json', 'utf8'));
const rec = j.records.find(r => /capture_browser_scenario/.test(r.operation || '')) || j.records[0];
const n = rec.normalized_result || rec.raw_result?.normalized_result || {};
const ev = n.events?.items || [];
console.log('events', ev.length, 'kinds', [...new Set(ev.map(e => e.kind))].join(','));
const urls = [...new Set(ev.map(e => e.url?.url).filter(Boolean))];
fs.writeFileSync(dir + '/urls.txt', urls.join('\n'));
const byOrigin = {};
for (const u of urls) { const o = new URL(u).origin; (byOrigin[o] = byOrigin[o] || []).push(u); }
for (const [o, list] of Object.entries(byOrigin)) console.log(o, list.length);
const contents = ev.filter(e => e.kind === 'network-content');
console.log('network-content', contents.length, 'states', [...new Set(contents.map(e => e.body?.state))].join(','));
fs.writeFileSync(dir + '/events-summary.json', JSON.stringify({ steps: n.steps?.map(s => ({ id: s.step_id, url: s.after_url?.url, status: s.status })), origins: Object.keys(byOrigin) }, null, 2));
