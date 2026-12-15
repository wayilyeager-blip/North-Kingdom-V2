const fs=require('fs'),path=require('path'),crypto=require('crypto'),cp=require('child_process');
const ROOT=path.resolve(__dirname,'..'),FILE=path.join(ROOT,'data.js');
function load(){try{delete require.cache[require.resolve(FILE)];}catch(e){}global.window={};require(FILE);return global.window.NORTH_DATA||{};}
function save(D){fs.writeFileSync(FILE,'window.NORTH_DATA = '+JSON.stringify(D,null,2)+';\n','utf8');}
const inFile=process.argv[2];
if(!inFile){console.log('Usage: node tools/apply_avatars.js ~/storage/downloads/avatars.json');process.exit(1);}
let map={};
try{map=JSON.parse(fs.readFileSync(inFile,'utf8'));}catch(e){console.log('BAD_JSON');process.exit(1);}
const D=load(), gs=D.guilds||{}, dir=path.join(ROOT,'avatars');
fs.mkdirSync(dir,{recursive:true});
let done=0, miss=0;
for(const name in map){
  const v=String(map[name]||'');
  const m=v.match(/^data:image\/(?:jpeg|jpg|png|webp);base64,(.+)$/i);
  if(!m) continue;
  const buf=Buffer.from(m[1],'base64');
  const hash=crypto.createHash('md5').update(name,'utf8').digest('hex').slice(0,12);
  const fname='u_'+hash+'.jpg';
  fs.writeFileSync(path.join(dir,fname),buf);
  let hit=false;
  for(const k in gs){
    const ms=gs[k].members||[];
    for(const mm of ms){ if(mm.name===name){ mm.avatar='avatars/'+fname; hit=true; } }
  }
  if(hit) done++; else miss++;
}
save(D);
try{
  cp.execFileSync('git',['-C',ROOT,'add','data.js','avatars'],{stdio:'ignore'});
  cp.execFileSync('git',['-C',ROOT,'commit','-m','avatars: update'],{stdio:'ignore'});
  cp.execFileSync('git',['-C',ROOT,'push','origin','main'],{stdio:'ignore'});
  console.log('AVATARS_APPLIED done='+done+' miss='+miss+' pushed=1');
}catch(e){ console.log('AVATARS_APPLIED done='+done+' miss='+miss+' pushed=0'); }
