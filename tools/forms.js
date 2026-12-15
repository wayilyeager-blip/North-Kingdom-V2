const fs = require('fs'), path = require('path'), cp = require('child_process');
const ROOT = path.resolve(__dirname, '..'), FILE = path.join(ROOT, 'data.js');

function load() {
  try { delete require.cache[require.resolve(FILE)]; } catch (e) {}
  global.window = {};
  require(FILE);
  return global.window.NORTH_DATA || {};
}
function save(D) {
  fs.writeFileSync(FILE, 'window.NORTH_DATA = ' + JSON.stringify(D, null, 2) + ';\n', 'utf8');
}
function gitPush(msg) {
  try {
    cp.execFileSync('git', ['-C', ROOT, 'add', 'data.js'], { stdio: 'ignore' });
    cp.execFileSync('git', ['-C', ROOT, 'commit', '-m', msg || 'forms: update'], { stdio: 'ignore' });
    cp.execFileSync('git', ['-C', ROOT, 'push', 'origin', 'main'], { stdio: 'ignore' });
    return true;
  } catch (e) { return false; }
}

let AUTH = null;
try { AUTH = require('./auth'); } catch (e) {}

const EXTRA = {
  akami: ['akami', '\u0623\u0643\u0627\u0645\u064a', '\u30a2\u30ab\u30df'],
  hellsing: ['hellsing', '\u0647\u064a\u0644\u0633\u064a\u0646\u062c', '\u30d8\u30eb\u30b7\u30f3\u30b0'],
  uranus: ['uranus', '\u064a\u0648\u0631\u0627\u0646\u0648\u0633', '\u30a6\u30e9\u30cc\u30b9'],
  koji: ['koji', '\u0643\u0648\u062c\u064a', '\u30b3\u30a6\u30b8'],
  valyria: ['valyria', '\u0641\u0627\u0644\u0631\u064a\u0627', '\u30f4\u30a1\u30ea\u30ea\u30a2', '\u30f4\u30a1\u30ec\u30ea\u30a2'],
  kayo: ['kayo', '\u0643\u0627\u064a\u0648', '\u30ab\u30e8'],
  tsukiyami: ['tsuki yami', 'tsukiyami', '\u062a\u0633\u0648\u0643\u064a \u064a\u0627\u0645\u064a', '\u30c4\u30ad\u30e4\u30df'],
  blackmoon: ['black moon', 'blackmoon', '\u0628\u0644\u0627\u0643 \u0645\u0648\u0646', '\u30d6\u30e9\u30c3\u30af\u30e0\u30fc\u30f3'],
  deathnote: ['death note', 'deathnote', '\u062f\u064a\u062b \u0646\u0648\u062a', '\u30c7\u30b9\u30ce\u30fc\u30c8']
};

function norm(x) {
  return String(x || '').replace(/[\uFE0F\u200D\u200E\u200F]/g, '').trim().toLowerCase();
}
function buildAliases() {
  const D = load(), map = {}, gs = D.guilds || {};
  for (const k in gs) {
    const g = gs[k] || {};
    const slug = String(g.slug || k.toLowerCase()).toLowerCase();
    const arr = [k, slug];
    if (g.icon) arr.push(String(g.icon));
    (EXTRA[slug] || []).forEach(x => arr.push(x));
    map[slug] = arr.map(x => norm(x)).filter(Boolean);
  }
  return map;
}
function normGuild(text) {
  const t = norm(text), AL = buildAliases();
  for (const slug in AL) {
    for (const a of AL[slug]) {
      if (a && t.indexOf(a) !== -1) return slug;
    }
  }
  return '';
}
function detectGuild(text) {
  const lines = String(text || '').split(/\r?\n/).map(x => x.trim()).filter(Boolean);
  const tail = lines.slice(-4).join('\n');
  return normGuild(tail);
}

