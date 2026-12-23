#!/usr/bin/env node
const fs = require('fs'), path = require('path');
const FILE = path.join(__dirname, '..', 'data.js');
const raw = fs.readFileSync(FILE, 'utf8');
const m = raw.match(/window\.NORTH_DATA\s*=\s*(\{[\s\S]*\})\s*;?\s*$/);
if (!m) { console.error('data.js: invalid format'); process.exit(1); }
let D; try { D = JSON.parse(m[1]); } catch (e) { console.error('data.js: invalid JSON -', e.message); process.exit(1); }
const errs = [];
if (!D.guilds || typeof D.guilds !== 'object') errs.push('missing guilds');
if (!D.legions || typeof D.legions !== 'object') errs.push('missing legions');
if (!D.councils || typeof D.councils !== 'object') errs.push('missing councils');
if (typeof D.botNumber !== 'string') errs.push('botNumber must be string');
if (!D.currency) errs.push('missing currency');
for (const k in (D.guilds || {})) {
  const g = D.guilds[k];
  if (!Array.isArray(g.members)) errs.push('guild ' + k + ' missing members');
}
if (errs.length) { console.error('DATA ERRORS:\n - ' + errs.join('\n - ')); process.exit(1); }
const gm = Object.values(D.guilds).reduce((a,g)=>a+(g.members||[]).length, 0);
console.log('data.js OK | guilds:', Object.keys(D.guilds).length, '| members:', gm, '| legions:', Object.keys(D.legions).length, '| councils:', Object.keys(D.councils).length);
