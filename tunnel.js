const localtunnel=require('localtunnel');
const { execFileSync }=require('child_process');
const fs=require('fs'), path=require('path');
const ROOT=__dirname, FILE=path.join(ROOT,'data.js');
const port=Number(process.argv[2]||3456);
console.log('TUNNEL_START port='+port);
function updateData(url){
  try{
    delete require.cache[require.resolve(FILE)];
    global.window={}; require(FILE);
    const D=global.window.NORTH_DATA;
    D.collectApiUrl=String(url||'').replace(/\/$/,'');
    fs.writeFileSync(FILE,'window.NORTH_DATA = '+JSON.stringify(D,null,2)+';\n','utf8');
    try{
      execFileSync('git',['-C',ROOT,'add','data.js'],{stdio:'ignore'});
      execFileSync('git',['-C',ROOT,'commit','-m','tunnel: update api url'],{stdio:'ignore'});
      execFileSync('git',['-C',ROOT,'push','origin','main'],{stdio:'ignore'});
      console.log('TUNNEL_URL_PUSHED', D.collectApiUrl);
    }catch(e){ console.log('PUSH_FAILED', e.message); }
  }catch(e){ console.log('UPDATE_ERR', e.message); }
}
(async()=>{
  try{
    const t=await localtunnel({port});
    console.log('TUNNEL_URL='+t.url);
    updateData(t.url);
    t.on('close',()=>console.log('TUNNEL_CLOSED'));
    t.on('error',e=>console.log('TUNNEL_ERR',e.message));
  }catch(e){ console.log('TUNNEL_FAIL',e.message); process.exit(1); }
})();