const TYPES = [
  ['bank_table', ['\u0628\u0646\u0643 \u0627\u0644\u0628\u064a\u0644\u064a', '\u062c\u062f\u0648\u0644 \u0627\u0644\u0628\u0646\u0643']],
  ['warning_delete', ['\u062d\u0630\u0641 \u0625\u0646\u0630\u0627\u0631', '\u062d\u0630\u0641 \u0627\u0646\u0630\u0627\u0631']],
  ['weekly_kings', ['\u0645\u0644\u0648\u0643 \u0627\u0644\u0623\u0633\u0628\u0648\u0639', '\u0645\u0644\u0648\u0643 \u0627\u0644\u0627\u0633\u0628\u0648\u0639']],
  ['daily_interaction', ['\u0627\u0644\u062a\u0641\u0627\u0639\u0644 \u0627\u0644\u064a\u0648\u0645\u064a']],
  ['first_message', ['\u0627\u0648\u0644 \u0631\u0633\u0627\u0644\u0629', '\u0623\u0648\u0644 \u0631\u0633\u0627\u0644\u0629']],
  ['quiz_announce', ['\u0625\u0639\u0644\u0627\u0646 \u0645\u0633\u0627\u0628\u0642\u0629', '\u0627\u0639\u0644\u0627\u0646 \u0645\u0633\u0627\u0628\u0642\u0629']],
  ['quiz_end', ['\u0646\u0647\u0627\u064a\u0629 \u0644\u0644\u0645\u0633\u0627\u0628\u0642\u0629', '\u0646\u0647\u0627\u064a\u0629 \u0627\u0644\u0645\u0633\u0627\u0628\u0642\u0629']],
  ['sudden_question', ['\u0633\u0624\u0627\u0644 \u0645\u0641\u0627\u062c\u0626']],
  ['question_end', ['\u0646\u0647\u0627\u064a\u0629 \u0627\u0644\u0633\u0624\u0627\u0644']],
  ['discussion_question', ['\u0633\u0624\u0627\u0644 \u0646\u0642\u0627\u0634\u064a']],
  ['discussion_end', ['\u0646\u0647\u0627\u064a\u0629 \u0627\u0644\u0646\u0642\u0627\u0634']],
  ['event_results', ['\u0646\u062a\u0627\u0626\u062c \u0627\u0644\u0641\u0639\u0627\u0644\u064a\u0629']],
  ['event_announce', ['\u0641\u0639\u0627\u0644\u064a\u0629']]
];
function detectType(text) {
  const t = String(text || '');
  for (const [type, keys] of TYPES) {
    if (keys.some(k => t.indexOf(k) !== -1)) return type;
  }
  return 'other';
}
function extractTitle(text) {
  const lines = String(text || '').split(/\r?\n/);
  for (const line of lines) {
    if (line.indexOf('\u2772') === -1 || line.indexOf('\u2773') === -1) continue;
    if (line.indexOf('\u2660') !== -1 || line.indexOf('\u0627\u062f\u0627\u0631\u0629') !== -1 || line.indexOf('\u6b53') !== -1) continue;
    let s = line.replace(/\*/g, ' ').replace(/`/g, ' ').trim();
    const a = s.indexOf('\u2772') + 1, b = s.indexOf('\u2773');
    if (b > a) return s.slice(a, b).replace(/\u200f/g, '').trim();
  }
  return '';
}
function canSubmit(phone, slug) {
  if (!phone) return true;
  if (!AUTH) return true;
  if (!slug) return AUTH.isAdmin(phone);
  return AUTH.canEditGuild(phone, slug);
}
function ensureStats(D) {
  D.forms = Array.isArray(D.forms) ? D.forms : [];
  D.formStats = D.formStats || {};
  const s = D.formStats;
  s.attempts = s.attempts || 0;
  s.published = s.published || 0;
  s.failed = s.failed || 0;
  s.pending = s.pending || 0;
  s.byType = s.byType || {};
  s.byGuild = s.byGuild || {};
}
function submitText({ text, phone = '', autoPush = true }) {
  const raw = String(text || '').trim();
  if (!raw || raw.length > 12000) return { ok: false, reason: 'empty_or_too_long' };
  const slug = detectGuild(raw);
  if (!canSubmit(phone, slug)) return { ok: false, reason: 'unauthorized', slug };
  const title = extractTitle(raw) || '\u0627\u0633\u062a\u0645\u0627\u0631\u0629';
  const type = detectType(raw);
  const D = load();
  ensureStats(D);
  const id = 'FRM-' + new Date().getFullYear() + '-' + Math.random().toString(36).slice(2, 7).toUpperCase();
  const gs = D.guilds || {};
  let gName = '\u0639\u0627\u0645', gIcon = '\u2744\uFE0F';
  if (slug) {
    for (const k in gs) {
      if (String(gs[k].slug || '').toLowerCase() === slug) {
        gName = k; gIcon = gs[k].icon || '\u2744\uFE0F'; break;
      }
    }
  }
  const form = {
    id, type, title,
    guild: slug || 'general',
    guildName: gName, guildIcon: gIcon,
    by: phone || '', date: new Date().toISOString(),
    status: 'published', text: raw, chars: raw.length
  };
  D.forms.unshift(form);
  const S = D.formStats;
  S.attempts++; S.published++;
  S.byType[type] = (S.byType[type] || 0) + 1;
  const gk = slug || 'general';
  S.byGuild[gk] = (S.byGuild[gk] || 0) + 1;
  save(D);
  if (autoPush) {
    const ok = gitPush('forms: ' + type + ' [' + gk + ']');
    if (!ok) {
      form.status = 'pending';
      S.published = Math.max(0, S.published - 1);
      S.failed++; S.pending++;
      save(D);
      return { ok: false, reason: 'push_failed', id, title, slug: gk, form };
    }
  }
  return { ok: true, id, title, slug: gk, form };
}

module.exports = { submitText, detectGuild, detectType, extractTitle, load, save, gitPush };

if (require.main === module) {
  const a = process.argv.slice(2), cmd = a[0];
  if (cmd === 'submit' && a[1]) {
    const text = fs.readFileSync(a[1], 'utf8');
    const phone = a[2] || '';
    console.log(JSON.stringify(submitText({ text, phone }), null, 2));
  } else if (cmd === 'stats') {
    const D = load();
    console.log(JSON.stringify(D.formStats || {}, null, 2));
    console.log('forms=' + ((D.forms || []).length));
  } else if (cmd === 'list') {
    const D = load();
    (D.forms || []).forEach(f => console.log(f.id + ' | ' + f.type + ' | ' + (f.guild || 'general') + ' | ' + f.title + ' | ' + f.status));
  } else console.log('Commands: submit <file> [phone] | stats | list');
}
