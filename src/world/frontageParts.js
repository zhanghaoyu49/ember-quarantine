// +Z is the street. Atlas planes are batched into the parent roof or shop,
// never world labels. The back edge is raised by "rise" over a run of "depth".
import * as T from 'three';
import {mat} from '../game/art.js';
import {finish} from './finishes.js';
import {pitchedSection,northlightSection} from './roofSections.js';
export const ink=mat(0x25333a),rim=mat(0xb9b5a1),steel=mat(0x536463),gold=mat(0xd39743);
export const warm=mat(0xffbd66,.6,0,1.3),ice=mat(0x82ded0,.6,0,1.1);
const atlas=new Map();
let cloth,enamel;
function panel(index){
 if(!cloth){
  const map=new T.TextureLoader().load((import.meta.env?.BASE_URL??'/')+'art/city/frontages.webp');
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=2;
  cloth=new T.MeshStandardMaterial({map,roughness:.89});
  enamel=new T.MeshStandardMaterial({map,roughness:.46,emissiveMap:map,emissive:0xffffff,emissiveIntensity:.72});
 }
 if(!atlas.has(index)){
  const g=new T.PlaneGeometry().toNonIndexed(),{position:p,uv}=g.attributes;
  for(let i=0;i<p.count;i++){
   p.setZ(i,-p.getY(i));
   uv.setXY(i,(index%4+.014+uv.getX(i)*.972)/4,1-(Math.floor(index/4)+.974-uv.getY(i)*.948)/8);
  }
  g.computeVertexNormals();atlas.set(index,g);
 }
 return atlas.get(index);
}
export function fabric(a,id,x,y,z,w,rise,depth){
 a.part(panel(id),x,y,z,w,rise,depth,id<24?enamel:cloth);
}
export function fascia(a,id,x,y,z,w,light=warm){
 const h=Math.min(1.18,w*.255);
 a.box(x,y-.07,z-.16,w+.16,.13,.56,ink);
 a.box(x,y,z-.36,w+.09,h,.13,ink);
 fabric(a,id,x,y,z,w,h,.64);
 a.box(x,y+h,z-.32,w+.16,.08,.16,rim);
 a.box(x,y-.06,z+.09,w*.94,.05,.08,light);
}
export function canopy(a,x,y,z,w,id,reach=1.42){
 fabric(a,28+id%4,x,y,z+reach/2,w,.42,reach);
 const trim=[mat(0x944734),mat(0x26685f),gold,mat(0x334d5a)][id%4];
 a.box(x,y-.21,z+reach,w,.23,.09,trim);
 for(let j=0,n=Math.ceil(w/2);j<=n;j++)a.box(x-w/2+w*j/n,y-.02,z+reach/2,.052,.055,reach,ink);
 a.box(x,y-.035,z+reach*.69,w*.8,.03,.065,id%2?ice:warm);
}
export function rail(a,x,y,z,w){
 a.box(x,y+.76,z,w,.075,.075,rim);
 a.box(x,y+.22,z,w,.08,.066,steel);
 for(let i=0,n=Math.ceil(w/.83);i<=n;i++)a.box(x-w/2+w*i/n,y,z,.047,.82,.056,steel);
}
export function windows(a,x,y,z,w,h,count,lit=false){
 a.box(x,y,z,w,h,.09,ink);
 for(let j=0;j<count;j++){
  const u=x-w/2+(j+.5)*w/count;
  a.box(u,y+.09,z+.047,w/count-.13,h-.17,.035,lit&&j===1?mat(0xffcb82,.7,0,.38):finish('glass'));
 }
 a.box(x,y-.065,z,w+.1,.085,.27,rim);
 a.box(x,y+h*.72,z+.071,w,.052,.04,steel);
}
export function blower(a,x,y,z){
 a.box(x,y,z,1.86,.15,1.44,ink);
 a.box(x,y+.15,z,1.68,.66,1.21,rim);
 a.box(x,y+.76,z,1.73,.09,1.26,steel);
 for(const s of [-.4,.4]){
  a.cylinder(x+s,y+.85,z,.36,.044,ink);
  a.cylinder(x+s,y+.89,z,.089,.05,rim);
  for(let k=0;k<3;k++)a.box(x+s,y+.896,z,.62,.023,.04,steel,k*Math.PI/3);
 }
 for(let j=0;j<4;j++)a.box(x,y+.24+j*.117,z+.62,1.46,.064,.04,ink);
}
export function roof(a,b,id){
 const {w,d,h}=b,x=w/2,z=d/2;
 a.box(x,h-.17,z,w+.23,.18,d+.24,ink);
 if(b.style==='tent'){
  const rise=Math.min(1.72,d*.23);
  a.part(pitchedSection,x,h,z,w+.32,rise,d+.54,finish('canvas'));
  const sign=id===1?24:id===2?26:25;
  fabric(a,sign,x,h+.022,d*.75+.135,Math.min(w*.6,6.6),rise,d/2+.27);
  for(let j=0,n=Math.ceil(w/2.85);j<=n;j++){
   a.part(pitchedSection,.07+(w-.14)*j/n,h+.045,z,.104,rise,d+.56,steel);
  }
  a.box(x,h+rise,z,w+.31,.12,.18,ink);
  a.box(x,h-.22,d+.21,w+.34,.25,.13,mat(0x807755));
  return;
 }
 if(b.style==='warehouse'){
  for(let j=0;j<2;j++){
   const u=(j+.5)*d/2;
   a.part(northlightSection,x,h,u,w+.24,1.16,d/2,finish('roof'));
   a.box(x,h+.22,u-d/4-.015,w-.28,.79,.07,finish('glass'));
   a.box(x,h+1.12,u-d/4,w+.3,.105,.22,rim);
   for(let k=1;k<w;k+=2)a.box(k,h,u-d/4-.05,.07,1.12,.09,ink);
  }
  return;
 }
 if(['market-silk','market-tea','market-bookshop','market-night-market'].includes(b.site)||id===9){
  const rise=Math.min(1.64,d*.24);
  a.part(pitchedSection,x,h,z,w+.18,rise,d+.42,finish('roof'));
  a.box(x,h+rise,z,w+.28,.17,.26,steel);
  for(const u of [.075,w-.075])a.part(pitchedSection,u,h+.09,z,.13,rise,d+.45,rim);
  return;
 }
 // Tar roof behind stepped coping, plinth and duct linking the plant to its riser.
 a.box(x,h,z,w,.07,d,steel);
 fabric(a,27,x,h+.075,z,w,.001,d);
 for(const v of [.08,d-.08])a.box(x,h,v,w,.31,.17,rim);
 for(const u of [.08,w-.08])a.box(u,h,z,.17,.31,d,rim);
 if(w>=6&&d>4){
  blower(a,w*.27,h+.08,d*.33);
  a.box(w*.27,h+.08,d*.63,.55,.37,d*.39,steel);
  a.box(w*.27,h+.45,d*.63,.48,.03,d*.39,rim);
  if(id===12){
   // Fly loft and paired clerestories sit over the cinema auditorium.
   a.box(w*.68,h+.08,z,w*.49,1.14,d*.71,ink);
   for(let j=0;j<2;j++){
    const u=w*(.562+j*.237);
    a.part(pitchedSection,u,h+1.22,z,w*.23,.97,d*.71,finish('glass'));
    for(let k=-2;k<=2;k++)a.part(pitchedSection,u+k*w*.05,h+1.26,z,.093,.98,d*.71,rim);
   }
   for(let j=0;j<7;j++)a.box(w*.5+j*1.38,h+.34,d*.855,1.19,.53,.09,steel);
  }else if(id===11||id===10){
   // Break the commercial skyline with a strapped water tank and return pipe.
   const u=w*.72,v=d*.35;
   a.box(u,h+.08,v,2.21,.29,2.23,ink);
   a.cylinder(u,h+.36,v,.98,1.48,mat(0x56827e));
   for(const y of [.44,1.11,1.76])a.cylinder(u,h+y,v,1.01,.071,rim);
   a.cylinder(u,h+1.83,v,.45,.14,ink);
   a.box(u,h+.19,v+d*.23,.16,.17,d*.41,steel);
   a.cylinder(u,h+.08,d*.79,.09,.28,steel);
  }else if(w>10){
   a.box(w*.73,h+.08,d*.34,3.1,1.56,2.45,finish('cement'));
   a.box(w*.73,h+1.64,d*.34,3.33,.16,2.65,ink);
   a.box(w*.73,h+.11,d*.34+1.23,1,1.43,.08,steel);
  }else{
   a.box(w*.7,h+.07,z,1.85,.19,d*.56,ink);
   for(let j=-1;j<=1;j++)a.box(w*.7,h+.26,z+j*d*.177,1.71,.06,d*.156,finish('glass'));
  }
 }else{
  fabric(a,25,x,h+.087,z,w*.68,.01,d*.58);
  a.cylinder(.5,h,.52,.044,1.66,steel);
  a.cylinder(.5,h+1.66,.52,.069,.11,warm);
 }
}
