import * as T from 'three';
import {mat,Batch} from '../game/art.js';
import {ink,rim,steel,gold,warm} from './frontageParts.js';
import {finish} from './finishes.js';
import {sideWalls,interiorWalls} from './access.js';
import {fixtureArt} from './fixtureArt.js';

export const chalk=mat(0xc3c4b8),jade=mat(0x427774),white=mat(0xc7eeed,.68,0,1.03);
const panels=new Map();
let atlas,porcelain,letters,vinyl;
function texture(name){
 const t=new T.TextureLoader().load((import.meta.env?.BASE_URL??'/')+'art/city/'+name+'.webp');
 t.colorSpace=T.SRGBColorSpace;return t;
}
// Cached unit plane. With its top edge tipped back, a single UV layout spans
// everything from near-vertical fascias to flat waterproofing and the ward floor.
export function skin(a,id,x,y,z,w,rise,run,angle=0){
 if(!panels.has(id)){
  const g=new T.PlaneGeometry().toNonIndexed(),{position:p,uv}=g.attributes;
  const sign=id<16,cols=sign?4:2,rows=sign?12:3;
  const col=id%cols,row=sign?Math.floor(id/cols):1+Math.floor((id-16)/2);
  for(let i=0;i<p.count;i++){
   p.setZ(i,-p.getY(i));
   if(id!==20)uv.setXY(i,(col+.014+.972*uv.getX(i))/cols,1-(row+.966-.932*uv.getY(i))/rows);
  }
  g.computeVertexNormals();panels.set(id,g);
 }
 if(!atlas){
  atlas=texture('neighbourhood');
  porcelain=new T.MeshStandardMaterial({map:atlas,roughness:.76});
  letters=new T.MeshLambertMaterial({map:atlas,emissiveMap:atlas,emissive:0xaaaaaa});
 }
 if(id===20&&!vinyl)vinyl=new T.MeshStandardMaterial({map:texture('triage'),roughness:.68});
 a.part(panels.get(id),x,y,z,w,rise,run,id===20?vinyl:id<16?letters:porcelain,angle);
}
export function sign(a,id,x,y,z,w,light=white){
 const h=Math.min(1.31,w*.28);
 a.box(x,y-.084,z,w+.16,.11,.73,ink);
 a.box(x,y,z-.3,w+.1,h,.136,steel);
 skin(a,id,x,y,z+.044,w,h,.612);
 a.box(x,y+h,z-.23,w+.14,.074,.18,rim);
 a.box(x,y-.06,z+.36,w*.91,.045,.04,light);
}
export function gutter(a,x,z,h){
 a.cylinder(x,.13,z,.069,h-.12,steel);
 for(const y of [.38,h-.66])a.cylinder(x,y,z,.087,.11,rim);
}
export function plinth(a,w,d,h,m){
 a.box(w/2,.036,d/2,w,.31,d,steel);
 a.box(w/2,.346,d/2,w,h-.346,d,m);
 a.box(w/2,.33,d,w,.09,.081,rim);
 a.box(w/2,h-.18,d/2,w+.13,.19,d+.15,ink);
 gutter(a,w-.19,d+.069,h);
}
export function coping(a,w,d,h){
 a.box(w/2,h,d/2,w,.08,d,steel);
 skin(a,18,w/2,h+.089,d/2,w,.001,d);
 for(const z of [.082,d-.082])a.box(w/2,h,z,w,.32,.164,chalk);
 for(const x of [.082,w-.082])a.box(x,h,d/2,.164,.32,d,rim);
}
export function canopyFrame(a,x,y,z,w,d,m=jade){
 a.box(x,y,z+d/2,w,.19,d,m);
 a.box(x,y+.19,z+d/2,w-.24,.05,d-.19,finish('roof'));
 for(const k of [-.38,0,.38])a.box(x+w*k,y-.14,z+d/2,.12,.15,d,ink);
 a.box(x,y-.072,z+d-.12,w*.93,.075,.09,m===jade?white:warm);
}
// The lower shell always uses gameplay wall runs, including the side return.
// The cap holds upper floors and signs. Only the wall on the camera ray fades.
export function fittedInterior(root,cap,b){
 const base=new Batch(),medical=b.region==='medical',ward=b.interior==='ward';
 const {w,d,h}=b,back=b.interior?0:d-b.recess,cut=2.54;
 if(back){
  plinth(base,w,back,cut,finish(medical?'tile':'brick'));
  skin(base,18,w/2,cut+.024,back/2,w,.001,back);
 }
 if(ward)skin(base,20,w/2,.102,d/2,w,.001,d);
 else base.box(w/2,.031,(back+d)/2,w,.07,d-back,finish(medical?'tile':'floor'));
 base.box(w/2,.036,d+.21,3.94,.07,.46,steel);
 for(const x of [w/2-1.84,w/2+1.84])base.box(x,.107,d+.21,.095,.012,.43,gold);
 const segments=b.interior?interiorWalls(b):sideWalls(b);
 for(const [i,r] of segments.entries()){
  const x=r.x-b.x+r.w/2,z=r.y-b.y+r.d/2;
  const near=x>w-.4||z>d-.4||i>=(ward?6:3);
  const panel=near?new Batch():base;
  const height=ward&&i>=6?1.96:cut;
  panel.box(x,.06,z,r.w,height-.06,r.d,medical?chalk:mat(0xad9e83));
  panel.box(x,.11,z,r.w+.022,.26,r.d+.022,steel);
  panel.box(x,1.08,z,r.w+.04,.14,r.d+.04,medical?jade:mat(0x80563e));
  panel.box(x,height-.08,z,r.w+.05,.09,r.d+.05,ink);
  if(near){const g=panel.finish();g.userData.independentWall=true;root.add(g);}
 }
 const wallZ=back+(ward ? .36 : .01);
 if(medical){
  for(const y of [1.61,1.76])base.box(w/2,y,wallZ,w-.65,.055,.12,y<1.7?steel:gold);
  if(!ward){
   const n=b.uid==='medical-ambulance'?2:3;
   for(let j=0;j<n;j++){
    const x=w*(.19+j*.235);
    base.box(x,.15,wallZ+.052,1.49,1.97,.12,steel);
    for(let k=0;k<4;k++){
     base.box(x,.24+k*.44,wallZ+.12,1.31,.36,.056,k%2?jade:ink);
     for(let i=-1;i<=1;i++)base.box(x+i*.39,.25+k*.44,wallZ+.149,.32,.235,.065,[chalk,rim,gold][(i+1+k)%3]);
    }
   }
   for(const x of [w*.32,w*.62]){
    base.box(x,.11,d-1.28,.12,.01,2.19,jade);
    if(b.uid==='medical-ambulance')base.box(x,.11,d-3.94,.12,.01,2.86,steel);
   }
  }else{
   sign(base,8,7.98,.48,11.72,1.83,warm);
   for(const u of [.56,22.43]){
    base.box(u,1.84,12.41,.19,.12,2.65,white);
    base.box(u,1.71,3.15,.18,.15,3.51,steel);
   }
   for(const x of [1.84,4.71,19.58]){
    base.box(x,.45,.43,1.46,1.52,.15,jade);
    for(const y of [.67,1.03,1.42])base.box(x,y,.53,1.25,.25,.11,rim);
   }
  }
  const n=ward?3:2;
  for(let j=0;j<n;j++){
   const x=w*(j+.5)/n;
   base.box(x,2.32,wallZ+.09,w*.20,.091,.25,white);
   if(ward)sign(base,[11,9,5][j],x,1.34,wallZ+.15,2.96);
  }
 }else{
  if(b.uid==='homes-garage'){
   for(const x of [w*.39,w*.61])for(let i=0;i<10;i++)base.box(x,.115,d-.5-i*.56,.24,.009,.29,gold,-.32);
   for(let i=0;i<4;i++)base.box(w*.5,.115,d-1.8-i*.32,2.54,.009,.065,ink);
  }
  for(let j=0;j<3;j++){
   base.box(w*.68,.52+j*.55,back+.105,w*.48,.075,.21,ink);
   for(let k=0;k<6;k++)base.box(w*(.48+k*.08),.6+j*.55,back+.085,w*.059,.34,.16,[steel,gold,rim][(k+j)%3]);
  }
 }
 const shell=base.finish();shell.traverse(n=>n.userData.keepVisible=true);root.add(shell,fixtureArt(b));
 cap.box(w/2,cut,d/2,w,h-cut,d,finish(medical?'cement':'brick'));
 cap.box(w/2,cut,d,w,.25,.13,medical?jade:ink);
}
export function assemble(b,build){
 const g=new T.Group(),a=new Batch(),open=b.interior||b.recess;
 if(open)fittedInterior(g,a,b);
 build(a,b);
 const body=a.finish();
 if(open){body.name='cutawayRoof';body.renderOrder=-1;}
 g.add(body);g.position.set(b.x,0,b.y);g.name=b.uid;return g;
}
