import {modules} from '../raid/modules.js';
import {Batch,mat} from './art.js';

const models = new Map();
const metal=mat(0x627579,.36,.65), rubber=mat(0x263235,.86),cloth=mat(0x536766);
export const weaponArt={
 reed:{length:.62,barrel:.26,stock:.25,tint:0x758b72,mag:.16,flash:1,kick:.9,sound:[112,.08,'sawtooth']},
 pulse:{length:.38,barrel:.09,stock:.13,tint:0x526d76,mag:.23,flash:.75,kick:.55,sound:[193,.055,'square']},
 larch:{length:.71,barrel:.35,stock:.28,tint:0x976f48,mag:.11,scope:true,flash:1.15,kick:1.1,sound:[84,.14,'triangle']},
 kiln:{length:.46,barrel:.18,stock:.24,tint:0x986a4e,mag:.21,twin:true,flash:1.5,kick:1.55,sound:[65,.2,'sawtooth']},
 orbit:{length:.56,barrel:.22,stock:.19,tint:0x81989a,mag:.2,rail:true,flash:.85,kick:.8,sound:[221,.095,'triangle']},
 zenith:{length:.86,barrel:.49,stock:.32,tint:0x788175,mag:.09,scope:true,flash:1.35,kick:1.4,sound:[77,.22,'square']}
};
function build(type){
 const b=new Batch(),w=weaponArt[type];
 if(w){
  const coat=mat(w.tint,.58,.35),nose=w.length+w.barrel;
  b.box(0,0,w.length/2,.14,.14,w.length,coat);b.box(0,-.065,-w.stock/2,.14,.13,w.stock,rubber);
  b.box(0,.03,w.length+w.barrel/2,w.twin?.16:.06,.07,w.barrel,metal);
  b.box(0,-.13,.01,.09,.15,.10,metal);
  if(w.scope)b.box(0,.15,.29,.09,.09,.26,rubber);
  if(w.twin)b.box(.075,.07,nose-.07,.065,.06,.23,metal);
  if(w.rail)for(let i=0;i<4;i++)b.box(0,.1,.22+i*.075,.18,.03,.035,metal);
 }else if(type==='cap'||type==='visor'){
  b.sphere(0,1.56,0,.19,.13,.19,mat(type==='cap'?0x789281:0x525e60));if(type==='visor')b.box(0,1.42,.155,.34,.16,.065,mat(0x90b9ba,.23,.55));
 }else if(['vest','plate','shell'].includes(type)){
  const width={vest:.45,plate:.51,shell:.56}[type],coat=mat({vest:0x688679,plate:0x758087,shell:0x8a7963}[type]);
  b.box(0,.89,.12,width,.39,.17,coat);
  if(type!=='vest')for(const x of [-.28,.28])b.box(x,1.17,0,.2,type==='shell'?.29:.18,.33,coat);
 }else{
  const scale={sack:.73,field:1,haul:1.23}[type];
  b.box(0,.84,-.23,.44*scale,.47*scale,.29*scale,cloth);
  for(const x of [-.13,.13])b.box(x,.85,-.39,.10,.31*scale,.08,rubber);
 }
 const object=b.finish();
 if(w){
  const clip=new Batch();clip.box(0,-w.mag,.16,.1,w.mag,.13,rubber);
  if(w.twin)clip.cylinder(0,-.16,.16,.14,.14,metal);
  const magazine=clip.finish();magazine.name='magazine';object.add(magazine);
 }
 return object;
}
function model(type){if(!models.has(type))models.set(type,build(type));return models.get(type).clone();}
export function fitOutfit(actor,outfit={}){
 actor.fitted??={};
 for(const key of ['weapon','helmet','armor','pack']){
  const type=outfit[key],prior=actor.fitted[key];
  const extras=key==='weapon'?(outfit.mods||[]):[],signature=extras.join('/');
  if(prior?.name===type&&(!type||prior.userData.signature===signature))continue;
  prior?.removeFromParent();delete actor.fitted[key];
  if(key==='weapon')actor.magazine=null;
  if(type){const part=model(type);part.userData.signature=signature;
   for(const id of extras){
    const [,,tier]=modules[id],slot=modules[id][1];
    if(!models.has(id)){const b=new Batch(),z=slot==='nose'?.69:slot==='grip'?-.05:.27,y=slot==='optic'?.16:slot==='mag'?-.21:0;
     b.box(0,y,z,.09+tier*.018,.09+(slot==='mag'?.16:0),.12+tier*.045,metal);models.set(id,b.finish());}
    part.add(models.get(id).clone());
   }if(key==='weapon')actor.magazine=part.getObjectByName('magazine');part.name=type;(key==='weapon'?actor.gun:actor.body).add(part);actor.fitted[key]=part;}
 }
}
