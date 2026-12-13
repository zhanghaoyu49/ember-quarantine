// Draw from each revision's actual geometry, without loading a WebGL context.
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {mkdirSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
assert(process.env.BASELINE_ROOT);
const views=[
 ['port',150,0,102,135,'北港总图 · 旧港吊桥至北线'],
 ['yard',174,4,77,34,'吊装机修与铁路吊场'],
 ['warehouses',165,39,87,55,'仓库、双线货场与冷链月台']
];
for(const [version,path] of [['before',process.env.BASELINE_ROOT],['after',process.cwd()]]){
 const load=name=>import(pathToFileURL(resolve(path,'src',name+'.js')));
 const {Game}=await load('game/engine');
 const {walks,precincts}=await load('world/publicRealm'),{roads}=await load('world/geography');
 const {sidings}=await load('world/quay');
 const {channel,districts}=await load('world/geography');
 const {pads,portSites}=version==='after'?await load('world/portPlan'):{pads:{},portSites:[]};
 const {yardKits}=await load('world/yardFixtures');
 const g=new Game();g.start(806);const city=g.city;
 mkdirSync('docs/art22d/'+version,{recursive:true});
 for(const [id,x,y,w,h,title] of views){
  const height=840*h/w;
  const out=[`<svg xmlns="http://www.w3.org/2000/svg" width="880" height="${height+153}" viewBox="0 0 880 ${height+153}">
  <rect width="100%" height="100%" fill="#0d1b21"/><g font-family="sans-serif" fill="#ebe9dd">
  <text x="20" y="40" font-size="26" font-weight="bold">${title}　${version==='after'?'2.2-D':'2.2-C'}</text>
  <text x="20" y="69" font-size="15" fill="#acc3c6">北向上　·　宽 ${w} 米　·　种子 806</text>
  <svg x="20" y="90" width="840" height="${height}" viewBox="${x} ${y} ${w} ${h}" overflow="hidden">`];
  const visible=(u,v,a,b)=>u+a>x&&u<x+w&&v+b>y&&v<y+h;
  function box(x,y,w,d,c,attr=''){
   if(w>0&&d>0&&(attr==='legend'||visible(x,y,w,d)))out.push(`<rect x="${x}" y="${y}" width="${w}" height="${d}" fill="${c}" ${attr==="legend"?"":attr}/>`);
  }
  function line(pts,width,col){out.push(`<polyline points="${pts.map(p=>p.join(',')).join(' ')}" fill="none" stroke="${col}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`);}
  box(x,y,w,h,'#203139');
  line(channel,10,'#1a4152');
  line(districts.freight.outline,.38,'#538093');
  for(const [kind,u,v,a,b] of precincts)box(u,v,a,b,kind==='soil'?'#314c42':'#36494e');
  for(const [width,p] of roads){line(p,width+.35,'#526064');line(p,width,'#18252c');}
  for(const [width,p] of walks)line(p,width,'#597575');
  for(const [u,v,a,b] of Object.values(pads))box(u,v,a,b,'#765837','opacity=".8"');
  for(const [a,b,v] of sidings)for(const d of [-.72,.72])line([[a,v+d],[b,v+d]],.18,'#ccd8db');
  if(version==='after'){
   for(const d of [-.72,.72])line([[235.6,66+d],[248.4,68.5+d]],.18,'#ccd8db');
   for(const u of [218.425,232.425])line([[u,9],[u,32]],.24,'#f5ab48');
   line([[218,14.55],[233,14.55]],1.7,'#d27c3d');
  }
  for(const b of city.rooms)box(b.x,b.y,b.w,b.d,'#265453');
  for(const s of city.solids)box(s.x,s.y,s.w,s.d,'#a2afb0','stroke="#455a64" stroke-width=".04"');
  for(const f of city.fixtures)if(f.role!=='decor')box(f.x,f.y,f.w,f.d,'#eead5a');
  for(const [,u,v,a,b] of yardKits)box(u-a/2,v-b/2,a,b,'#95ce89');
  for(const [,u,v,a,b] of portSites)box(u-a/2,v-b/2,a,b,'#ffa540');
  for(const b of city.buildings)if(b.region==='freight'&&b.uid===b.site){
   const u=b.x+b.w/2,v=b.y+Math.min((b.d-b.recess)/2,3);
   out.push(`<text x="${u}" y="${v}" text-anchor="middle" fill="#152435" font-size="${b.w>10?1.65:1.04}">${b.sign}</text>`);
  }
  for(const p of [...city.boxes,...city.exits,...g.enemies.filter(e=>e.type==='boss')]){
   if(!visible(p.x,p.y,1,1)||p.layer==='platform')continue;
   out.push(`<circle cx="${p.x}" cy="${p.y}" r="${p.type==='boss'?1.15:city.exits.includes(p) ? .95:.46}" fill="${p.type==='boss'?'#f97363':city.exits.includes(p)?'#95ce89':'#f6eac1'}" stroke="#292720" stroke-width=".11"/>`);
  }
  out.push('</svg>');
  for(const [i,[label,color]] of [['守卫','#f97363'],['可进入区域','#265453'],['新增设备','#ffa540'],['作业面','#765837'],['搜索点','#f6eac1']].entries()){
   box(20+i*169,height+114,16,16,color,'legend');
   out.push(`<text x="${44+i*169}" y="${height+129}" font-size="17">${label}</text>`);
  }
  writeFileSync('docs/art22d/'+version+'/'+id+'.svg',out.join('\n')+'</g></svg>\n');
 }
}
