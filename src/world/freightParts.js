import * as T from 'three';
import {mat} from '../game/art.js';
import {port as p} from './portKit.js';
import {pads} from './portPlan.js';
import uvMap from './portUV.json' with {type:'json'};

export const ice=mat(0xb8dadc,.48,0,1.57),liner=mat(0x9eafac),blue=mat(0x366075);
export const tire=mat(0x202a2d,.94),ochre=mat(0xba702a),red=mat(0xff572c,.52,0,1.3);
const atlases=new Map(),faces=new Map();
function sheet(name){
 if(!atlases.has(name)){
  const map=new T.TextureLoader().load((import.meta.env?.BASE_URL??'/')+'art/port/'+name+'.webp');
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=2;
  const m=name==='quay'?new T.MeshStandardMaterial({map,roughness:.58,emissiveMap:map,emissive:0xffffff,emissiveIntensity:.55})
    :new T.MeshLambertMaterial({map});
  atlases.set(name,m);
 }
 return atlases.get(name);
}
function face(id){
 if(!faces.has(id)){
  const sign=typeof id==='number',g=new T.PlaneGeometry().toNonIndexed(),{uv,position:q}=g.attributes;
  const [x,z,w,h]=sign?[(id%4)*256,Math.floor(id/4)*64,256,64]:uvMap[id];
  for(let i=0;i<uv.count;i++){
   if(sign)q.setZ(i,-q.getY(i));else{q.setZ(i,-q.getY(i));q.setY(i,0);}
   uv.setXY(i,(x+1+(w-2)*uv.getX(i))/(sign?1024:1536),1-(z+1+(h-2)*(1-uv.getY(i)))/(sign?256:1536));
  }
  g.computeVertexNormals();faces.set(id,g);
 }
 return faces.get(id);
}
export function surface(a,key,b={x:0,y:0}){
 const [x,z,w,d,h]=pads[key];a.part(face(key),x+w/2-b.x,h,z+d/2-b.y,w,1,d,sheet('operations'));
}
export function sign(a,id,x,y,z,w){
 const h=w*.25;
 a.box(x,y-.052,z,w+.11,.107,h*.85,p.frame);
 a.box(x,y,z-h*.41,w+.12,h,.095,p.frame);
 a.part(face(id),x,y,z,w,h,h*.78,sheet('quay'));
}
export function bollard(a,x,y,z,h){
 a.box(x,y,z,.23,h,.23,p.frame);
 for(let i=0;i<3;i++)a.box(x,y+h*(.15+i*.3),z,.24,h*.12,.24,p.stripe);
}
export function pallet(a,x,z,w,d,c,top=1.48){
 a.box(x,.09,z,w,.18,d,p.crate);a.box(x,.27,z,w-.08,top-.27,d-.08,c);
 for(const s of [-.32,.32])a.box(x+w*s,.29,z,.074,top-.23,d,p.lintel);
 a.box(x,top,z+.18,.43,.027,.25,p.china);
}
export function railing(a,x,z,w,h=1.04){
 for(const q of [-.46,0,.46])a.box(x+w*q,.05,z,.093,h,.11,p.frame);
 for(const v of [.45,h])a.box(x,v,z,w,.082,.092,ochre);
}
