import * as T from 'three';
import {Batch,mat} from '../game/art.js';
import {finish} from './finishes.js';
import {fixtureArt} from './fixtureArt.js';
import {interiorWalls,sideWalls} from './access.js';
import {ink,rim,steel,gold,warm,ice,fascia,canopy,rail,windows,roof} from './frontageParts.js';

const south={sentry:0,triage:1,decon:2,repair:3,'check-in':4,mess:5,depot:6,aid:7,'camp-east':22,radio:23};
const market={arcade:8,'arcade-1':9,'arcade-2':10,grocer:11,cinema:12,inn:13,cafe:14,hotel:15,
 silk:16,'night-market':17,tea:18,'repair-row':19,bookshop:20,kitchen:21};

function masonry(a,w,h,d,surface){
 a.box(w/2,0,d/2,w,.29,d,steel);
 a.box(w/2,.29,d/2,w,h-.29,d,surface);
 for(const x of [.084,w-.084])a.box(x,0,d/2,.18,h,d+.025,ink);
 a.box(w/2,.3,d+.02,w,.085,.09,rim);
 a.cylinder(w-.18,.1,d+.036,.055,h-.11,steel);
}
function loadingBay(a,w,d,h){
 const n=Math.floor(w/5);
 for(let i=0;i<n;i++){
  const x=w*(i+.5)/n;
  a.box(x,.1,d,w/n-.54,h*.68,.14,ink);
  for(let j=0;j<10;j++)a.box(x,.16+j*h*.066,d+.08,w/n-.8,h*.059,.07,steel);
  for(const side of [-1,1])a.box(x+side*(w/n-.72)/2,0,d+.09,.13,1.04,.12,gold);
 }
 a.box(w/2,h*.78,d+.64,w,.11,1.35,ink);
 a.box(w/2,0,d+.13,w,.13,.32,rim);
}
function streetWall(a,b,id){
 const {w,d,h}=b,x=w/2;
 if(b.style==='warehouse')loadingBay(a,w,d,h);
 else if(b.region==='market'){
  const bays=Math.max(1,Math.round(w/4.1));
  for(let k=0;k<bays;k++){
   const u=w*(k+.5)/bays,span=w/bays-.28;
   windows(a,u,.53,d,span,1.63,3,(k+id)%3===0);
   a.box(u,.29,d+.07,span,.24,.16,ink);
   for(let i=0;i<4;i++)a.box(u+(i-1.5)*.48,.66,d+.093,.37,.26+(i%2)*.13,.094,i%2?rim:gold);
  }
  canopy(a,x,2.19,d,w-.09,id);
  if(!b.uid.endsWith('-1')||b.site==='market-arcade')fascia(a,id,x,2.64,d+.37,Math.min(w*.77,5.6),id%2?ice:warm);
 }else{
  windows(a,x,.79,d,w-.62,.96,Math.ceil(w/1.28),true);
  a.box(x,1.85,d+.29,w,.11,.72,ink);
  a.box(x,1.78,d+.52,w*.58,.07,.09,warm);
  a.box(x,.47,d+.032,w-.25,.19,.1,gold);
 }
 // Service elevations face the alleys. No open doorway on a solid wall.
 if(d>4.3){
  for(let i=0;i<5;i++)a.box(w+.035,1.11+i*.118,d*.3,.08,.078,1.4,steel);
  a.box(w+.006,1,d*.3,.04,.76,1.54,ink);
  a.box(w+.03,.21,d*.72,.06,1.93,1.16,mat(0x5c5041));
  a.box(w+.07,1.1,d*.77,.07,.11,.16,rim);
 }
}
function guestRooms(a,{w,d,h}){
 for(let y=3.35;y<h-1.45;y+=2.62){
  for(let i=0,n=Math.floor(w/3.2);i<n;i++){
   const x=w*(i+.5)/n;
   windows(a,x,y,d,2.27,1.65,2,i%3===1);
   a.box(x,y-.2,d+.4,2.72,.17,.96,rim);
   rail(a,x,y,d+.81,2.63);
  }
  for(let v=1.4;v<d-1;v+=2.65)a.box(w,y,v,.06,1.57,1.59,finish('glass'));
 }
}
function room(g,a,b,id){
 const {w,d,interior}=b,back=interior?0:d-b.recess,h=Math.min(2.65,b.h-.17);
 const walls=interior?interiorWalls(b):sideWalls(b),floor=new Batch();
 const field=b.region==='south',lamp=field?ice:warm;
 floor.box(w/2,.035,(back+d)/2,w,.07,d-back,finish(field?'floor':'tile'));
 for(const s of [-1,1]){
  floor.box(w*.51+s*1.33,.11,d-1.07,.11,.012,1.99,field?gold:ink);
  floor.box(w*.51+s*1.33,.108,d+.09,.105,.016,.33,rim);
 }
 floor.box(w*.51,.036,d+.16,3.36,.07,.35,steel);
 const base=floor.finish(false);base.traverse(n=>n.userData.keepVisible=true);
 g.add(base,fixtureArt(b));
 if(!interior)masonry(a,w,h,back,finish(field?'paint':'brick'));
 for(const r of walls){
  const v=new Batch(),x=r.x-b.x+r.w/2,z=r.y-b.y+r.d/2;
  v.box(x,0,z,r.w,h,r.d,field?steel:mat(0xb7ac96));
  v.box(x,.09,z,r.w+.02,.44,r.d+.02,ink);
  v.box(x,1.18,z,r.w+.03,.16,r.d+.03,field?rim:mat(0x367869));
  v.box(x,h-.1,z,r.w+.06,.11,r.d+.06,ink);
  const panel=v.finish();panel.userData.independentWall=true;g.add(panel);
 }
 const z=back+(interior ? .36 : 0),stock=new Batch();
 // Cabinet fronts sit flush against the back wall and stay below the cut.
 const slots=Math.floor(w*.34);
 for(let i=0;i<slots;i++){
  const x=1.24+i*1.56;
  if(interior&&Math.abs(x-w*.35)<.9)continue;
  stock.box(x,.33,z,1.37,1.81,.12,ink);
  for(let j=0;j<3;j++){
   stock.box(x,.4+j*.55,z+.087,1.42,.06,.21,rim);
   for(let k=-1;k<2;k++)stock.box(x+.39*k,.46+j*.55,z+.106,.34,.27+((i+j+k+1)%3)*.055,.15,[steel,gold,rim,mat(0xa95238)][(i+j+k+1)%4]);
  }
  stock.box(x,2.15,z+.12,1.26,.062,.18,lamp);
 }
 fascia(stock,id,w*.78,1.03,z+.35,Math.min(4.22,w*.33),lamp);
 const shelf=stock.finish();shelf.name='shelteredStock';
 shelf.traverse(n=>n.userData.keepVisible=true);g.add(shelf);
}
export function frontageBuilding(b){
 const {w,h,d}=b,field=b.region==='south',dict=field?south:market;
 const id=dict[b.uid.slice(b.region.length+1)]??dict[b.site.slice(b.region.length+1)];
 const g=new T.Group(),base=new Batch(),open=!!(b.interior||b.recess),top=open?new Batch():base;
 if(open){
  room(g,base,b,id);
  const cut=Math.min(2.65,h-.17);
  if(h>cut+.18)top.box(w/2,cut,d/2,w,h-cut,d,finish(field?'paint':'brick'));
  top.box(w/2,cut-.08,d,w,.18,.28,ink);
  top.box(w/2,cut-.11,d+.09,w*.65,.06,.13,field?ice:warm);
  if(field){
   if(id===3)fascia(top,id,w/2,h-.88,d+.36,5.4);
   else if(id===7)fascia(top,id,w*.5,h-.18,d+.34,4.84,ice);
  }else{
   canopy(top,w/2,2.53,d,w-.12,id,id===12?2.1:1.28);
   fascia(top,id,w/2,3,d+.41,id===12?8:5.58,id===11?ice:warm);
   if(id===12){
    for(const x of [.5,1.23,w-1.23,w-.5])top.box(x,2.62,d+.15,.35,3.82,.46,rim);
    for(let j=0;j<3;j++)top.box(w/2,4.52+j*.39,d+.086,w-3-j*1.2,.099,.22,j===0?warm:gold);
   }
  }
 }else{
  masonry(base,w,h,d,finish(field?(b.style==='tent'?'canvas':'paint'):id%2?'cement':'brick'));
  streetWall(base,b,id);
 }
 if(b.style==='hotel')guestRooms(top,b);
 roof(top,b,id);
 g.add(base.finish());
 if(open){const cover=top.finish();cover.renderOrder=-1;cover.name='cutawayRoof';g.add(cover);}
 g.position.set(b.x,0,b.y);g.name=b.uid;return g;
}

export function inspectionGate(o){
 const a=new Batch();
 for(const x of [-2.65,2.65]){
  a.box(x,0,0,.95,.48,.98,steel);a.box(x,.48,0,.46,3.34,.61,ink);
  for(let k=0;k<4;k++)a.box(x,.6+k*.36,.32,.47,.18,.074,gold);
  a.box(x,2.35,.39,.42,.95,.23,steel);
  for(const y of [2.55,2.9])a.box(x,y,.52,.22,.16,.05,y>2.7?warm:ink);
  a.box(x,4.05,0,.16,.29,.16,warm);
 }
 a.box(0,3.48,0,6.15,.57,1.88,ink);
 for(let k=-3;k<=3;k++)a.box(k*.805,4.04,0,.76,.085,1.85,k%2?steel:rim);
 for(const z of [-.93,.93])a.box(0,3.5,z,6.27,.17,.09,gold);
 fascia(a,0,0,3.55,1.27,4.5);
 const gate=a.finish();gate.position.set(o.x,0,o.y);return gate;
}
