const fs=require('fs'), path=require('path'), cp=require('child_process');
const ROOT=path.resolve(__dirname,'..'), FILE=path.join(ROOT,'data.js');
function load(){ try{ delete require.cache[require.resolve(FILE)]; }catch(e){} global.window={}; require(FILE); return global.window.NORTH_DATA||{}; }
function save(D){ fs.writeFileSync(FILE,'window.NORTH_DATA = '+JSON.stringify(D,null,2)+';\n','utf8'); }
function gitPush(msg){ try{ cp.execFileSync('git',['-C',ROOT,'add','data.js'],{stdio:'ignore'}); cp.execFileSync('git',['-C',ROOT,'commit','-m',msg||'claims: update'],{stdio:'ignore'}); cp.execFileSync('git',['-C',ROOT,'push','origin','main'],{stdio:'ignore'}); return true; }catch(e){ return false; } }
let AUTH=null; try{ AUTH=require('./auth'); }catch(e){}
function ensure(D){ D.claims=Array.isArray(D.claims)?D.claims:[]; D.claimStats=D.claimStats||{}; const s=D.claimStats; s.total=s.total||0; s.pending=s.pending||0; s.paid=s.paid||0; s.rejected=s.rejected||0; D.collectLocks=D.collectLocks||{}; D.weeklyCooldownDays=Number(D.weeklyCooldownDays)||7; }
function parseAmount(s){ if(!s) return 0; const m=String(s).replace(/,/g,'').match(/(\d+(?:\.\d+)?)\s*(k|K|\u0623\u0644\u0641|\u0627\u0644\u0641)?/); if(!m) return 0; let n=parseFloat(m[1]); if(m[2]) n*=1000; return Math.round(n); }
function brackets(line){ const out=[]; const re=/[\u300c\u300e]([^\u300d\u300f]*)[\u300d\u300f]/g; let m; while((m=re.exec(line))){ out.push(m[1]); } return out; }
function cleanName(t){ return String(t||'').replace(/[@\u{1337a}\u200f\u200e]/gu,' ').replace(/\s+/g,' ').trim(); }
function extractClaims(text, type){
  const lines=String(text||'').split(/\r?\n/);
  const out=[];
  let cur=null, reason='', restAmt=0, restMode=false, pendingName=false, pendingReason='';
  function push(member, amount, why){ member=cleanName(member); amount=Number(amount)||0; if(!member||!amount) return; out.push({member, amount, reason: why||''}); }
  for(let i=0;i<lines.length;i++){
    const line=lines[i];
    if(!line.trim()) continue;
    if(pendingName){
      const names=brackets(line).map(cleanName).filter(Boolean);
      let nm=names[0];
      if(!nm){ const mm=line.match(/@([^\s\u300d\u300f]+)/); if(mm) nm=mm[1]; }
      if(nm){ cur=nm; reason=pendingReason; }
      pendingName=false;
      continue;
    }
    if(/\u0628\u0642\u064a\u0629\s*\u0627\u0644\u0645\u0634\u062a\u0631\u0643\u064a\u0646/.test(line)){
      const br=brackets(line); let amt=br.length?parseAmount(br[0]):0;
      if(amt){ restMode=true; restAmt=amt; cur=null; continue; }
    }
    if(restMode){
      if(/[\u300c\u300e]/.test(line)){
        const names=brackets(line);
        for(const n of names){ const nm=cleanName(n); if(nm && !/^\d+$/.test(nm)) push(nm, restAmt, '\u0628\u0642\u064a\u0629 \u0627\u0644\u0645\u0634\u062a\u0631\u0643\u064a\u0646'); }
      }
      if(/\u0627\u0644\u0645\u0631\u0643\u0632\s*(\u0627\u0644\u0623\u0648\u0644|\u0627\u0644\u0627\u0648\u0644|\u0627\u0644\u062b\u0627\u0646\u064a|\u0627\u0644\u062b\u0627\u0644\u062b)/.test(line)){ restMode=false; }
      if(restMode) continue;
    }
    if(/[\u23d4\u232c]/.test(line) && !/\u0627\u0644\u0645\u0631\u0643\u0632|\u0627\u0644\u0641\u0627\u0626\u0632|\u0627\u0644\u0639\u0636\u0648|\u0627\u0644\u0645\u0642\u062f\u0645|\u0635\u0627\u062d\u0628|\u0627\u0644\u062c\u0627\u0626|\u0645\u0643\u0627\u0641/.test(line)){ cur=null; }
    let matched=null;
    if(/\u0627\u0644\u0645\u0631\u0643\u0632\s*\u0627\u0644\u0623\u0648\u0644|\u0627\u0644\u0645\u0631\u0643\u0632\s*\u0627\u0644\u0627\u0648\u0644|\u{1F947}/u.test(line)) matched='\u0627\u0644\u0645\u0631\u0643\u0632 \u0627\u0644\u0623\u0648\u0644';
    else if(/\u0627\u0644\u0645\u0631\u0643\u0632\s*\u0627\u0644\u062b\u0627\u0646\u064a|\u{1F948}/u.test(line)) matched='\u0627\u0644\u0645\u0631\u0643\u0632 \u0627\u0644\u062b\u0627\u0646\u064a';
    else if(/\u0627\u0644\u0645\u0631\u0643\u0632\s*\u0627\u0644\u062b\u0627\u0644\u062b|\u{1F949}/u.test(line)) matched='\u0627\u0644\u0645\u0631\u0643\u0632 \u0627\u0644\u062b\u0627\u0644\u062b';
    else if(/\u0627\u0644\u0641\u0627\u0626\u0632|\u0627\u0644\u0641\u0627\u064a\u0632/.test(line)) matched='\u0627\u0644\u0641\u0627\u0626\u0632';
    else if(/\u0627\u0644\u0645\u064f?\u0640?\u0642\u064e?\u0640?\u062f\u0651\u0650?\u0645|\u0627\u0644\u0645\u0642\u062f\u0645/.test(line)) matched='\u0627\u0644\u0645\u0642\u062f\u0645';
    else if(/\u0627\u0644\u0639\u0636\u0648|\u0635\u0627\u062d\u0628\s*\u0627\u0644\u0631\u0633\u0627\u0644\u0629/.test(line)) matched='\u0627\u0644\u0639\u0636\u0648';
    if(matched){
      let names=brackets(line).map(cleanName).filter(Boolean);
      if(!names.length){ const mm=line.match(/@([^\s\u300d\u300f]+)/); if(mm) names=[mm[1]]; }
      if(names.length){ cur=names[0]; reason=matched; } else { cur=null; pendingName=true; pendingReason=matched; }
      continue;
    }
    if(/\u062c\u0627\u0626[\u0650]?\u0632\u0629|\u0645\u0643\u0627\u0641\u0623\u0629|\u0645\u0643\u0627\u0641\u0627\u0647/.test(line)){
      let amt=0; const br=brackets(line); if(br.length) amt=parseAmount(br[0]);
      if(!amt){ const m=line.match(/(\d+(?:\.\d+)?\s*(?:k|K)?)/); if(m) amt=parseAmount(m[1]); }
      if(amt && cur){ push(cur, amt, reason); cur=null; }
    }
  }
  return out;
}
function resolveMember(guild, raw){
  const ms=guild.members||[];
  const target=cleanName(raw).toLowerCase();
  if(!target) return null;
  for(const m of ms){ if(String(m.name||'').toLowerCase()===target) return m; }
  if(/^\d+$/.test(target)){
    for(const m of ms){ if(String(m.phone||'').replace(/\D/g,'')===target) return m; }
  }
  return null;
}
function addClaimsForForm(D, form){
  ensure(D);
  if(!form || !form.guild || form.guild==='general') return [];
  const gs=D.guilds||{}; let g=null, gkey='';
  for(const k in gs){ if(String(gs[k].slug||'').toLowerCase()===String(form.guild).toLowerCase()){ g=gs[k]; gkey=k; break; } }
  if(!g) return [];
  const parsed=extractClaims(form.text, form.type);
  const created=[];
  for(const c of parsed){
    const mem=resolveMember(g, c.member);
    const memberName=mem?mem.name:c.member;
    const id='CLM-'+new Date().getFullYear()+'-'+Math.random().toString(36).slice(2,7).toUpperCase();
    const claim={ id, formId:form.id, guild:form.guild, guildName:gkey, member:memberName, memberRaw:c.member, amount:c.amount, reason:c.reason||form.title||form.type, status:'pending', createdAt:new Date().toISOString(), paidAt:'', paidBy:'' };
    D.claims.unshift(claim); D.claimStats.total++; D.claimStats.pending++; created.push(claim);
  }
  return created;
}
function getLock(D, slug){
  ensure(D);
  const last=D.collectLocks[slug];
  const days=D.weeklyCooldownDays;
  if(!last) return {locked:false, last:'', nextAt:'', daysLeft:0};
  const lastMs=new Date(last).getTime();
  const nextMs=lastMs+days*24*3600*1000;
  const now=Date.now();
  if(now>=nextMs) return {locked:false, last, nextAt:'', daysLeft:0};
  return {locked:true, last, nextAt:new Date(nextMs).toISOString(), daysLeft:Math.ceil((nextMs-now)/(24*3600*1000))};
}
function buildAnnouncementForm(gkey, g, paid, currency, treasury){
  const lines=[];
  lines.push('*\u274c\u274c \u0627\u062f\u0627\u0631\u0629 \u0646\u0640\u0640\u0648\u0631\u062b \u02bc\u2660\ufe0f\u02b9 \u6b53\u8fce\u200f\u200f \u274d*');
  lines.push('*\u232c \u22c5 \u2508\u2500\u2500\u2500\u2505 \u22c4\u200f \u2752\u2660\ufe0f\u2753 \u22c4 \u2505\u2500\u2500\u2500\u2508 \u22c5 \u232c*');
  lines.push('*\u0060\u200f\u0060 \u2022\u200f \u2752 \u{1F3E6} \u062a\u0645 \u062a\u062d\u062f\u064a\u062b \u0627\u0644\u0628\u0646\u0643 \u{1F3E6} \u2753 \u0060\u2022\u0060 \u200f*');
  lines.push('');
  lines.push('\u062a\u0645 \u062a\u062d\u0635\u064a\u0644 \u062c\u0648\u0627\u0626\u0632 \u0646\u0642\u0627\u0628\u0629 ' + gkey + ' \u0628\u0646\u062c\u0627\u062d:');
  lines.push('');
  let total=0;
  paid.forEach(function(p){
    total+=Number(p.amount||0);
    lines.push('\u2022 ' + p.member + ' \u2014 ' + Number(p.amount||0).toLocaleString('en-US') + ' ' + currency);
  });
  lines.push('');
  lines.push('*\u232c \u250a\u0625\u062c\u0645\u0627\u0644\u064a \u0627\u0644\u062a\u062d\u0635\u064a\u0644 \u{1F4B0} :-*');
  lines.push('\u2022\u200f\u300c ' + total.toLocaleString('en-US') + ' ' + currency + ' \u300d');
  lines.push('');
  lines.push('*\u232c \u250a\u0631\u0635\u064a\u062f \u0627\u0644\u062e\u0632\u064a\u0646\u0629 \u0627\u0644\u0645\u062a\u0628\u0642\u064a \u{1F3E6} :-*');
  lines.push('\u2022\u200f\u300c ' + Number(treasury||0).toLocaleString('en-US') + ' ' + currency + ' \u300d');
  lines.push('*\u232c \u22c5 \u2508\u2500\u2500\u2500\u2505 \u22c4\u200f \u2752 \u2660\ufe0f \u2753 \u22c4 \u2505\u2500\u2500\u2500\u2508 \u22c5 \u232c*');
  lines.push(' *\u300c \u2660\ufe0f \u738b\u56fd \u22c4 N\u1d0f\u0280\u1d1b\u029c \u{1337a} ' + gkey.toUpperCase() + ' \u300d*');
  lines.push('         *\u0060\u200f\u0060 \u2022\u200f\u0060 \u30ae\u30eb\u30c9 \u0060\u2022\u0060 \u200f*');
  return lines.join('\n');
}
function collectPending(guildSlug, phone){
  const D=load(); ensure(D);
  const slug=String(guildSlug||'').toLowerCase();
  const gs=D.guilds||{}; let g=null, gkey='';
  for(const k in gs){ if(String(gs[k].slug||'').toLowerCase()===slug){ g=gs[k]; gkey=k; break; } }
  if(!g) return {ok:false, reason:'guild_not_found'};
  if(AUTH && phone && phone!=='web' && !AUTH.canEditGuild(phone, slug)) return {ok:false, reason:'unauthorized'};
  const lock=getLock(D, slug);
  if(lock.locked) return {ok:false, reason:'weekly_locked', nextAt:lock.nextAt, daysLeft:lock.daysLeft};
  const pending=(D.claims||[]).filter(function(c){ return c.status==='pending' && String(c.guild||'').toLowerCase()===slug; });
  if(!pending.length) return {ok:false, reason:'no_pending'};
  const totalNeed=pending.reduce(function(s,c){ return s+Number(c.amount||0); }, 0);
  const have=Number(g.treasury||0);
  if(totalNeed > have) return {ok:false, reason:'insufficient_treasury', need:totalNeed, have:have};
  const paid=[]; const operations=D.operations=D.operations||{};
  for(const c of pending){
    const mem=(g.members||[]).find(function(m){ return m.name===c.member; });
    if(!mem){ c.status='rejected'; c.note='member_not_found'; continue; }
    g.treasury=Number(g.treasury||0)-Number(c.amount||0);
    mem.balance=Number(mem.balance||0)+Number(c.amount||0);
    c.status='paid'; c.paidAt=new Date().toISOString(); c.paidBy=phone||'web';
    const rid='NRTH-'+new Date().getFullYear()+'-'+Math.random().toString(36).slice(2,7).toUpperCase();
    operations[c.member]=operations[c.member]||[];
    operations[c.member].unshift({
      id:rid, type:'in', title:'\u062a\u062d\u0635\u064a\u0644 \u062c\u0627\u0626\u0632\u0629',
      subtitle:(c.reason||'')+' \u2014 '+c.formId,
      amount:Number(c.amount||0),
      date:new Date().toISOString().slice(0,10),
      status:'\u0645\u0643\u062a\u0645\u0644\u0629'
    });
    paid.push({id:c.id, member:c.member, amount:c.amount, reason:c.reason||''});
  }
  if(!paid.length) return {ok:false, reason:'no_valid_members'};
  D.claimStats.pending=Math.max(0, (D.claimStats.pending||0)-paid.length);
  D.claimStats.paid=(D.claimStats.paid||0)+paid.length;
  D.collectLocks[slug]=new Date().toISOString();
  const currency=D.currency||'\u0631\u064a\u0627\u0644';
  const annText=buildAnnouncementForm(gkey, g, paid, currency, g.treasury);
  const formId='FRM-'+new Date().getFullYear()+'-'+Math.random().toString(36).slice(2,7).toUpperCase();
  const form={ id:formId, type:'bank_update', title:'\u062a\u0645 \u062a\u062d\u062f\u064a\u062b \u0627\u0644\u0628\u0646\u0643', guild:slug, guildName:gkey, guildIcon:g.icon||'\u2744\ufe0f', by:phone||'web', date:new Date().toISOString(), status:'published', text:annText, chars:annText.length };
  D.forms=Array.isArray(D.forms)?D.forms:[];
  D.forms.unshift(form);
  D.formStats=D.formStats||{}; D.formStats.byType=D.formStats.byType||{}; D.formStats.byGuild=D.formStats.byGuild||{};
  D.formStats.byType.bank_update=(D.formStats.byType.bank_update||0)+1;
  D.formStats.byGuild[slug]=(D.formStats.byGuild[slug]||0)+1;
  D.formStats.attempts=(D.formStats.attempts||0)+1;
  D.formStats.published=(D.formStats.published||0)+1;
  save(D);
  const pushed=gitPush('claims: collect '+paid.length+' for '+slug);
  return {ok:true, paid:paid, total:totalNeed, newTreasury:g.treasury, formId:formId, announceText:annText, pushed:pushed};
}
module.exports={extractClaims, addClaimsForForm, collectPending, getLock, load, save, gitPush, ensure, parseAmount, buildAnnouncementForm};
