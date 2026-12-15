const fs=require('fs'),path=require('path'),cp=require('child_process');
const ROOT=path.resolve(__dirname,'..'),FILE=path.join(ROOT,'data.js');
function load(){try{delete require.cache[require.resolve(FILE)];}catch(e){}global.window={};require(FILE);return global.window.NORTH_DATA||{};}
function save(D){fs.writeFileSync(FILE,'window.NORTH_DATA = '+JSON.stringify(D,null,2)+';\n','utf8');}
const inFile=process.argv[2];
if(!inFile){console.log('Usage: node tools/import_forms.js ~/storage/downloads/forms.json');process.exit(1);}
let arr=[];
try{arr=JSON.parse(fs.readFileSync(inFile,'utf8'));}catch(e){console.log('BAD_JSON');process.exit(1);}
if(!Array.isArray(arr)){console.log('NOT_ARRAY');process.exit(1);}
const D=load(); D.forms=Array.isArray(D.forms)?D.forms:[]; D.formStats=D.formStats||{attempts:0,published:0,failed:0,pending:0,byType:{},byGuild:{}};
const S=D.formStats; S.byType=S.byType||{}; S.byGuild=S.byGuild||{};
const ids=new Set(D.forms.map(f=>f&&f.id));
let added=0, skipped=0;
for(const f of arr){
  if(!f||!f.text||!f.id||ids.has(f.id)){skipped++;continue;}
  D.forms.unshift(f); ids.add(f.id); added++;
  S.attempts=(S.attempts||0)+1; S.published=(S.published||0)+1;
  S.byType[f.type||'other']=(S.byType[f.type||'other']||0)+1;
  S.byGuild[f.guild||'general']=(S.byGuild[f.guild||'general']||0)+1;
}
save(D);
try{
  cp.execFileSync('git',['-C',ROOT,'add','data.js'],{stdio:'ignore'});
  cp.execFileSync('git',['-C',ROOT,'commit','-m','forms: import '+added],{stdio:'ignore'});
  cp.execFileSync('git',['-C',ROOT,'push','origin','main'],{stdio:'ignore'});
  console.log('FORMS_IMPORTED added='+added+' skipped='+skipped+' pushed=1');
}catch(e){ console.log('FORMS_IMPORTED added='+added+' skipped='+skipped+' pushed=0'); }
