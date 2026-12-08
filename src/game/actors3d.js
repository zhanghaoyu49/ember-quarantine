import {fitOutfit,weaponArt} from './outfitArt.js';
import * as THREE from 'three';
import { actorHeight } from './config.js';
import { Batch,mat } from './art.js';
function limb(x,y,z,w,h,d,m){const group=new THREE.Group();group.position.set(x,y,z);const a=new Batch();a.box(0,-h,0,w,h,d,m);group.add(a.finish());return group;}
export function makeActor(e,player=false){
  const boss=e.type==='boss',heavy=e.type==='guard'||boss,armor=mat(player?0x79b5a9:boss?0xc5a06c:heavy?0x875f50:0xa17c53,.65,.2),cloth=mat(0x293b42),dark=mat(0x17282d,.7,.15),steel=mat(0x657775,.45,.5);
  const a=new Batch(),g=new THREE.Group(),body=new THREE.Group();
  a.box(0,.82,0,.48,.56,.32,armor);a.box(0,.9,-.21,.37,.38,.15,dark);a.box(0,1.39,0,.265,.29,.27,armor);a.box(0,1.47,.145,.24,.095,.035,mat(player?0x8af0dc:0xffa76b,.3,.15,1.1));a.box(0,.73,0,.48,.12,.36,dark);
  for(const x of [-.16,.16])a.box(x,.93,.19,.13,.19,.12,steel);
  if(e.style==='precision'){
    a.box(-.18,1.14,-.14,.19,.43,.16,mat(0x697471));
    a.box(.18,.87,-.19,.11,.46,.12,dark);
  }
  if(heavy){for(const x of [-.32,.32])a.box(x,1.13,0,.28,.25,.38,armor);a.box(0,.91,-.29,.54,.51,.23,dark);if(boss){a.box(0,1.57,-.13,.47,.18,.35,steel);a.box(0,1.06,.19,.28,.29,.08,mat(0xff6841,.4,.1,1.8));}}
  body.add(a.finish());g.add(body);
  const legs=[limb(-.14,.8,0,.21,.64,.23,cloth),limb(.14,.8,0,.21,.64,.23,cloth)];legs.forEach(l=>g.add(l));
  const arms=[limb(-.32,1.23,0,.17,.47,.2,armor),limb(.32,1.23,0,.17,.47,.2,armor)];arms.forEach(l=>{l.rotation.x=-.65;g.add(l);});
  const gun=new THREE.Group();gun.position.set(.25,1.07,.2);g.add(gun);
  let muzzle=null;
  {
    const flash=new Batch();
    flash.sphere(0,-.075,.08,.09,.15,.22,mat(0xffbe60,.6,0,2.4));
    muzzle=flash.finish(false);
    muzzle.position.set(0,.08,.86);
    muzzle.visible=false;
    gun.add(muzzle);
  }
  let panels=null;
  if(boss){
    const plates=new Batch();for(const x of [-.36,.36])plates.box(x,1.14,0,.32,.48,.44,armor);
    plates.box(0,.8,-.4,.6,.85,.27,steel);panels=plates.finish();body.add(panels);
  }
  const model=new THREE.Group();model.add(g);const bounds=new THREE.Box3().setFromObject(g,true);
  const k=actorHeight(player?'player':e.type)/(bounds.max.y-bounds.min.y);
  const standingY=-bounds.min.y*k;
  g.scale.setScalar(k);g.position.y=standingY;
  const ring=new THREE.Mesh(new THREE.RingGeometry(.48,.53,40),new THREE.MeshBasicMaterial({color:player?0x8be9bd:0xd0785f,side:THREE.DoubleSide,transparent:true,opacity:.8,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.position.y=.035;ring.scale.setScalar(k);model.add(ring);
  const shadow=new THREE.Mesh(new THREE.CircleGeometry(.48,24),new THREE.MeshBasicMaterial({color:0x071017,transparent:true,opacity:.35,depthWrite:false}));shadow.rotation.x=-Math.PI/2;shadow.position.y=.025;shadow.scale.setScalar(k);model.add(shadow);
  const health=new THREE.Group(),back=new THREE.Mesh(new THREE.PlaneGeometry(1.05,.095),new THREE.MeshBasicMaterial({color:0x16232a,depthTest:false})),fill=new THREE.Mesh(new THREE.PlaneGeometry(1,.06),new THREE.MeshBasicMaterial({color:boss?0xffb763:0xe97760,depthTest:false}));fill.position.z=.01;health.add(back,fill);health.position.y=2.1*k;model.add(health);health.visible=!player;
  return {model,g,panels,body,legs,arms,gun,muzzle,ring,health,fill,k,standingY,lastX:e.x,lastY:e.y,walk:0};
}
export function updateActor(a,e,t,dt,camera,player=false){
  fitOutfit(a,e.outfit);
  a.model.position.set(e.x,.02,e.y);a.model.visible=true;
  if(e.hp<=0){a.fall=Math.min(1,(a.fall||0)+dt*5);a.g.rotation.z=1.52*a.fall;a.g.position.y=a.standingY+(.2-a.standingY)*a.fall;a.health.visible=false;a.ring.visible=false;return;}
  a.fall=0;a.g.rotation.z=0;a.g.position.y=a.standingY;a.ring.visible=true;
  const dx=e.x-a.lastX,dz=e.y-a.lastY,speed=Math.hypot(dx,dz)/Math.max(.001,dt);a.lastX=e.x;a.lastY=e.y;
  const heading=e.angle??(speed>.15?Math.atan2(dz,dx):0);const turn=Math.PI/2-heading-a.g.rotation.y;
  a.g.rotation.y+=Math.atan2(Math.sin(turn),Math.cos(turn))*(1-Math.exp(-(e.kick?42:18)*dt));a.walk+=dt*(speed>.1?Math.min(13,speed*3):0);
  const stride=speed>.1?Math.sin(a.walk)*.46:0;const distance=Math.hypot(dx,dz)||1;
  const along=(dx*Math.cos(heading)+dz*Math.sin(heading))/distance;
  const across=(dz*Math.cos(heading)-dx*Math.sin(heading))/distance;
  a.legs.forEach((leg,i)=>{const swing=i?-stride:stride;leg.rotation.x=swing*along;leg.rotation.z=swing*across*.65;});a.body.position.y=Math.abs(stride)*.08;const weapon=weaponArt[e.outfit?.weapon],recoil=Math.min(1,(e.kick||0)/.13)*(weapon?.kick||0);
  const loading=e.reload?Math.sin(Math.min(1,e.reload/(e.reloadDuration||1.5))*Math.PI):0;
  if(a.magazine){a.magazine.position.y=-.23*loading;a.magazine.rotation.z=.24*loading;}
  a.arms[0].rotation.x=-.65-loading*.6;
  a.arms[1].rotation.x=-.65+loading*.28;
  const dressing=e.treatment?Math.sin(Math.PI*(1-e.treatment.left/e.treatment.duration)):0;
  a.arms[0].rotation.z=-.65*dressing;a.arms[1].rotation.z=.55*dressing;a.arms[0].rotation.x-=dressing*.68;
  a.gun.position.z=.2-.12*recoil*recoil;
  a.gun.rotation.x=-.13*recoil+.64*loading+.7*dressing;
  if(a.muzzle){a.muzzle.visible=!!weapon&&(e.kick||0)>.064;if(weapon){a.muzzle.position.z=weapon.length+weapon.barrel;a.muzzle.scale.setScalar(weapon.flash);}}
  const brace=e.wind>0?Math.min(1,e.wind*2):0;
  a.body.rotation.x=-.18*Math.min(1,(e.flash||0)/.12)+brace*(e.strike ? .29 : .13);
  a.arms[1].rotation.x-=brace*.33;
  if(!player)a.ring.scale.setScalar(a.k*(e.wind>0?1.3+.21*Math.sin(t*12):1));
  const precisionAim=e.style==='precision'&&e.state==='aim';
  if(precisionAim)a.ring.scale.setScalar(a.k*(1+.65*Math.min(1,e.wind/e.aimTime)));
  a.ring.material.color.set(precisionAim?0xffcf86:e.wind>0?0xff7754:player?0x8be9bd:0xd0785f);
  a.ring.material.opacity=e.wind>0?.76+.13*Math.sin(t*10):.75;
  if(a.panels){a.panels.visible=e.stage!==3;a.panels.rotation.z=e.stage===2?.32:0;a.body.rotation.x=e.vent>0?.38:e.wind>0?-.18:0;a.fill.material.color.set(e.vent>0?0x95e9d2:e.stage===2?0xe67e4b:0xffbd69);}
  a.health.visible=!player&&(e.hp<e.max||e.type==='boss');a.health.quaternion.copy(camera.quaternion);a.fill.scale.x=player?1:Math.max(0,e.hp/e.max);a.fill.position.x=-(1-a.fill.scale.x)/2;
}
