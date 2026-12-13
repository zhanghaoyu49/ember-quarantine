import {mat} from '../game/art.js';
import {finish} from './finishes.js';
import {pitchedSection} from './roofSections.js';
import {ink,steel,rim,warm,gold,windows,rail,blower} from './frontageParts.js';
import {assemble,canopyFrame,coping,plinth,sign,skin} from './neighbourhoodParts.js';

const tile=mat(0x734331),wood=mat(0x77523b),patched=mat(0x8c8472);
const apartment=new Set(['homes-orchard','homes-stair','homes-south-yard','homes-school']);
const stores={'homes-workshop':13,'homes-garage':14,'homes-bakery':12};

function pitched(a,b,clay){
 const {w,d,h}=b,turn=d>w*1.42,angle=turn?Math.PI/2:0;
 const length=(turn?d:w)+.26,span=(turn?w:d)+.47,rise=Math.min(1.75,span*.235);
 const colour=clay?tile:steel;
 a.part(pitchedSection,w/2,h,d/2,length,rise,span,colour,angle);
 for(const side of [-1,1]){
  skin(a,clay?16:17,w/2+(turn?side*span/4:0),h+.014,d/2+(turn?0:side*span/4),length,rise,span/2,angle+(side<0?Math.PI:0));
  a.box(w/2+(turn?side*span/2:0),h-.09,d/2+(turn?0:side*span/2),length,.13,.126,ink,angle);
 }
 a.box(w/2,h+rise,d/2,length+.17,.146,.254,colour,angle);
 const repair=(b.id%3-1)*length*.23;
 if(b.id%4!==1)a.box(w/2+(turn?0:repair),h+rise+.056,d/2-(turn?repair:0),length*.19,.114,.295,patched,angle);
 // Service dormers face the inner lane, supported by the pitched surface.
 if(length>=12){
  const m=Math.floor(length/6);
  for(let i=0;i<m;i++){
   const u=((i+.5)/m-.5)*length;
   const v=span*.207,worldX=w/2+(turn?v:u),worldZ=d/2+(turn?-u:v);
   a.box(worldX,h+rise*.28,worldZ,1.81,rise*.59,1.36,wood,angle);
   a.box(worldX+(turn ? .68 : 0),h+rise*.49,worldZ+(turn?0:.68),1.49,.37,.064,steel,angle);
   a.box(worldX,h+rise*.87,worldZ,2.02,.12,1.63,ink,angle);
   a.box(worldX,h+rise*.99,worldZ,1.91,.036,1.61,patched,angle);
  }
 }
 if(length>8){
  a.box(w*.36,h+.43,d*.47,.68,rise+.12,.56,finish('brick'));
  a.box(w*.36,h+rise+.54,d*.47,.8,.17,.72,ink);
 }
}
function waterTank(a,x,h,z){
 a.box(x,h+.08,z,2.04,.38,2.04,steel);
 a.cylinder(x,h+.46,z,.82,1.27,mat(0x476b7c));
 for(const y of [.55,1.06,1.67])a.cylinder(x,h+y,z,.85,.08,rim);
 a.cylinder(x,h+1.75,z,.36,.075,ink);
 a.cylinder(x+.84,h+.09,z+.47,.068,1.27,mat(0x845637));
}
function apartmentBand(a,b,level){
 const {w,d}=b,n=Math.max(1,Math.floor(w/3.2)),width=w/n;
 for(let j=0;j<n;j++){
  const u=(j+.5)*width,span=Math.min(3.15,width-.37);
  windows(a,u,level+.25,d,span-.28,1.31,2,(j+b.id)%5===1);
  a.box(u,level,d+.35,span,.16,.95,patched);
  if(b.site==='homes-school'||j%2)a.box(u,level+.13,d+.799,span,.67,.11,rim);
  else rail(a,u,level+.13,d+.81,span);
  if((j+b.id)%3===1)a.box(u+.16,level+.34,d+.86,.74,.68,.04,wood);
 }
}
function facade(a,b,flats){
 const {w,d,h}=b,n=Math.max(1,Math.floor(w/3.65));
 for(let k=0;k<n;k++){
  const x=w*(k+.5)/n;
  if(k===0){
   a.box(x,.08,d,1.53,2.22,.09,ink);
   a.box(x,.1,d+.064,1.27,2.05,.08,wood);
   a.box(x,1.31,d+.11,.82,.48,.034,steel);
   a.box(x,2.23,d+.31,2.03,.11,.82,ink);
   a.box(x,2.14,d+.23,.53,.08,.11,warm);
  }else{
   windows(a,x,.84,d,1.92,1.14,2,(k+b.id)%7===1);
   for(let j=-2;j<=2;j++)a.box(x+j*.31,.81,d+.12,.047,1.26,.052,ink);
  }
 }
 for(let z=1.54;z<d-.88;z+=3.2){
  a.box(w,1.04,z,.117,1.27,1.7,ink);
  a.box(w+.052,1.14,z,.071,1.07,1.44,finish('glass'));
  a.box(w+.09,.98,z,.21,.092,1.93,patched);
  if(h>4.3)a.box(w,3.04,z,.11,.97,1.55,steel);
 }
 if(flats&&h>4.18)apartmentBand(a,b,2.47);
 if(w>6.2){
  a.box(w-.86,1.56,d+.2,1.04,.72,.47,rim);
  for(let j=0;j<4;j++)a.box(w-.86,1.68+j*.11,d+.443,.91,.052,.03,ink);
 }
}
function oldTown(a,b){
 const {w,d,h,site}=b,store=stores[site],flats=apartment.has(site);
 if(store){
  if(store===14){
   coping(a,w,d,h);blower(a,2.52,h+.086,2);
   for(let x=5;x<w-2;x+=3.15)a.box(x,h+.1,d*.46,2.6,.21,2.14,ink);
   for(let j=0;j<4;j++)a.box(w/2,2.61+j*.139,d,w-.2,.081,.14,rim);
   canopyFrame(a,w/2,2.58,d,w-.2,.84,steel);
  }else{
   const upper={...b,h:5.08};
   a.box(w/2,h,d/2,w,upper.h-h,d,finish('brick'));
   pitched(a,upper,store===12);
   canopyFrame(a,w/2,2.47,d,w-.23,1.52,store===12?tile:steel);
   for(let j=0,n=Math.floor(w/.57);j<n;j++)if(j%2===0)
    a.box((j+.5)*w/n,2.415,d+1.52,w/n,.217,.05,rim);
   apartmentBand(a,b,3.18);
  }
  sign(a,store,w/2,store===14?2.82:2.64,d+1.14,store===14?4.25:3.87,warm);return;
 }
 plinth(a,w,d,h,finish(flats||b.id%3===0?'cement':'brick'));
 facade(a,b,flats);
 if(b.uid==='homes-mulberry'){
  sign(a,15,w*.43,2.52,d+.43,4.16,warm);
  for(const x of [3.7,19.85]){
   a.box(x,h+.03,d*.52,.72,1.82,.81,finish('brick'));
   a.box(x,h+1.85,d*.52,.83,.13,.91,ink);
  }
  for(const x of [7,11,15])a.box(x,2.44,d+.55,3.3,.11,1.27,steel);
 }
 if(b.uid==='homes-mulberry-3'){
  // A cantilever over the passage, borne by the masonry corner.
  a.box(w+1.53,2.87,d-.3,3.24,.25,.89,wood);
  a.box(w+1.53,3.12,d-.3,3.45,.14,1.12,ink);
  a.box(w+1.53,2.78,d-.27,1.26,.087,.21,warm);
 }
 if(b.uid==='homes-stair'){
  a.box(3.28,2.17,-.043,1.29,1.91,.092,wood);
  a.box(3.28,2.18,-.25,1.29,.132,.5,steel);
  a.box(3.28,4.13,-.32,1.57,.13,.68,ink);
  a.box(3.28,4.02,-.32,.62,.09,.1,warm);
 }
 if(b.uid==='homes-mulberry-1'||b.uid==='homes-orchard-1'){
  // Courtyard-facing laundry galleries on the western wing.
  for(let z=2;z<d-1;z+=4.18){
   a.box(w+.37,2.35,z,.87,.18,3.21,rim);
   a.box(w+.76,2.54,z,.1,.72,3.24,steel);
   a.box(w+.837,2.74,z+.56,.08,.61,.84,mat(0xb58861));
   a.box(w+.837,2.8,z-.47,.08,.53,.72,rim);
  }
 }
 if(!flats||site==='homes-south-yard'&&b.uid.endsWith('-1')){
  pitched(a,b,!['homes-lane','homes-hearth','homes-bow'].includes(site));return;
 }
 coping(a,w,d,h);
 if(w>5.7)waterTank(a,w*.27,h,d*.47);
 if(d>w)blower(a,w*.51,h+.1,2.6);
 if(w>9){
  a.box(w*.78,h+.08,d*.54,3.22,1.42,2.62,patched);
  a.box(w*.78,h+1.5,d*.54,3.48,.17,2.81,ink);
  a.box(w*.78,h+.12,d*.54+1.32,1.09,1.32,.07,steel);
 }
}
export const homeBuilding=b=>assemble(b,oldTown);
