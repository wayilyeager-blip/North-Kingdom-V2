const fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'..');
const FILE=path.join(ROOT,'.private','auth.json');
let cache=null;
function loadAuth(){ if(cache) return cache; try{cache=JSON.parse(fs.readFileSync(FILE,'utf8'));}catch(e){cache={admins:[],guildLords:{},lockedGuilds:[],blockAllForLocked:true};} return cache; }
function norm(p){ return String(p||'').replace(/\D/g,''); }
function isAdmin(phone){ return (loadAuth().admins||[]).map(norm).includes(norm(phone)); }
function isLocked(slug){ return (loadAuth().lockedGuilds||[]).map(x=>String(x).toLowerCase()).includes(String(slug||'').toLowerCase()); }
function canEditGuild(phone, slug){
  if(isLocked(slug)) return false;              // النقابات المقفلة: لا أحد (حتى الأدمن)
  if(isAdmin(phone)) return true;               // الأدمن يعدل أي نقابة غير مقفلة
  const list=(loadAuth().guildLords||{})[String(slug||'').toLowerCase()]||[];
  return list.map(norm).includes(norm(phone));  // اللورد: نقابته فقط
}
function canUseBot(phone){ return isAdmin(phone)||Object.values(loadAuth().guildLords||{}).some(l=>l.map(norm).includes(norm(phone))); }
function audit(phone,action,detail){
  try{ fs.mkdirSync(path.join(ROOT,'logs'),{recursive:true});
    fs.appendFileSync(path.join(ROOT,'logs','audit.log'), new Date().toISOString()+' | '+norm(phone)+' | '+action+' | '+(detail||'')+'\n');
  }catch(e){}
}
module.exports={loadAuth,isAdmin,isLocked,canEditGuild,canUseBot,audit,norm};
