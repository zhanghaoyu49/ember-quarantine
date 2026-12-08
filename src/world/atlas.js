import {playerSees} from '../game/playerVision.js';
import {yardKits} from './yardFixtures.js';
import {sideWalls,sidePassage,interiorWalls} from './access.js';
import {districts} from './geography.js';
import {districtBase,paintGround} from './cartography.js';
import {regions,SIZE} from './districts.js';
import {stairs,layerOf,track,platforms,undergroundObstacles} from './transit.js';
const resources={south:'补给 / 紧固件',market:'民用 / 收藏',homes:'钥匙 / 日用品',medical:'药品 / 滤芯',metro:'芯片 / 门禁卡',freight:'军备 / 合金'};
export function atlasBase(canvas,city,layer,expanded,intel){
 const c=canvas.getContext('2d'),s=canvas.width/SIZE;
 c.setTransform(s,0,0,s,0,0);c.fillStyle='#122326';c.fillRect(0,0,SIZE,SIZE);
 if(layer==='platform'){
  c.strokeStyle='#718b86';c.lineWidth=5.6;c.beginPath();track.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();
  c.fillStyle='#758b86';for(const p of platforms)c.fillRect(p.x,p.y,p.w,p.d);
  c.fillStyle='#394b50';for(const p of undergroundObstacles)c.fillRect(p.x,p.y,p.w,p.d);
 }else{
  districtBase(c,id=>regions[id].color+'25');paintGround(c,false,city);
  for(const b of city.buildings){
   c.fillStyle=b.recess||b.interior?'#8b9c85':'#6a7776';c.fillRect(b.x,b.y,b.w,b.d);
   if(b.recess){c.fillStyle='#697875';c.fillRect(b.x,b.y,b.w,b.d-b.recess);}
   if(b.interior||b.recess){c.fillStyle='#d3cbb4';for(const r of b.interior?interiorWalls(b):sideWalls(b))c.fillRect(r.x,r.y,Math.max(.58,r.w),Math.max(.58,r.d));}
  }
 }
 if(layer==='street'){
  c.fillStyle='#706f61';for(const r of city.covers)c.fillRect(r.x,r.y,r.w,r.d);
  for(const [,x,y,w,d] of yardKits)c.fillRect(x-w/2,y-d/2,w,d);
  c.fillStyle='#576d69';for(const f of city.fixtures)if(f.role!=='decor')c.fillRect(f.x,f.y,f.w,f.d);
 }
 if(expanded){c.textAlign='center';for(const [id,d] of Object.entries(regions)){
  if(layer==='platform'&&id!=='metro')continue;
  const [cx,cy]=districts[id].center;c.fillStyle='#122023e0';c.fillRect(cx-32,cy-10,64,intel>1?17:11);
  c.fillStyle=d.color;c.font='bold 6px sans-serif';c.fillText(layer==='platform'?'地下维修线':d.name,cx,cy-2);
  if(intel>1){c.font='4px sans-serif';c.fillStyle='#d5ddd4';c.fillText(resources[id],cx,cy+5);}
 }}
 if(layer!=='platform'){
  for(const b of city.rooms){c.fillStyle='#97e5ce';c.fillRect(b.x+b.w/2-1,b.y+b.d-1.2,2,1.6);
   if(b.interior)c.fillRect(b.x+b.w-1,b.y+b.d*.42+.6,1.6,1.8);
   else if(sidePassage(b))c.fillRect(b.x+b.w-1,b.y+b.d-b.recess+1.9,1.6,1.8);}
 }
 for(const p of stairs){c.fillStyle='#75b8d9';c.fillRect(p.x-1.7,p.y-1.7,3.4,3.4);}
 if(layer!=='platform')for(const e of city.exits){c.strokeStyle='#98f2b7';c.lineWidth=1.5;c.beginPath();c.arc(e.x,e.y,3,0,Math.PI*2);c.stroke();if(expanded){c.textAlign=e.x>210?'right':'left';c.font='bold 4.5px sans-serif';c.fillStyle='#c4f6cd';c.fillText(e.name,e.x,e.y+8);}}
}
export function drawMap(renderer,game){
 const c=renderer.mc,canvas=c.canvas,p=game.player,layer=layerOf(p),expanded=canvas.closest('.mapbox')?.classList.contains('expanded');
 const n=expanded?600:180;if(canvas.width!==n){canvas.width=n;canvas.height=n;}
 const key=[layer,n,game.intel].join('/');
 if(renderer.mapCity!==game.city||renderer.mapKey!==key){
  const base=document.createElement('canvas');base.width=base.height=expanded?n:756;atlasBase(base,game.city,layer,expanded,game.intel);
  renderer.mapCity=game.city;renderer.mapKey=key;renderer.mapBase=base;
 }
 c.setTransform(1,0,0,1,0,0);const span=expanded?SIZE:55,s=n/span;
 const x0=Math.min(SIZE-span,Math.max(0,p.x-span/2)),y0=Math.min(SIZE-span,Math.max(0,p.y-span/2));
 const scale=renderer.mapBase.width/SIZE;
 c.drawImage(renderer.mapBase,x0*scale,y0*scale,span*scale,span*scale,0,0,n,n);
 c.setTransform(s,0,0,s,-x0*s,-y0*s);
 c.fillStyle='#7ebeb117';
 for(const cell of game.explored[layer]){const [x,y]=cell.split(',').map(Number);c.fillRect(x*12,y*12,12,12);}
 if(layer==='street'){
  c.strokeStyle='#b4dbc6';c.lineWidth=.36;
  for(const b of game.city.rooms)if(game.knownRooms.has(b.uid))c.strokeRect(b.x,b.y,b.w,b.d);
 }
 if(layer==='street')for(const gate of game.city.gates){
  c.fillStyle=gate.box.key?'#ed9b5a':'#81cfb2';c.fillRect(gate.handle.x-.8,gate.handle.y-.8,1.6,1.6);
 }
 for(const b of game.city.boxes)if(layerOf(b)===layer&&b.discovered&&(!['loose','body'].includes(b.kind)||playerSees(game.city,p,b))&&(!b.opened||b.contents.length)){
  c.fillStyle='#f3c06d';c.fillRect(b.x-1,b.y-1,2,2);
 }
 for(const e of game.enemies)if(e.hp>0&&playerSees(game.city,p,e,18)){c.fillStyle='#df806b';c.fillRect(e.x-1.5,e.y-1.5,3,3);}
 c.save();c.translate(p.x,p.y);c.rotate(p.angle);c.fillStyle='#d3ffee';c.beginPath();c.moveTo(4.5,0);c.lineTo(-2.7,-2.6);c.lineTo(-2.7,2.6);c.closePath();c.fill();c.restore();c.setTransform(1,0,0,1,0,0);
}
