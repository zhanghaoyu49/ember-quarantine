import {Vector3} from 'three';
import {CameraController} from './cameraController.js';
import {floorTiles} from './perspectiveFloor.js';
import {playerSees,SightRays,sight} from './playerVision.js';
import {yardKits} from '../world/yardFixtures.js';
import {roomAt} from '../world/fixtures.js';
import {paintGround} from '../world/cartography.js';
import {cordon,piers} from '../world/geography.js';
import {interiorWalls,sideWalls} from '../world/access.js';
import {stairs,layerOf,track,platforms} from '../world/transit.js';
import {drawMap} from '../world/atlas.js';
// Canvas fallback: preserves the same world and combat state when WebGL is unavailable.
import {actorHeight,SIZE,SPAWN,ZONES,dist,rng} from './config.js';
const PI=Math.PI;
export class Renderer {
  constructor(canvas,map){this.canvas=canvas;this.ctx=canvas.getContext('2d');this.map=map;this.mc=map.getContext('2d');this.cam={...SPAWN};this.t=0;this.view=new CameraController();this.sightRays=new SightRays(128);this.point=new Vector3();const r=rng(9);this.rain=Array.from({length:95},()=>[r(),r(),.4+r()]);this.resize();window.addEventListener('resize',()=>this.resize());}
  resize(){this.w=this.canvas.clientWidth;this.h=this.canvas.clientHeight;const d=Math.min(devicePixelRatio||1,1.6);this.canvas.width=Math.round(this.w*d);this.canvas.height=Math.round(this.h*d);this.ctx.setTransform(d,0,0,d,0,0);this.scale=this.w<620?17:23;this.view.resize(this.w,this.h,matchMedia('(pointer:coarse)').matches);}
  project(x,y,z=0){const n=this.point.set(x,z,y).project(this.view.camera);return [(n.x+1)*this.w/2,(1-n.y)*this.h/2];}
  unproject(x,y){return this.view.aim(x,y,this.canvas.getBoundingClientRect());}
  poly(points,fill,stroke){const c=this.ctx;c.beginPath();points.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=.65;c.stroke();}}
  ground(x,y,w,d,color){this.poly([this.project(x,y),this.project(x+w,y),this.project(x+w,y+d),this.project(x,y+d)],color);}
  box(x,y,w,d,h,top,left,right,z=0){const a=this.project(x,y,z),b=this.project(x+w,y,z),c=this.project(x+w,y+d,z),e=this.project(x,y+d,z),A=this.project(x,y,z+h),B=this.project(x+w,y,z+h),C=this.project(x+w,y+d,z+h),E=this.project(x,y+d,z+h);this.poly([b,c,C,B],right,'#182329');this.poly([c,e,E,C],left,'#182329');this.poly([A,B,C,E],top,'#59636655');}
  line(a,b,color,width=1){const c=this.ctx;c.beginPath();c.moveTo(...a);c.lineTo(...b);c.strokeStyle=color;c.lineWidth=width;c.stroke();}
  glow(x,y,r,color){const c=this.ctx,g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'transparent');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);}
  circle(x,y,r,color){const c=this.ctx;c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,PI*2);c.fill();}
  ring(x,y,r,color){const c=this.ctx,p=this.project(x,y);c.beginPath();c.ellipse(p[0],p[1],r*this.scale*1.42,r*this.scale*.71,0,0,PI*2);c.strokeStyle=color;c.lineWidth=2;c.stroke();}
  label(x,y,z,t,color='#d9eee8'){const c=this.ctx,p=this.project(x,y,z);c.font='bold 10px system-ui';c.textAlign='center';const w=c.measureText(t).width;c.fillStyle='#0a1118cc';c.fillRect(p[0]-w/2-5,p[1]-11,w+10,15);c.fillStyle=color;c.fillText(t,p[0],p[1]);}
  building(b,p){const c=this.ctx,enter=Math.max(0,b.x-p.x,b.y-p.y),leave=Math.min(b.x+b.w-p.x,b.y+b.d-p.y),hide=enter<=leave&&enter<.84*(b.h-.25);c.save();if(hide)c.globalAlpha=.36;this.ground(b.x+.4,b.y+.4,b.w+.6,b.d+.6,'#101b22');this.box(b.x,b.y,b.w,b.d,b.h,b.c,'#29343a','#202b33');
    for(let floor=1.25;floor<b.h-.45;floor+=1.35){for(let k=0;k<b.w-1;k+=1.4){const x=b.x+k+.35,y=b.y+b.d+.012,lit=(Math.floor(k*7+floor*3)+b.id)%7===0;this.poly([this.project(x,y,floor),this.project(x+.83,y,floor),this.project(x+.83,y,floor+.62),this.project(x,y,floor+.62)],lit?'#bb9c62':'#14242e');if(lit)this.line(this.project(x+.41,y,floor),this.project(x+.41,y,floor+.62),'#503f2a');}
      for(let k=0;k<b.d-1;k+=1.5){const x=b.x+b.w+.012,y=b.y+k+.35;this.poly([this.project(x,y,floor),this.project(x,y+.87,floor),this.project(x,y+.87,floor+.65),this.project(x,y,floor+.65)],(Math.floor(k+floor)+b.id)%8===0?'#647f79':'#101c26');}}
    this.box(b.x+.3,b.y+.3,b.w-.6,.22,.33,'#687578','#35444a','#303e42',b.h);this.box(b.x+.3,b.y+b.d-.5,b.w-.6,.22,.33,'#687578','#35444a','#303e42',b.h);this.box(b.x+b.w-.5,b.y+.3,.22,b.d-.6,.33,'#687578','#35444a','#303e42',b.h);this.box(b.x+1,b.y+1,2.2,2,1,'#71817e','#455451','#3c4849',b.h);this.box(b.x+b.w-3,b.y+b.d-3,1.7,1.5,.55,'#596563','#303e43','#28383d',b.h);
    if(b.kind===1||b.style==='station'||b.style==='hotel'){const a=this.project(b.x+b.w*.5,b.y+b.d+.05,1.1);this.glow(...a,30,'#42b8bc44');this.label(b.x+b.w*.5,b.y+b.d+.05,1.1,b.sign,'#8ce2d3');}c.restore();}
  prop(o){const {x,y,kind}=o;
    if(['car','truck','bus'].includes(kind)){const w=kind==='car'?1.45:kind==='truck'?1.9:2.15,d=kind==='car'?2.9:kind==='truck'?4.5:6.4,rot=!!o.rot,W=rot?d:w,D=rot?w:d;this.box(x-W/2,y-D/2,W,D,.55,'#6b7777','#3c4b50','#283b45');this.box(x-W*.4,y-D*.23,W*.8,D*.48,.48,'#45616a','#263c48','#263c48',.55);}
    else if(kind==='lamp'){this.box(x-.07,y-.07,.14,.14,3.2,'#8e9e9b','#455454','#39484a');const a=this.project(x,y,3.2);this.glow(...a,45,'#e5bf6a39');this.circle(...a,2.7,'#ffe7b0');this.glow(...this.project(x,y),55,'#e2aa4b1e');}
    else if(kind==='tree'){this.box(x-.12,y-.12,.24,.24,1.7,'#76644f','#544b3b','#443a30');const a=this.project(x,y,2.1);this.circle(...a,17,'#233c39');this.circle(a[0]-7,a[1]-5,11,'#3d5144');this.circle(a[0]+7,a[1]-2,11,'#30473e');}
    else if(kind==='container'){const w=o.rot?3.7:2.15,d=o.rot?2.15:3.7;this.box(x-w/2,y-d/2,w,d,1.95,'#79614b','#51453b','#3f3938');for(let i=.2;i<d;i+=.35)this.line(this.project(x+w/2+.01,y-d/2+i,.1),this.project(x+w/2+.01,y-d/2+i,1.7),'#90745b');}
    else if(kind==='gate'){for(const s of [-2.4,2.4])this.box(x+s-.16,y-.16,.32,.32,3.4,'#8e9e9b','#455454','#39484a');this.box(x-2.55,y-.16,5.1,.32,.26,'#789d92','#455454','#39484a',3.28);}
    else if(kind==='metro'){this.box(x-1.9,y-1.4,3.8,2.8,.18,'#657e78','#354b4a','#34434a');for(const a of [-1.65,1.65])for(const b of [-1.15,1.15])this.box(x+a-.07,y+b-.07,.14,.14,2.5,'#8e9e9b','#455454','#39484a');this.box(x-1.9,y-1.4,3.8,2.8,.2,'#6bada2','#466963','#3e615b',2.6);}
    else if(kind==='barrier'||kind==='sandbags'){this.box(x-.7,y-.2,1.4,.4,.6,'#92917a','#5c5d50','#494d47');}
    else {const sizes={marketstall:[1.8,1.35,1.8],kiosk:[1.4,1.4,1.8],watchtower:[1.5,1.5,4],fountain:[2.5,2.5,.5],rubble:[1.5,1.1,.4],crane:[2.5,2.5,6]};const [w,d,h]=sizes[kind]||[.6,.6,.7];this.box(x-w/2,y-d/2,w,d,h,'#536761','#263e39','#24312d');}}
  actor(e,isPlayer=false){const c=this.ctx,boss=e.type==='boss',k=actorHeight(isPlayer?'player':e.type)/1.4;if(e.hp<=0){this.ground(e.x-.4,e.y-.25,.8,.5,'#382b2a');return;}const a=this.project(e.x,e.y);c.fillStyle='#080f15a0';c.beginPath();c.ellipse(...a,11*k,5*k,0,0,PI*2);c.fill();if(e.wind>0)this.ring(e.strike?.x??e.x,e.strike?.y??e.y,e.strike?3.2:boss?2.5:1.05,'#ff765b');const color=isPlayer?'#83c8bb':e.flash?'#fbe9c6':e.color,walk=Math.sin(this.t*10+(e.phase||0))*.08;this.box(e.x-.27*k,e.y-.23*k,.23*k,.4*k,.42*k,'#40575c','#24343c','#213038');this.box(e.x+.04*k,e.y-.23*k+walk,.23*k,.4*k,.42*k,'#40575c','#24343c','#213038');this.box(e.x-.34*k,e.y-.25*k,.68*k,.5*k,.62*k,color,'#415458','#304349',.4*k);this.box(e.x-.21*k,e.y-.18*k,.42*k,.36*k,.38*k,isPlayer?'#c0d6ca':'#8f8170','#56615c','#424b49',1.02*k);const angle=e.angle||0,a1=this.project(e.x,e.y,.85*k),a2=this.project(e.x+Math.cos(angle)*.8*k,e.y+Math.sin(angle)*.8*k,.85*k);this.line(a1,a2,'#20282a',5*k);this.line(a1,a2,'#82928e',1.2*k);if(isPlayer)this.ring(e.x,e.y,.65,'#9cf3c6');else if(e.hp<e.max||boss){const top=this.project(e.x,e.y,1.8*k);c.fillStyle='#141a20';c.fillRect(top[0]-15*k,top[1]-8,30*k,4);c.fillStyle=boss?'#e9ac56':'#d56a59';c.fillRect(top[0]-15*k,top[1]-8,30*k*e.hp/e.max,4);if(boss)this.label(e.x,e.y,2.3*k,'重装守卫','#f3ba69');}}
  draw(g,dt){this.t+=dt;const c=this.ctx,p=g.player;this.view.update(this.cam,p,dt,this.t,this.shake);c.clearRect(0,0,this.w,this.h);c.fillStyle='#101b25';c.fillRect(0,0,this.w,this.h);const rad=this.w/this.scale+12;const minX=Math.max(0,Math.floor(this.cam.x-rad)),maxX=Math.min(SIZE,Math.ceil(this.cam.x+rad)),minY=Math.max(0,Math.floor(this.cam.y-rad)),maxY=Math.min(SIZE,Math.ceil(this.cam.y+rad));
    if(layerOf(p)==='platform'){
      for(const [i,[x,y]] of track.slice(1).entries()){const [a,b]=track[i];this.ground(Math.min(a,x)-2.8,Math.min(b,y)-2.8,Math.abs(a-x)+5.6,Math.abs(b-y)+5.6,'#536966');}
      for(const r of platforms)this.ground(r.x,r.y,r.w,r.d,'#748681');
      for(const s of stairs)this.label(s.x,s.y,1,s.name+' ↑');
      for(const b of g.city.boxes.filter(o=>playerSees(g.city,p,o)))this.box(b.x-.4,b.y-.3,.8,.6,.5,'#b19463','#705e4b','#594e40');
      for(const e of g.enemies.filter(o=>playerSees(g.city,p,o)))this.actor(e);this.actor(p,true);this.drawFog(g);return;
    }
    // Continue the street grid outside the collision rectangle in the 2D fallback.
    const left=Math.floor((p.x-rad)/4)*4,top=Math.floor((p.y-rad)/4)*4;
    for(let x=left;x<p.x+rad;x+=4)for(let y=top;y<p.y+rad;y+=4){
      if(x>=0&&x<SIZE-3&&y>=0&&y<SIZE-3)continue;
      this.ground(x,y,4.03,4.03,'#293540');
      if(Math.abs(x)%12<4&&Math.abs(y)%12<4 && (x< -4||x>SIZE+4||y< -4||y>SIZE+4))
        this.box(x,y,3,3.3,1.7,'#445664','#263746','#25313d');
    }
    if(!this.streetPlan){
      const base=document.createElement('canvas');base.width=base.height=1008;
      const ctx=base.getContext('2d');ctx.scale(4,4);ctx.fillStyle='#414b4b';ctx.fillRect(0,0,SIZE,SIZE);paintGround(ctx,true,g.city);this.streetPlan=base;
    }
    floorTiles(c,this.streetPlan,(x,y)=>this.project(x,y),minX,minY,maxX,maxY);
    for(const e of g.city.exits){this.ring(e.x,e.y,2.6,'#79e8ba');this.ring(e.x,e.y,2.9+Math.sin(this.t*2)*.12,'#4bb58f80');this.glow(...this.project(e.x,e.y),75,'#42e8ae2d');this.label(e.x,e.y,0,e.name,'#a9f5ce');}for(const z of ZONES)if(dist(z,p)<23)this.label(z.x,z.y,0,z.name,'#9baeb0');const list=[],near=o=>Math.abs(o.x-p.x)<rad+7&&Math.abs(o.y-p.y)<rad+7;
    for(const gate of g.city.gates)if(gate.box.key&&near(gate))list.push({sort:gate.x+gate.y+gate.w,draw:()=>{this.box(gate.x,gate.y,gate.w,.2,2,'#546264','#455555','#718484');this.label(gate.handle.x,gate.handle.y,1.1,'门禁');}});
    for(const b of g.city.buildings){
      if(b.x>maxX||b.x+b.w<minX||b.y>maxY||b.y+b.d<minY)continue;
      if(!b.interior)list.push({sort:b.x+b.y+b.w+b.d,draw:()=>this.building(b.recess?{...b,d:b.d-b.recess}:b,p)});
      const walls=b.interior?interiorWalls(b):b.recess?sideWalls(b):[];
      for(const r of walls)list.push({sort:r.x+r.y+r.w+r.d,draw:()=>this.box(r.x,r.y,r.w,r.d,1.7,b.c,'#465754','#394b4b')});
    }
    for(const f of g.city.fixtures)if(f.role!=='decor'&&near(f))list.push({sort:f.x+f.y+f.w+f.d,draw:()=>this.box(f.x,f.y,f.w,f.d,f.h,'#8d9990','#506165','#445354')});
    for(const [kind,x,y,w,d] of yardKits)if(near({x,y}))list.push({sort:x+y,draw:()=>this.box(x-w/2,y-d/2,w,d,1.05,kind==='garden'?'#6d835e':'#9a8f75','#495558','#57534d')});
    for(const r of [...cordon,...piers])if(near(r))list.push({sort:r.x+r.y,draw:()=>this.box(r.x,r.y,r.w,r.d,1.6,'#828578','#4b5355','#39484a')});
    for(const o of g.city.props)if(near(o))list.push({sort:o.x+o.y,draw:()=>this.prop(o)});for(const b of g.city.boxes)if(playerSees(g.city,p,b,33)&&near(b)&&(b.kind!=='loose'||b.contents?.length))list.push({sort:b.x+b.y,draw:()=>{this.box(b.x-.45,b.y-.35,.9,.7,.55,b.opened?'#46524e':'#c9a45b','#66563a','#4a4838');if(!b.opened||b.contents?.length){this.glow(...this.project(b.x,b.y,.65),20,'#f1c46c48');if(b.discovered&&playerSees(g.city,p,b,2.7))this.label(b.x,b.y,1.05,'◆ 物资','#f1cb7d');}}});for(const e of g.enemies)if(playerSees(g.city,p,e)&&near(e))list.push({sort:e.x+e.y,draw:()=>this.actor(e)});list.push({sort:p.x+p.y,draw:()=>this.actor(p,true)});list.sort((a,b)=>a.sort-b.sort);list.forEach(o=>o.draw());
    for(const f of g.fx){if(!playerSees(g.city,p,f))continue;c.save();c.globalAlpha=f.life/f.max;if(f.kind==='trace'){this.line(this.project(f.x,f.y,.85),this.project(f.tx,f.ty,.85),f.color,2);this.glow(...this.project(f.x,f.y,.85),20,'#ffc17066');}else this.ring(f.x,f.y,(1-f.life/f.max)*1.6+.3,f.color);c.restore();}
    c.strokeStyle='#aec5d21e';c.lineWidth=.7;c.beginPath();if(!roomAt(g.city,p))for(const [x,y,s] of this.rain){const px=(x*this.w+this.t*38*s)%this.w,py=(y*this.h+this.t*210*s)%this.h;c.moveTo(px,py);c.lineTo(px-7,py+19*s);}c.stroke();const v=c.createRadialGradient(this.w/2,this.h*.5,this.h*.18,this.w/2,this.h*.5,Math.max(this.w,this.h)*.67);v.addColorStop(0,'transparent');v.addColorStop(1,'#060c16b0');c.fillStyle=v;c.fillRect(0,0,this.w,this.h);this.drawFog(g);
  }
  drawFog(g){
    const field=this.sightRays,p=g.player,c=this.ctx;
    field.update(g.city,p,this.t);
    c.beginPath();c.rect(0,0,this.w,this.h);
    for(let i=0;i<field.count;i++){
      const dot=field.dx[i]*Math.cos(p.angle)+field.dy[i]*Math.sin(p.angle);
      const radius=Math.min(field.depth[i]*sight.range/255,dot>=Math.cos(sight.halfAngle)?sight.range:sight.near);
      const [x,y]=this.project(field.x+radius*field.dx[i],field.y+radius*field.dy[i]);
      if(i===0)c.moveTo(x,y);else c.lineTo(x,y);
    }
    c.closePath();c.fillStyle='rgba(16,27,43,.44)';c.fill('evenodd');
  }
  minimap(g){drawMap(this,g);}
}
