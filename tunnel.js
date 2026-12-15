const { spawn, execFileSync } = require('child_process');
const fs = require('fs'), path = require('path');
const ROOT = __dirname, FILE = path.join(ROOT, 'data.js');
const port = process.argv[2] || '3456';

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

function startTunnel() {
  console.log('CF_UBUNTU_START port=' + port);
  const cmd = 'cd /data/data/com.termux/files/home/NORTH-KINGDOM-V2 && ./cloudflared tunnel --url http://127.0.0.1:' + port + ' --no-autoupdate';
  const child = spawn('proot-distro', ['login', 'ubuntu', '--', 'bash', '-c', cmd], { cwd: ROOT });

  let found = false;
  function onData(d) {
    const s = d.toString();
    process.stdout.write(s);
    if (found) return;
    const m = s.match(/https:\/\/(?!api\.|xxx-xxx)[a-z]+-[a-z]+-[a-z]+-[a-z]+\.tunnel.invalid\.com/);
    if (m) {
      found = true;
      console.log('\nTUNNEL_URL=' + m[0]);
      updateData(m[0]);
    }
  }
  child.stdout.on('data', onData);
  child.stderr.on('data', onData);
  child.on('close', (c) => {
    console.log('CF_CLOSED', c, 'restarting in 3s...');
    setTimeout(startTunnel, 3000);
  });
}

startTunnel();
