const fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'..');
global.window={};
eval(fs.readFileSync(path.join(ROOT,'data.js'),'utf8'));
const D=window.NORTH_DATA||{};
const base='https://wayilyeager-blip.github.io/North-Kingdom-V2/guild.html?g=';
for(const k in (D.guilds||{})){
  const g=D.guilds[k]||{},slug=g.slug||String(k).toLowerCase();
  console.log(slug+' | '+k+' | '+base+encodeURIComponent(slug));
}
