const { spawn, execFileSync } = require('child_process');
const fs=require('fs'), path=require('path');
const ROOT=__dirname, FILE=path.join(ROOT,'data.js');
const port=process.argv[2]||'3456';
console.log('TUNNEL_START port='+port);
const child=spawn('npx',['localtunnel','--port',port],{cwd:ROOT,shell:true});
let found=false;
child.stdout.on('data', function(d){
  const s=d.toString(); process.stdout.write(s);
  if(found) return;
  const m=s.match(/https:\/\/[^\s]+loca\.lt/);
  if(m){ found=true; const url=m[0]; console.log('\nTUNNEL_URL='+url); updateData(url); }
});
child.stderr.on('data', function(d){ process.stderr.write(d.toString()); });
child.on('close', function(c){ console.log('TUNNEL_CLOSED', c); });
function updateData(url){
  try{
    delete require.cache[require.resolve(FILE)];
    global.window={}; require(FILE);
    const D=global.window.NORTH_DATA;
    D.collectApiUrl=url.replace(/\/$/,'');
    fs.writeFileSync(FILE,'window.NORTH_DATA = '+JSON.stringify(D,null,2)+';\n','utf8');
    try{
      execFileSync('git',['-C',ROOT,'add','data.js'],{stdio:'ignore'});
      execFileSync('git',['-C',ROOT,'commit','-m','tunnel: update api url'],{stdio:'ignore'});
      execFileSync('git',['-C',ROOT,'push','origin','main'],{stdio:'ignore'});
      console.log('TUNNEL_URL_PUSHED');
    }catch(e){ console.log('PUSH_FAILED', e.message); }
  }catch(e){ console.log('UPDATE_ERR', e.message); }
}
