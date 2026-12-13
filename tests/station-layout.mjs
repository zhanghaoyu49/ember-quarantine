// Draw from each revision's actual geometry, without loading a WebGL context.
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {mkdirSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
assert(process.env.BASELINE_ROOT);
const views=[
 ['metro',88,31,64,94,'中央站桥与接驳广场'],
 ['room',94,36,51,35,'候车厅与两处通行口'],
 ['platform',78,35,103,120,'地下维修线与站台']
];
for(const [version,path] of [['before',process.env.BASELINE_ROOT],['after',process.cwd()]]){
 const load=name=>import(pathToFileURL(resolve(path,'src',name+'.js')));
 const {Game}=await load('game/engine');
 const {walks,precincts}=await load('world/publicRealm'),{roads}=await load('world/geography');
 const {track,platforms,undergroundObstacles,stairs}=await load('world/transit');
 const {yardKits}=await load('world/yardFixtures');
 const g=new Game();g.start(806);const city=g.city;
 mkdirSync('docs/art22c/'+version,{recursive:true});
 for(const [id,x,y,w,h,title] of views){
  const height=840*h/w;
  const out=[`<svg xmlns="http://www.w3.org/2000/svg" width="880" height="${height+153}" viewBox="0 0 880 ${height+153}">
  <rect width="100%" height="100%" fill="#0d1b21"/><g font-family="sans-serif" fill="#ebe9dd">
  <text x="20" y="40" font-size="26" font-weight="bold">${title}　${version==='after'?'2.2-C':'2.2-B'}</text>
  <text x="20" y="69" font-size="15" fill="#acc3c6">北向上　·　宽 ${w} 米　·　种子 806</text>
  <svg x="20" y="90" width="840" height="${height}" viewBox="${x} ${y} ${w} ${h}" overflow="hidden">`];
  function box(x,y,w,d,c,attr=''){
   if(w>0&&d>0)out.push(`<rect x="${x}" y="${y}" width="${w}" height="${d}" fill="${c}" ${attr}/>`);
  }
  function line(pts,width,col){out.push(`<polyline points="${pts.map(p=>p.join(',')).join(' ')}" fill="none" stroke="${col}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`);}
  box(x,y,w,h,'#203139');
  const below=id==='platform';
  if(below){
   line(track,5.6,'#597575');
   for(const b of platforms)box(b.x,b.y,b.w,b.d,'#265453');
   for(const f of undergroundObstacles)box(f.x,f.y,f.w,f.d,'#eead5a');
  }else{
  for(const [kind,u,v,a,b] of precincts)box(u,v,a,b,kind==='soil'?'#314c42':'#36494e');
  for(const [width,p] of roads){line(p,width+.35,'#526064');line(p,width,'#18252c');}
  for(const [width,p] of walks)line(p,width,'#597575');
  for(const b of city.rooms)box(b.x,b.y,b.w,b.d,'#265453');
  for(const s of city.solids)box(s.x,s.y,s.w,s.d,'#a2afb0','stroke="#455a64" stroke-width=".04"');
  for(const f of city.fixtures)if(f.role!=='decor')box(f.x,f.y,f.w,f.d,'#eead5a');
  for(const [,u,v,a,b] of yardKits)box(u-a/2,v-b/2,a,b,'#95ce89');
  }
  for(const [i,s] of stairs.entries()){
   box(s.x-.93,s.y-.88,1.86,1.76,'#ef7463');
   out.push(`<text x="${s.x+2.5}" y="${s.y+.8}" font-size="2.7" fill="#fff">${'ABC'[i]}</text>`);
  }
  for(const p of city.boxes)if((p.layer==='platform')===below)out.push(`<circle cx="${p.x}" cy="${p.y}" r=".46" fill="#f6eac1" stroke="#292720" stroke-width=".11"/>`);
  out.push('</svg>');
  for(const [i,[label,color]] of [['楼梯','#ef7463'],['室内','#265453'],['设备','#eead5a'],below?['维修线','#597575']:['广场设施','#95ce89'],['搜索点','#f6eac1']].entries()){
   box(20+i*169,height+114,16,16,color);
   out.push(`<text x="${44+i*169}" y="${height+129}" font-size="17">${label}</text>`);
  }
  writeFileSync('docs/art22c/'+version+'/'+id+'.svg',out.join('\n')+'</g></svg>\n');
 }
}
