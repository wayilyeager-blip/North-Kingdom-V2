const fs=require('fs'),path=require('path'),vm=require('vm');
const {execFileSync}=require('child_process');
const ROOT=path.resolve(__dirname,'..'),FILE=path.join(ROOT,'data.js');
function load(){const code=fs.readFileSync(FILE,'utf8');const sandbox={window:{}};vm.createContext(sandbox);vm.runInContext(code,sandbox);return sandbox.window.NORTH_DATA;}
function save(data){fs.writeFileSync(FILE,'window.NORTH_DATA = '+JSON.stringify(data,null,2)+';\n','utf8');}
function push(msg){try{execFileSync('git',['-C',ROOT,'add','data.js'],{stdio:'ignore'});execFileSync('git',['-C',ROOT,'commit','-m',msg||'bot: update data'],{stdio:'ignore'});execFileSync('git',['-C',ROOT,'push','origin','main'],{stdio:'ignore'});return true;}catch(e){return false;}}
function findGuild(D,g){const gs=D.guilds||{};if(gs[g])return{key:g,guild:gs[g]};for(const k in gs){if((gs[k].slug||'').toLowerCase()===String(g).toLowerCase())return{key:k,guild:gs[k]};}return null;}
module.exports={load,save,push,findGuild};
