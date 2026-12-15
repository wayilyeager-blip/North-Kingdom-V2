#!/usr/bin/env node
const fs=require('fs'),path=require('path'),cp=require('child_process');
const ROOT=path.resolve(__dirname,'..'),FILE=path.join(ROOT,'data.js');
const R={LORD:'\u0627\u0644\u0644\u0648\u0631\u062f',MIN:'\u0648\u0632\u064a\u0631',MOD:'\u0645\u0634\u0631\u0641',MEM:'\u0639\u0636\u0648',ACT:'\u0646\u0634\u0637'};
function load(){try{delete require.cache[require.resolve(FILE)];}catch(e){}global.window={};require(FILE);return global.window.NORTH_DATA||{};}
function save(D){fs.writeFileSync(FILE,'window.NORTH_DATA = '+JSON.stringify(D,null,2)+';\n','utf8');}
function normRole(x){const s=String(x||'').trim();if(!s)return R.MEM;const l=s.toLowerCase();
if(l==='lord'||l==='leader'||s===R.LORD||s==='\u0644\u0648\u0631\u062f')return R.LORD;
if(l==='minister'||s===R.MIN)return R.MIN;
if(l==='mod'||l==='moderator'||s===R.MOD)return R.MOD;
if(l==='member'||s===R.MEM)return R.MEM;return s;}
function findGuild(D,key){const gs=D.guilds||{};if(gs[key])return{key,g:gs[key]};const k0=String(key||'').toLowerCase();for(const k in gs){if(k.toLowerCase()===k0||String(gs[k].slug||'').toLowerCase()===k0)return{key:k,g:gs[k]};}return null;}
function push(msg){try{cp.execFileSync('git',['-C',ROOT,'add','data.js'],{stdio:'ignore'});cp.execFileSync('git',['-C',ROOT,'commit','-m',msg||'update data.js'],{stdio:'ignore'});cp.execFileSync('git',['-C',ROOT,'push','origin','main'],{stdio:'ignore'});return true;}catch(e){return false;}}
function parseText(D,txt){const out={};let cur=null;const lines=String(txt).replace(/^\uFEFF/,'').split(/\r?\n/);
for(const raw of lines){const line=raw.trim();if(!line)continue;
if(line[0]==='#'||line[0]==='@'||line[0]==='['){let nm=line.replace(/^[#@\[]+/,'').replace(/\]$/,'').trim();nm=nm.split('|')[0].trim();const fg=findGuild(D,nm);cur=fg?fg.key:nm;out[cur]=out[cur]||[];continue;}
if(!cur)continue;const p=line.split('|').map(x=>x.trim());if(!p[0])continue;
out[cur].push({name:p[0],role:normRole(p[1]),balance:Number((p[2]||'0').replace(/[^0-9.-]/g,''))||0,avatar:p[3]||'',status:p[4]||R.ACT});}
return out;}
function importFile(D,file){const ext=path.extname(file).toLowerCase();const raw=fs.readFileSync(file,'utf8');let data={};
if(ext==='.json'){const o=JSON.parse(raw.replace(/^\uFEFF/,''));if(o.guilds){for(const k in o.guilds){const fg=findGuild(D,k)||findGuild(D,o.guilds[k].slug||'');if(!fg){console.log('SKIP '+k);continue;}if(o.guilds[k].treasury!=null)fg.g.treasury=Number(o.guilds[k].treasury)||0;data[fg.key]=o.guilds[k].members||[];}}else{for(const k in o){const fg=findGuild(D,k);if(!fg){console.log('SKIP '+k);continue;}data[fg.key]=Array.isArray(o[k])?o[k]:(o[k].members||[]);}}}
else data=parseText(D,raw);
let total=0;
for(const gk in data){const fg=findGuild(D,gk);if(!fg){console.log('SKIP '+gk);continue;}const arr=data[gk].map(m=>({name:String(m.name||'').trim(),role:normRole(m.role),balance:Number(m.balance||0)||0,avatar:String(m.avatar||'').trim(),status:m.status||R.ACT})).filter(m=>m.name);fg.g.members=arr;total+=arr.length;console.log('OK '+fg.key+' = '+arr.length+' members');}
return total;}
const cmd=process.argv[2]||'help';const a=process.argv.slice(3);let D=load();let changed=false;
if(cmd==='list'||cmd==='guilds'){const gs=D.guilds||{};console.log('Treasury: '+(D.treasury||0).toLocaleString('en-US'));for(const k in gs){console.log('- '+k+' ['+(gs[k].slug||k.toLowerCase())+'] | members='+((gs[k].members||[]).length)+' | treasury='+Number(gs[k].treasury||0).toLocaleString('en-US')+(gs[k].femaleOnly?' | FEMALE/LOCKED':''));}}
else if(cmd==='show'){const fg=findGuild(D,a[0]);if(!fg){console.log('Guild not found');}else{console.log('== '+fg.key+' ==');(fg.g.members||[]).forEach((m,i)=>console.log((i+1)+'. '+m.name+' | '+m.role+' | '+Number(m.balance||0).toLocaleString('en-US')+' | '+(m.avatar||'-')));}}
else if(cmd==='add'){const fg=findGuild(D,a[0]);if(!fg||!a[1]){console.log('Usage: add <guild> <name> <role> [balance] [avatar]');}else{const m={name:a[1],role:normRole(a[2]),balance:Number(a[3]||0)||0,avatar:a[4]||'',status:R.ACT};const arr=Array.isArray(fg.g.members)?fg.g.members:[];const i=arr.findIndex(x=>x.name===m.name);if(i>=0)arr[i]=Object.assign({},arr[i],m);else arr.push(m);fg.g.members=arr;changed=true;console.log('ADDED '+m.name+' -> '+fg.key);}}
else if(cmd==='set-avatar'){const fg=findGuild(D,a[0]);const m=fg&&(fg.g.members||[]).find(x=>x.name===a[1]);if(!m){console.log('Member not found');}else{m.avatar=a[2]||'';changed=true;console.log('AVATAR '+m.name+' = '+m.avatar);}}
else if(cmd==='set-balance'){const fg=findGuild(D,a[0]);const m=fg&&(fg.g.members||[]).find(x=>x.name===a[1]);if(!m){console.log('Member not found');}else{m.balance=Number(a[2]||0)||0;changed=true;console.log('BAL '+m.name+' = '+m.balance);}}
else if(cmd==='set-treasury'){const fg=findGuild(D,a[0]);if(!fg){console.log('Guild not found');}else{fg.g.treasury=Number(a[1]||0)||0;changed=true;console.log('TREASURY '+fg.key+' = '+fg.g.treasury);}}
else if(cmd==='remove'){const fg=findGuild(D,a[0]);if(!fg){console.log('Guild not found');}else{const n=(fg.g.members||[]).length;fg.g.members=(fg.g.members||[]).filter(x=>x.name!==a[1]);changed=true;console.log('REMOVED '+(n-fg.g.members.length)+' from '+fg.key);}}
else if(cmd==='import'){if(!a[0]){console.log('Usage: import <file>');}else{const n=importFile(D,a[0]);changed=n>0;console.log('IMPORTED total '+n);}}
else if(cmd==='push'){const ok=push(a.join(' ')||'update data.js');console.log(ok?'PUSHED':'PUSH_FAILED');}
else{console.log('Commands: list | show <guild> | add <guild> <name> <role> [bal] [avatar] | set-avatar <guild> <name> <path> | set-balance <guild> <name> <amt> | set-treasury <guild> <amt> | remove <guild> <name> | import <file> | push [msg]');}
if(changed){save(D);console.log('SAVED data.js');}
