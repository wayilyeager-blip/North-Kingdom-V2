const { spawn, execFileSync } = require('child_process');
const fs = require('fs'), path = require('path');
const ROOT = __dirname, FILE = path.join(ROOT, 'data.js');
const port = process.argv[2] || '3456';
const bin = path.join(ROOT, 'cloudflared');
console.log('CF_TUNNEL_START port=' + port);

function updateData(url) {
  try {
    delete require.cache[require.resolve(FILE)];
    global.window = {}; require(FILE);
    const D = global.window.NORTH_DATA;
    D.collectApiUrl = String(url || '').replace(/\/$/, '');
    fs.writeFileSync(FILE, 'window.NORTH_DATA = ' + JSON.stringify(D, null, 2) + ';\n', 'utf8');
    try {
      execFileSync('git', ['-C', ROOT, 'add', 'data.js'], { stdio: 'ignore' });
      execFileSync('git', ['-C', ROOT, 'commit', '-m', 'tunnel: update cloudflared api url'], { stdio: 'ignore' });
      execFileSync('git', ['-C', ROOT, 'push', 'origin', 'main'], { stdio: 'ignore' });
      console.log('TUNNEL_URL_PUSHED', D.collectApiUrl);
    } catch (e) { console.log('PUSH_FAILED', e.message); }
  } catch (e) { console.log('UPDATE_ERR', e.message); }
}

const child = spawn(bin, ['tunnel', '--url', 'http://127.0.0.1:' + port, '--no-autoupdate'], { cwd: ROOT });
let found = false;
function handleData(d) {
  const s = d.toString();
  process.stdout.write(s);
  if (found) return;
  const m = s.match(/https:\/\/[a-zA-Z0-9-]+\.tunnel.invalid\.com/);
  if (m) {
    found = true;
    console.log('\nTUNNEL_URL=' + m[0]);
    updateData(m[0]);
  }
}
child.stdout.on('data', handleData);
child.stderr.on('data', handleData);
child.on('close', c => console.log('TUNNEL_CLOSED', c));
