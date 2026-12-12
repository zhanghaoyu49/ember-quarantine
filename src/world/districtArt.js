import {finish} from './finishes.js';
// Architecture and furnishings share the same shell coordinates as collision.
import {Batch,mat,label} from '../game/art.js';
import {regions} from './districts.js';
const cream=mat(0xb5beb9),iron=mat(0x47595c,.48,.44),glass=mat(0x447579,.3,0);
const pine=mat(0x567060),canvas=mat(0xa68e6d),tile=mat(0x9caea8),rust=mat(0x865e46);
const neon=mat(0x96e0bd,.5,.05,1.5);
function medicalShell(b){
 const a=new Batch(),{w,d,h}=b,clinic=b.style==='clinic';
 a.box(w/2,0,d/2,w,h,d,finish(clinic?'tile':'cement'));
 for(let floor=.95;floor<h-.1;floor+=1.65){
  a.box(w/2,floor,d+.05,w-.8,.85,.12,glass);
  for(let x=1;x<w;x+=1.45)a.box(x,floor,d+.15,.11,.87,.1,cream);
  a.box(w/2,floor-.18,d+.16,w,.15,.3,iron);
 }
 a.box(w/2,2.25,d+1.1,w*.64,.2,2.3,tile);
 for(const x of [w*.21,w*.79])a.cylinder(x,0,d+2,.085,2.25,iron);
 a.box(w*.83,2.8,d+.21,1.2,.28,.12,neon);a.box(w*.83,2.36,d+.23,.28,1.16,.12,neon);
 // A single rooftop air-handling run serves the main hospital wing.
 if(b.uid===b.site){
  const bay=Math.min(4.6,w*.48),x=w*.38;
  a.box(x,h,d*.43,bay+.42,.15,1.62,cream);a.box(x,h+.15,d*.43,bay,.73,1.34,tile);
  for(let k=-.34;k<=.35;k+=.17)a.box(x+bay*k,h+.24,d*.43+.68,.08,.5,.06,iron);
 }
 a.box(w/2,h,d-.12,w,.25,.2,cream);a.box(w-.14,h,d/2,.21,.25,d,cream);
 a.box(w-.38,.1,d+.07,.13,h,.13,tile);
 const g=a.finish();g.position.set(b.x,0,b.y);
 const sign=label(b.sign,'#b7efd4');sign.position.set(w/2,2.7,d+.4);sign.scale.set(4,.7,1);g.add(sign);return g;
}
export function regionalShell(b){return ['hospital','clinic'].includes(b.style)?medicalShell(b):null;}
export function furnishFacade(group,b){
 const a=new Batch(),{w,d,h,region}=b;
 if(region==='homes'){
  for(let floor=1.8;floor<h;floor+=2.3)for(let x=2;x<w-1;x+=4.7){
   a.box(x,floor,d+.45,2.8,.16,.94,cream);a.box(x,floor+.72,d+.9,2.65,.06,.05,iron);
   for(let k=-1;k<=1;k+=.5)a.box(x+k,floor+.14,d+.9,.04,.6,.04,iron);
   a.box(x-.4,floor+.12,d+.94,.62,.59,.035,canvas);
  }
 }else if(region==='freight'){
  // Warehouse shutters belong to the shell. Mirrored jambs protect each loading bay.
  if(b.style==='warehouse')for(const x of [w*.28,w*.73]){
   for(const side of [-1,1])a.box(x+side*w*.18,.1,d+.2,.14,h*.53,.16,iron);
   a.box(x,h*.54,d+.18,w*.38,.17,.36,iron);
  }
 }else if(region==='market'){
  const cloth=mat([0x887761,0x607979,0x875f59][b.id%3]);for(let x=1.7;x<w-1;x+=3.9){
   a.box(x,2.1,d+.7,2.65,.12,1.5,cloth);a.box(x,1.87,d+1.4,2.65,.25,.08,canvas);
   a.box(x-.96,1.83,d+.5,.08,.27,.95,iron);
   if(x<2)a.box(x,2.03,d+.8,.72,.06,.1,mat(0xf2a66b,.6,0,.68));
  }
 }else if(region==='metro'){
  a.box(w/2,.04,d+.6,w,.06,.45,mat(0xb99e57));for(let x=.5;x<w;x+=1.25)a.box(x,.102,d+.59,.14,.02,.42,iron);
 }
 group.add(a.finish());
}
export function furnishRoom(group,b){
 const a=new Batch(),back=b.d-b.recess,x=b.w*.22,z=back+2.1;
 const lane=mat(0xbdb99b),entrance=b.d-.1;
 for(let n=1;n<b.w-1;n+=1.3)a.box(n,.098,entrance,.8,.018,.12,lane);
 if(b.region==='medical'){
  const guide=mat(0x438979),cross=mat(0xe3e3c5);
  for(let shelf=0;shelf<3;shelf++){a.box(b.w*.12,.45+shelf*.49,back+.46,b.w*.17,.1,.64,cream);
   for(let n=0;n<6;n++)a.box(b.w*.055+n*.34,.56+shelf*.49,back+.48,.22,.22+(n%2)*.12,.19,n%2?tile:pine);}
  a.box(b.w*.78,.12,back+2.8,.7,.85,.7,iron);a.box(b.w*.78,1.02,back+2.8,.82,.64,.18,cream);
  a.box(b.w*.78,1.13,back+2.92,.62,.36,.06,glass);a.box(b.w*.78,1.24,back+2.96,.35,.055,.04,neon);
  for(const [px,t] of [[.14,'药房'],[.5,'诊疗'],[.82,'病房']]){const sign=label(t,'#c0e9d1');sign.position.set(b.w*px,2.25,back+.48);sign.scale.set(1.4,.45,1);group.add(sign);}
  a.box(b.w*.5,.097,back+b.recess*.5,.28,.025,b.recess,guide);
  for(const px of [b.w*.18,b.w*.82]){
   a.box(px,.3,back+.25,2.25,1.8,.2,guide);
   a.box(px,1.12,back+.38,1.15,.24,.07,cross);
   a.box(px,.73,back+.39,.24,1.02,.07,cross);
  }
 }else if(b.region==='market'){
  const wire=mat(0x484338),bulb=mat(0xf4ae66,.3,.1,1.9);
  for(const px of [1,b.w-1])a.cylinder(px,.1,entrance-.45,.065,2.9,iron);
  a.box(b.w/2,2.94,entrance-.45,b.w-1.9,.05,.05,wire);
  for(let px=1.65;px<b.w-1;px+=1.15){a.cylinder(px,2.7,entrance-.45,.025,.24,wire);a.sphere(px,2.48,entrance-.45,.16,.24,.16,bulb);}
 }
 const lamp=mat(regions[b.region].color,.45,.1,1.3);a.box(b.w/2,2.55,back+.23,b.w*.48,.085,.23,lamp);
 group.add(a.finish());
}
