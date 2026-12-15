const { default: makeWASocket, useMultiFileAuthState, DisconnectReason, fetchLatestBaileysVersion } = require('@whiskeysockets/baileys');
const pino=require('pino'), http=require('http'), fs=require('fs'), path=require('path');
const A=require('./tools/auth'), F=require('./tools/forms'), C=require('./tools/claims');
const ROOT=__dirname, PRIV=path.join(ROOT,'.private'), GROUPS_FILE=path.join(PRIV,'groups.json'), AUTH_FILE=path.join(PRIV,'auth.json');
const API_PORT=Number(process.env.NORTH_API_PORT||3456);
function readAuth(){try{return JSON.parse(fs.readFileSync(AUTH_FILE,'utf8'))||{};}catch(e){return {};}}
function loadToken(){return String(readAuth().apiToken||'');}
function loadBotPhone(){return String(readAuth().botPhone||'').replace(/\D/g,'');}
function saveGroupJid(slug,jid){try{fs.mkdirSync(PRIV,{recursive:true});const d=fs.existsSync(GROUPS_FILE)?JSON.parse(fs.readFileSync(GROUPS_FILE,'utf8')):{};d[String(slug||'').toLowerCase()]=jid;fs.writeFileSync(GROUPS_FILE,JSON.stringify(d,null,2));}catch(e){}}
function loadGroupJid(slug){try{const d=JSON.parse(fs.readFileSync(GROUPS_FILE,'utf8'));return d[String(slug||'').toLowerCase()]||'';}catch(e){return '';}}
const RATE=new Map();
function rateOk(p){const t=Date.now();const a=(RATE.get(p)||[]).filter(x=>t-x<60000);if(a.length>=20)return false;a.push(t);RATE.set(p,a);return true;}
let SOCK=null;
function startApiServer(){
  const srv=http.createServer((req,res)=>{
    res.setHeader('Access-Control-Allow-Origin','*');
    res.setHeader('Access-Control-Allow-Methods','POST, GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers','Content-Type, Authorization, X-API-Token, bypass-tunnel-reminder, X-Pinggy-No-Screen');
    if(req.method==='OPTIONS'){res.writeHead(204);res.end();return;}
    if(req.method==='POST' && req.url==='/api/collect'){
      let body='';req.on('data',c=>{body+=c;if(body.length>2048)req.destroy();});
      req.on('end',async()=>{
        try{
          const data=JSON.parse(body||'{}'), token=String(data.token||req.headers['x-api-token']||'');
          if(!loadToken()||token!==loadToken()){res.writeHead(403,{'Content-Type':'application/json'});res.end(JSON.stringify({ok:false,reason:'bad_token'}));return;}
          const guild=String(data.guild||'').toLowerCase();
          if(!guild){res.writeHead(400,{'Content-Type':'application/json'});res.end(JSON.stringify({ok:false,reason:'no_guild'}));return;}
          const result=C.collectPending(guild,'web');
          if(result.ok&&result.announceText&&SOCK){
            const gJid=loadGroupJid(guild);
            if(gJid){try{await SOCK.sendMessage(gJid,{text:result.announceText});console.log('ANN_SENT',guild);}catch(e){console.log('ANN_ERR',e.message);}}
          }
          res.writeHead(200,{'Content-Type':'application/json'});res.end(JSON.stringify(result));
        }catch(e){res.writeHead(500,{'Content-Type':'application/json'});res.end(JSON.stringify({ok:false,reason:'server_error',error:e.message}));}
      });return;
    }
    if(req.method==='GET'&&req.url.startsWith('/api/status')){try{const u=new URL(req.url,'http://x'),guild=String(u.searchParams.get('g')||'').toLowerCase(),D=C.load(),lock=C.getLock(D,guild),pending=(D.claims||[]).filter(c=>c.status==='pending'&&String(c.guild||'').toLowerCase()===guild);res.writeHead(200,{'Content-Type':'application/json'});res.end(JSON.stringify({ok:true,guild,lock,pending:pending.length,pendingTotal:pending.reduce((s,c)=>s+Number(c.amount||0),0)}));}catch(e){res.writeHead(500);res.end('{}');}return;}
    if(req.method==='GET'&&req.url==='/api/ping'){res.writeHead(200,{'Content-Type':'application/json'});res.end(JSON.stringify({ok:true,t:Date.now()}));return;}
    res.writeHead(404);res.end('not found');
  });
  srv.listen(API_PORT,'0.0.0.0',()=>console.log('API_LISTENING port='+API_PORT));
  return srv;
}
async function start(){
  const { state, saveCreds } = await useMultiFileAuthState('auth_info_baileys');
  let version;try{version=(await fetchLatestBaileysVersion()).version;}catch(e){}
  const sock=makeWASocket({version,logger:pino({level:'silent'}),auth:state,browser:['North Kingdom Bot','Chrome','1.0.0']});
  SOCK=sock;sock.ev.on('creds.update',saveCreds);
  let pairingRequested=false;
  sock.ev.on('connection.update',async u=>{
    const {connection,lastDisconnect,qr}=u;
    if(qr&&!pairingRequested&&!state.creds.registered){
      pairingRequested=true;const p=loadBotPhone();
      if(p){try{const code=await sock.requestPairingCode(p);console.log('PAIRING_CODE='+code);}catch(e){console.log('PAIRING_ERR',e&&e.message?e.message:e);}}
      else console.log('NO_BOT_PHONE_SET');
    }
    if(connection==='close'){
      const code=lastDisconnect&&lastDisconnect.error&&lastDisconnect.error.output&&lastDisconnect.error.output.statusCode;
      const rec=code!==DisconnectReason.loggedOut;console.log('CLOSE',code,'RECONNECT',rec);if(rec)start();
    }else if(connection==='open'){console.log('BOT_CONNECTED');}
  });
  sock.ev.on('messages.upsert',async m=>{
    try{
      if(m.type!=='notify')return;const msg=m.messages&&m.messages[0];if(!msg||!msg.message||msg.key.fromMe)return;
      const jid=msg.key.remoteJid||'',phone=String(jid.split('@')[0]||'').split(':')[0];
      const text=String(msg.message.conversation||(msg.message.extendedTextMessage&&msg.message.extendedTextMessage.text)||(msg.message.imageMessage&&msg.message.imageMessage.caption)||'').trim();
      if(!text)return;
      const isGroup=jid.endsWith('@g.us'),looksForm=text.indexOf('\u2772')!==-1&&text.indexOf('\u2773')!==-1&&text.indexOf('\u2660')!==-1;
      if(isGroup){
        if(!looksForm)return;
        const slug=F.detectGuild(text);
        if(slug){saveGroupJid(slug,jid);if(A.canSubmitForm&&!A.canSubmitForm(phone,slug)){console.log('FORM_DENIED',phone,slug);return;}}
        const r=F.submitText({text,phone,autoPush:true});console.log(r.ok?'FORM_SAVED':'FORM_FAIL',r.id||r.reason,slug,r.type||'');
        return;
      }
      if(!A.canUseBot(phone)||!rateOk(phone))return;
      if(looksForm){const r=F.submitText({text,phone,autoPush:true});await sock.sendMessage(jid,{text:r.ok?'\u2705 \u062a\u0645 \u0627\u0644\u0646\u0634\u0631: '+r.title:'\u274c \u0641\u0634\u0644: '+r.reason});return;}
      const p=text.split('|').map(s=>s.trim()),cmd=p[0];
      if(cmd==='\u062a\u062d\u0635\u064a\u0644'&&p[1]){const slug=p[1].toLowerCase(),r=C.collectPending(slug,phone);if(r.ok){await sock.sendMessage(jid,{text:'\u2705 \u062a\u0645 \u0627\u0644\u062a\u062d\u0635\u064a\u0644 '+r.paid.length+' \u2014 '+Number(r.total).toLocaleString('en-US')});const gJid=loadGroupJid(slug);if(gJid&&r.announceText){try{await sock.sendMessage(gJid,{text:r.announceText});}catch(e){}}}else await sock.sendMessage(jid,{text:'\u274c '+r.reason});return;}
      if(cmd==='\u0645\u0637\u0627\u0644\u0628\u0627\u062a'&&p[1]){const D=C.load(),c=(D.claims||[]).filter(x=>x.status==='pending'&&String(x.guild||'').toLowerCase()===p[1].toLowerCase());await sock.sendMessage(jid,{text:c.length?c.map(x=>x.id+' | '+x.member+' | '+x.amount).join('\n'):'\u0644\u0627 \u064a\u0648\u062c\u062f'});return;}
      if(['\u062e\u0632\u064a\u0646\u0629','\u0631\u0635\u064a\u062f','\u0627\u0636\u0627\u0641\u0629','\u062d\u0630\u0641'].includes(cmd)){
        const slug=p[1]||'';if(!A.canEditGuild(phone,slug)){await sock.sendMessage(jid,{text:'\u063a\u064a\u0631 \u0645\u0635\u0631\u062d'});return;}
        const D=C.load(),gs=D.guilds||{};let gk=null,g=null;for(const k in gs){if(k.toLowerCase()===slug.toLowerCase()||String(gs[k].slug||'').toLowerCase()===slug.toLowerCase()){gk=k;g=gs[k];break;}}
        if(!g){await sock.sendMessage(jid,{text:'\u063a\u064a\u0631 \u0645\u0648\u062c\u0648\u062f'});return;}
        g.members=Array.isArray(g.members)?g.members:[];
        if(cmd==='\u062e\u0632\u064a\u0646\u0629'&&/^\d{1,12}$/.test(p[2]||''))g.treasury=Number(p[2]);
        if(cmd==='\u0631\u0635\u064a\u062f'&&p[2]&&/^\d{1,12}$/.test(p[3]||'')){const mm=g.members.find(x=>x.name===p[2]);if(mm)mm.balance=Number(p[3]);}
        if(cmd==='\u0627\u0636\u0627\u0641\u0629'&&p[2]){const mm=g.members.find(x=>x.name===p[2]);if(mm){if(p[3])mm.role=p[3];if(p[4])mm.balance=Number(p[4]);}else g.members.push({name:p[2],role:p[3]||'\u0639\u0636\u0648',balance:Number(p[4]||0),avatar:'',status:'\u0646\u0634\u0637'});}
        if(cmd==='\u062d\u0630\u0641'&&p[2])g.members=g.members.filter(x=>x.name!==p[2]);
        C.save(D);const ok=C.gitPush('bot: '+cmd+' '+gk);await sock.sendMessage(jid,{text:ok?'\u062a\u0645 \u0627\u0644\u0631\u0641\u0639':'\u0641\u0634\u0644 \u0627\u0644\u0631\u0641\u0639'});
      }
    }catch(e){console.log('MSG_ERR',e&&e.message?e.message:e);}
  });
}
startApiServer();
start().catch(e=>{console.log('FATAL',e);process.exit(1);});
