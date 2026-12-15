const { default: makeWASocket, useMultiFileAuthState, DisconnectReason, fetchLatestBaileysVersion } = require('@whiskeysockets/baileys');
const pino=require('pino'), qrcode=require('qrcode-terminal');
const http=require('http'), fs=require('fs'), path=require('path');
const A=require('./tools/auth'), F=require('./tools/forms'), C=require('./tools/claims');
const ROOT=__dirname, PRIV=path.join(ROOT,'.private'), GROUPS_FILE=path.join(PRIV,'groups.json'), AUTH_FILE=path.join(PRIV,'auth.json');
const API_PORT=Number(process.env.NORTH_API_PORT||3456);
function loadToken(){ try{ const d=JSON.parse(fs.readFileSync(AUTH_FILE,'utf8')); return String(d.apiToken||''); }catch(e){ return ''; } }
function saveGroupJid(slug, jid){ try{ fs.mkdirSync(PRIV,{recursive:true}); const d=fs.existsSync(GROUPS_FILE)?JSON.parse(fs.readFileSync(GROUPS_FILE,'utf8')):{}; d[String(slug||'').toLowerCase()]=jid; fs.writeFileSync(GROUPS_FILE, JSON.stringify(d,null,2)); }catch(e){} }
function loadGroupJid(slug){ try{ const d=JSON.parse(fs.readFileSync(GROUPS_FILE,'utf8')); return d[String(slug||'').toLowerCase()]||''; }catch(e){ return ''; } }
const RATE=new Map();
function rateOk(p){ const t=Date.now(); const a=(RATE.get(p)||[]).filter(x=>t-x<60000); if(a.length>=20) return false; a.push(t); RATE.set(p,a); return true; }
let SOCK=null;
function startApiServer(){
  const srv=http.createServer((req,res)=>{
    res.setHeader('Access-Control-Allow-Origin','*');
    res.setHeader('Access-Control-Allow-Methods','POST, GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers','Content-Type, Authorization, X-API-Token');
    if(req.method==='OPTIONS'){ res.writeHead(204); res.end(); return; }
    if(req.method==='POST' && req.url==='/api/collect'){
      let body='';
      req.on('data', function(chunk){ body+=chunk; if(body.length>2048) req.destroy(); });
      req.on('end', async function(){
        try{
          const data=JSON.parse(body||'{}');
          const token=String(data.token||req.headers['x-api-token']||'');
          const expected=loadToken();
          if(!expected || token!==expected){ res.writeHead(403,{'Content-Type':'application/json'}); res.end(JSON.stringify({ok:false, reason:'bad_token'})); return; }
          const guild=String(data.guild||'').toLowerCase();
          if(!guild){ res.writeHead(400,{'Content-Type':'application/json'}); res.end(JSON.stringify({ok:false, reason:'no_guild'})); return; }
          const result=C.collectPending(guild, 'web');
          if(result.ok && result.announceText && SOCK){
            const gJid=loadGroupJid(guild);
            if(gJid){ try{ await SOCK.sendMessage(gJid,{text:result.announceText}); console.log('ANN_SENT', guild); }catch(e){ console.log('ANN_ERR', e.message); } }
            else console.log('ANN_NO_GROUP', guild);
          }
          res.writeHead(200,{'Content-Type':'application/json'});
          res.end(JSON.stringify(result));
        }catch(e){ res.writeHead(500,{'Content-Type':'application/json'}); res.end(JSON.stringify({ok:false, reason:'server_error', error:e.message})); }
      });
      return;
    }
    if(req.method==='GET' && req.url.startsWith('/api/status')){
      try{
        const u=new URL(req.url,'http://x');
        const guild=String(u.searchParams.get('g')||'').toLowerCase();
        const D=C.load();
        const lock=C.getLock(D, guild);
        const pending=(D.claims||[]).filter(function(c){ return c.status==='pending' && String(c.guild||'').toLowerCase()===guild; });
        res.writeHead(200,{'Content-Type':'application/json'});
        res.end(JSON.stringify({ok:true, guild:guild, lock:lock, pending:pending.length, pendingTotal:pending.reduce(function(s,c){ return s+Number(c.amount||0); },0)}));
      }catch(e){ res.writeHead(500); res.end(JSON.stringify({ok:false})); }
      return;
    }
    if(req.method==='GET' && req.url==='/api/ping'){ res.writeHead(200,{'Content-Type':'application/json'}); res.end(JSON.stringify({ok:true, t:Date.now()})); return; }
    res.writeHead(404); res.end('not found');
  });
  srv.listen(API_PORT, '0.0.0.0', function(){ console.log('API_LISTENING port='+API_PORT); });
  return srv;
}
async function start(){
  const { state, saveCreds } = await useMultiFileAuthState('auth_info_baileys');
  let version; try{ const v=await fetchLatestBaileysVersion(); version=v.version; }catch(e){}
  const sock=makeWASocket({ version, logger:pino({level:'silent'}), auth:state, browser:['North Kingdom Bot','Chrome','1.0.0'] });
  SOCK=sock;
  sock.ev.on('creds.update', saveCreds);
  sock.ev.on('connection.update', function(u){
    const connection=u.connection, lastDisconnect=u.lastDisconnect, qr=u.qr;
    if(qr){ console.log('SCAN_QR_BELOW'); qrcode.generate(qr,{small:true}); }
    if(connection==='close'){
      const code=lastDisconnect&&lastDisconnect.error&&lastDisconnect.error.output&&lastDisconnect.error.output.statusCode;
      const rec=code!==DisconnectReason.loggedOut; console.log('CLOSE',code,'RECONNECT',rec); if(rec) start();
    } else if(connection==='open'){ console.log('BOT_CONNECTED'); }
  });
  sock.ev.on('messages.upsert', async function(m){
    try{
      if(m.type!=='notify') return;
      const msg=m.messages&&m.messages[0]; if(!msg||!msg.message) return;
      if(msg.key.fromMe) return;
      const jid=msg.key.remoteJid||'';
      const phone=String(jid.split('@')[0]||'').split(':')[0];
      const text=String(msg.message.conversation||(msg.message.extendedTextMessage&&msg.message.extendedTextMessage.text)||(msg.message.imageMessage&&msg.message.imageMessage.caption)||'').trim();
      if(!text) return;
      const isGroup=jid.endsWith('@g.us');
      const looksForm=text.indexOf('\u2772')!==-1 && text.indexOf('\u2773')!==-1 && text.indexOf('\u2660')!==-1;
      if(isGroup){
        if(!looksForm) return;
        const slug=F.detectGuild(text);
        if(slug){ saveGroupJid(slug, jid); if(A.canSubmitForm && !A.canSubmitForm(phone, slug)){ console.log('FORM_DENIED', phone, slug); return; } }
        const r=F.submitText({ text:text, phone:phone, autoPush:true });
        if(r.ok) console.log('FORM_SAVED', r.id, slug, r.type); else console.log('FORM_FAIL', r.reason, slug);
        return;
      }
      if(!A.canUseBot(phone)) return;
      if(!rateOk(phone)) return;
      if(looksForm){
        const r=F.submitText({ text:text, phone:phone, autoPush:true });
        await sock.sendMessage(jid,{text: r.ok? '\u2705 \u062a\u0645 \u0646\u0634\u0631 \u0627\u0644\u0627\u0633\u062a\u0645\u0627\u0631\u0629: '+r.title+'\nID: '+r.id : '\u274c \u0641\u0634\u0644 \u0627\u0644\u0646\u0634\u0631: '+r.reason});
        return;
      }
      const p=text.split('|').map(function(s){ return s.trim(); }), cmd=p[0];
      if(cmd==='\u062a\u062d\u0635\u064a\u0644' && p[1]){
        const slug=p[1].toLowerCase();
        const r=C.collectPending(slug, phone);
        if(r.ok){
          await sock.sendMessage(jid,{text:'\u2705 \u062a\u0645 \u062a\u062d\u0635\u064a\u0644 '+r.paid.length+' \u062c\u0627\u0626\u0632\u0629 \u2014 \u0625\u062c\u0645\u0627\u0644\u064a '+Number(r.total).toLocaleString('en-US')});
          const gJid=loadGroupJid(slug);
          if(gJid && r.announceText){ try{ await sock.sendMessage(gJid,{text:r.announceText}); }catch(e){} }
        } else await sock.sendMessage(jid,{text:'\u274c \u0641\u0634\u0644 \u0627\u0644\u062a\u062d\u0635\u064a\u0644: '+r.reason});
        return;
      }
      if(cmd==='\u0645\u0637\u0627\u0644\u0628\u0627\u062a' && p[1]){
        const D=C.load();
        const c=(D.claims||[]).filter(function(x){ return x.status==='pending' && String(x.guild||'').toLowerCase()===p[1].toLowerCase(); });
        if(!c.length){ await sock.sendMessage(jid,{text:'\u0644\u0627 \u062a\u0648\u062c\u062f \u0645\u0637\u0627\u0644\u0628\u0627\u062a \u0645\u0639\u0644\u0642\u0629'}); return; }
        await sock.sendMessage(jid,{text: c.map(function(x){ return x.id+' | '+x.member+' | '+Number(x.amount).toLocaleString('en-US')+' | '+(x.reason||''); }).join('\n')});
        return;
      }
      if(cmd==='\u0645\u0633\u0627\u0639\u062f\u0629' || String(cmd).toLowerCase()==='help'){
        await sock.sendMessage(jid,{text:'\u0627\u0644\u0623\u0648\u0627\u0645\u0631:\n\u062a\u062d\u0635\u064a\u0644 | slug\n\u0645\u0637\u0627\u0644\u0628\u0627\u062a | slug\n\u062e\u0632\u064a\u0646\u0629 | slug | amount\n\u0631\u0635\u064a\u062f | slug | name | amount'});
        return;
      }
      if(['\u062e\u0632\u064a\u0646\u0629','\u0631\u0635\u064a\u062f','\u0627\u0636\u0627\u0641\u0629','\u062d\u0630\u0641'].indexOf(cmd)!==-1){
        const slug=p[1]||'';
        if(!A.canEditGuild(phone, slug)){ await sock.sendMessage(jid,{text:'\u063a\u064a\u0631 \u0645\u0635\u0631\u062d'}); return; }
        const D=C.load(); const gs=D.guilds||{}; let gk=null, g=null;
        for(const k in gs){ if(k.toLowerCase()===slug.toLowerCase()||String(gs[k].slug||'').toLowerCase()===slug.toLowerCase()){ gk=k; g=gs[k]; break; } }
        if(!g){ await sock.sendMessage(jid,{text:'\u0627\u0644\u0646\u0642\u0627\u0628\u0629 \u063a\u064a\u0631 \u0645\u0648\u062c\u0648\u062f\u0629'}); return; }
        g.members=Array.isArray(g.members)?g.members:[];
        if(cmd==='\u062e\u0632\u064a\u0646\u0629' && /^\d{1,12}$/.test(p[2]||'')) g.treasury=Number(p[2]);
        if(cmd==='\u0631\u0635\u064a\u062f' && p[2] && /^\d{1,12}$/.test(p[3]||'')){ const mm=g.members.find(function(x){ return x.name===p[2]; }); if(mm) mm.balance=Number(p[3]); }
        if(cmd==='\u0627\u0636\u0627\u0641\u0629' && p[2] && p[2].length<=30 && !/[<>|]/.test(p[2])){ const mm=g.members.find(function(x){ return x.name===p[2]; }); if(mm){ if(p[3]) mm.role=p[3]; if(p[4]) mm.balance=Number(p[4]); } else g.members.push({name:p[2],role:p[3]||'\u0639\u0636\u0648',balance:Number(p[4]||0),avatar:'',status:'\u0646\u0634\u0637'}); }
        if(cmd==='\u062d\u0630\u0641' && p[2]) g.members=g.members.filter(function(x){ return x.name!==p[2]; });
        C.save(D); const ok=C.gitPush('bot: '+cmd+' '+gk); A.audit(phone,cmd+':'+gk,text);
        await sock.sendMessage(jid,{text: ok?'\u062a\u0645 \u0627\u0644\u062a\u062d\u062f\u064a\u062b \u0648\u0627\u0644\u0631\u0641\u0639':'\u062a\u0645 \u0627\u0644\u062d\u0641\u0638 \u0648\u0641\u0634\u0644 \u0627\u0644\u0631\u0641\u0639'});
        return;
      }
    }catch(e){ console.log('MSG_ERR', e&&e.message?e.message:e); }
  });
}
startApiServer();
start().catch(function(e){ console.log('FATAL', e); process.exit(1); });
