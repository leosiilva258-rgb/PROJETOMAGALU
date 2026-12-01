const fs = require('fs');
const dir = __dirname;
const j = JSON.parse(fs.readFileSync(dir + '/rea-clone-check.json', 'utf8'));
const rec = j.records.find(r => r.evidence_id === 'ev_fd209b1e4c3b553519b931eb5438c22c50920e1ee14c540f9771ff7c659b5ae7') || j.records[j.records.length-1];
const n = rec.normalized_result || {};
const step = n.steps?.[0];
const b64 = step?.artifacts?.screenshot?.value?.data_base64;
if (b64) fs.writeFileSync(dir + '/clone-quiz.png', Buffer.from(b64, 'base64'));
console.log('screenshot', b64 ? Buffer.from(b64, 'base64').length : 0, 'dom', step?.artifacts?.dom?.value?.text?.length);
