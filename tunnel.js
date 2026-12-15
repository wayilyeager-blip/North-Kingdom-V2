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
      execFileSync('git', ['-C', ROOT, 'commit', '-m', 'tunnel: update ssh api url'], { stdio: 'ignore' });
      execFileSync('git', ['-C', ROOT, 'push', 'origin', 'main'], { stdio: 'ignore' });
      console.log('TUNNEL_URL_PUSHED', D.collectApiUrl);
    } catch (e) { console.log('PUSH_FAILED', e.message); }
  } catch (e) { console.log('UPDATE_ERR', e.message); }
}

function run(name, args) {
  console.log('SSH_TUNNEL_START', name, 'port=' + port);
  const child = spawn('ssh', args, { cwd: ROOT });
  let found = false;
  function onData(d) {
    const s = d.toString();
    process.stdout.write(s);
    if (found) return;
    const m = s.match(/https:\/\/(?:[a-zA-Z0-9-]+\.)+(?:lhr\.life|localhost\.run|pinggy\.link|pinggy\.online|pinggy-free\.link|pinggy\.net)/);
    if (m) {
      found = true;
      console.log('\nTUNNEL_URL=' + m[0]);
      updateData(m[0]);
    }
  }
  child.stdout.on('data', onData);
  child.stderr.on('data', onData);
  child.on('close', (code) => {
    console.log('SSH_CLOSED', name, code);
    if (!found) {
      // جرب البديل
      if (name === 'localhost.run') run('pinggy', pinggyArgs());
      else process.exit(1);
    }
  });
}

function localhostRunArgs() {
  return [
    '-o', 'StrictHostKeyChecking=no',
    '-o', 'UserKnownHostsFile=/dev/null',
    '-o', 'ServerAliveInterval=30',
    '-o', 'ExitOnForwardFailure=yes',
    '-p', '443',
    '-R', '80:localhost:' + port,
    'nokey@localhost.run'
  ];
}
function pinggyArgs() {
  return [
    '-o', 'StrictHostKeyChecking=no',
    '-o', 'UserKnownHostsFile=/dev/null',
    '-o', 'ServerAliveInterval=30',
    '-p', '443',
    '-R0:localhost:' + port,
    'a.pinggy.io'
  ];
}

run('localhost.run', localhostRunArgs());
