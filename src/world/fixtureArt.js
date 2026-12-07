import {fixtureShadows} from './fixtureShadows.js';
import {finish} from './finishes.js';
import {Batch,mat} from '../game/art.js';
import {fixtures} from './fixtures.js';
const darkWheel=mat(0x283237),body=mat(0x536769),edge=mat(0xa6ab93),linen=mat(0xe0d4ad),navy=mat(0x416562),wood=mat(0xa07955),lamp=mat(0xf4bb64,.4,0,1.8);
export function fixtureArt(b){
 const a=new Batch(),items=fixtures(b);
 for(const f of items){
  const x=f.x+f.w/2-b.x,z=f.y+f.d/2-b.y,{w,d,h}=f;
  const box=(u,v,y,width,height,depth,m)=>a.box(x+u,y,z+v,width,height,depth,m);
  switch(f.kind){
  case 'bed':
   box(0,0,.24,w,.27,d,finish('paint'));box(0,0,.51,w,.18,d,linen);box(0,-.74,.69,.83,.14,.48,edge);
   box(0,.31,.695,w,.06,1.1,navy);
   box(w*.46,.11,-.94,.045,1.83,.045,edge);box(w*.37,1.94,-.94,.25,.05,.05,edge);
   box(w*.31,1.56,-.94,.18,.34,.12,linen);
   for(const u of [-.43,.43])for(const v of [-.78,.78])box(u,.04,v,.14,.21,.19,darkWheel);
   for(const side of [-1,1])box(side*.48,0,.7,.055,.15,d*.69,edge);break;
  case 'screen':box(0,0,.14,w,.08,d,body);box(0,0,.25,w,h-.25,d*.5,navy);break;
  case 'bench':case 'sofa':
   box(0,0,.13,w*.88,.37,d*.84,body);box(0,0,.5,w,.16,d,wood);box(0,-d*.41,.66,w,h-.66,.12,navy);break;
  case 'rack':
   for(const u of [-1,1])for(const v of [-1,1])box(u*(w/2-.06),v*(d/2-.06),0,.12,h,.12,edge);
   for(const y of [.16,.92,1.72]){box(0,0,y,w,.08,d,body);if(y<1.5)for(const u of [-.8,0,.8])box(u,0,y+.08,.71,.56,d*.73,wood);}break;
  case 'turnstile':
   box(0,0,0,w,h-.12,d,body);box(0,-.58,h-.12,w,.12,.53,lamp);box(0,.62,h-.12,w,.12,.41,edge);break;
  case 'counter':case 'locker':
   box(0,0,0,w,h-.12,d,body);box(0,0,h-.12,w,.12,d,edge);box(0,d*.51,h*.55,w*.45,.08,.06,lamp);break;
  case 'strip':box(0,0,.115,w,.012,d,lamp);break;
  }
 }
 const g=a.finish(),shadows=fixtureShadows(b,items);if(shadows)g.add(shadows);g.traverse(n=>{n.userData.keepVisible=true;});return g;
}
