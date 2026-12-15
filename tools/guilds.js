const fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'..'),FILE=path.join(ROOT,'data.js');
function loadData(){try{delete require.cache[require.resolve(FILE)];}catch(e){}global.window={};require(FILE);return global.window.NORTH_DATA||{};}
function norm(s){return String(s||'').replace(/[\uFE0F\u200D\u200E\u200F]/g,'').trim().toLowerCase();}
function resolveGuild(token){
  const D=loadData(),gs=D.guilds||{},t=String(token||'').trim();
  if(!t)return null;
  const tn=norm(t);
  for(const k in gs){
    const g=gs[k];
    if(norm(k)===tn||norm(g.slug)===tn||norm(g.icon)===tn)return{key:k,slug:(g.slug||k.toLowerCase()),guild:g};
  }
  return null;
}
module.exports={resolveGuild,loadData,norm};
