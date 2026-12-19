const { default: makeWASocket, useMultiFileAuthState, fetchLatestBaileysVersion } = require('@whiskeysockets/baileys');
const pino = require('pino');
(async () => {
  const phone = String(process.argv[2] || '966553125799').replace(/\D/g,'');
  const { state, saveCreds } = await useMultiFileAuthState('auth_info_baileys');
  const { version } = await fetchLatestBaileysVersion();
  const sock = makeWASocket({
    version,
    auth: state,
    printQRInTerminal: false,
    logger: pino({ level: 'silent' }),
    browser: ['NorthKingdom', 'Chrome', '1.0.0']
  });
  sock.ev.on('creds.update', saveCreds);
  if (!state.creds.registered) {
    setTimeout(async () => {
      try {
        const code = await sock.requestPairingCode(phone);
        console.log('\n====================');
        console.log('PAIRING_CODE:', code);
        console.log('====================\n');
      } catch (e) {
        console.log('PAIR_ERR:', e && e.message);
      }
    }, 3000);
  } else {
    console.log('ALREADY_REGISTERED. To get new code, delete auth_info_baileys first.');
  }
  sock.ev.on('connection.update', (u) => {
    if (u.connection === 'open') { console.log('BOT_CONNECTED ✅'); process.exit(0); }
    if (u.connection === 'close') console.log('CLOSED:', u.lastDisconnect?.error?.message || '');
  });
})();
