import * as T from 'three';
import {mat} from '../game/art.js';
import {ink,steel,rim,warm} from './frontageParts.js';

export const enamel=mat(0x34737a),silver=mat(0xa6b4af),signal=mat(0xbc5234),rubber=mat(0x22282d);
export const tube=mat(0xbbecfa,.53,0,1.32),go=mat(0x52ddb1,.6,0,1.3);
const surfaces=new Map(),panels=new Map();
function painted(file,emission){
 if(!surfaces.has(file)){
  const map=new T.TextureLoader().load((import.meta.env?.BASE_URL??'/')+'art/city/'+file+'.webp');
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=2;
  surfaces.set(file,new T.MeshStandardMaterial({map,roughness:.72,emissiveMap:map,emissive:0xffffff,emissiveIntensity:emission}));
 }
 return surfaces.get(file);
}
// Use a sloped physical panel so the upper edge remains legible from above.
export function board(a,id,x,y,z,w,rot=0){
 if(!panels.has(id)){
  const g=new T.PlaneGeometry().toNonIndexed(),{position:p,uv}=g.attributes;
  for(let i=0;i<p.count;i++){
   p.setZ(i,-p.getY(i));
   uv.setXY(i,(id%4+.012+.976*uv.getX(i))/4,1-(Math.floor(id/4)+.97-.94*uv.getY(i))/6);
  }
  g.computeVertexNormals();panels.set(id,g);
 }
 const h=w*.246;
 a.box(x,y-.05,z,w+.11,.09,h*.77,ink,rot);
 a.part(panels.get(id),x,y,z,w,h,h*.72,painted('transit-signs',.79),rot);
 a.box(x-Math.sin(rot)*h*.37,y-.03,z-Math.cos(rot)*h*.37,w+.12,h+.09,.092,ink,rot);
}
export function deck(a,below){
 if(below)a.box(130,-.17,96,108,.2,128,painted('service-deck',.26));
 else a.box(22.5,.031,14,45,.07,28,painted('station-floor',.13));
}
export function cabinet(a,x,z,w,d,h=1.96){
 a.box(x,.04,z,w,.2,d,ink);a.box(x,.24,z,w,h-.24,d,steel);
 const n=Math.ceil(w/1.22);
 for(let i=0;i<n;i++){
  const u=x-w/2+w*(i+.5)/n;
  a.box(u,.33,z+d/2,w/n-.082,h-.44,.074,enamel);
  a.box(u,h*.6,z+d/2+.05,w/n*.72,.31,.056,ink);
  a.box(u,h*.64,z+d/2+.08,.19,.08,.04,i%3?go:warm);
  for(let j=0;j<3;j++)a.box(u,.43+j*.105,z+d/2+.043,w/n*.69,.048,.04,ink);
  a.box(u,h-.058,z,w/n-.1,.064,d*.75,rim);
 }
}
export function post(a,x,z,w,h){
 a.box(x,.04,z,w,.41,w,ink);a.box(x,.45,z,w*.8,h-.45,w*.8,silver);
 a.box(x,h-.29,z,w,.29,w,steel);a.box(x,1.33,z,w*.83,.22,w*.83,enamel);
 a.box(x,h-.34,z+w*.48,w*.86,.11,.11,tube);
}
export function extinguisher(a,x,z){
 a.box(x,.42,z,.72,1.22,.21,signal);
 a.box(x,.63,z+.11,.53,.63,.04,ink);
 a.box(x,1.37,z+.12,.44,.086,.04,rim);
 for(const u of [-.12,.12])a.cylinder(x+u,.68,z+.152,.09,.45,signal);
}
