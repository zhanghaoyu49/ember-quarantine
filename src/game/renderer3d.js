import {updateBuildingFade} from './buildingFade.js';
import {plazaArt} from '../world/stationKit.js';
import {entryWedge} from '../world/entryWedge.js';
import {curbRuns} from '../world/frontages.js';
import {materialQuality,finish,pavement} from '../world/finishes.js';
import {districtDecals} from '../world/districtDecals.js';
import {detailDisplay} from '../world/detailAssets.js';
import {playerSees} from './playerVision.js';
import {FrameMonitor} from './frameMonitor.js';
import {CameraController,lenses} from './cameraController.js';
import {riverWater} from '../world/riverWater.js';
import {streetGrid,syncApron} from '../world/portPaving.js';
import {streetKits} from '../world/landmarkKits.js';
import {civicWorks} from '../world/riverArt.js';
import {roomAt} from '../world/fixtures.js';
import {eventMarker} from '../operations/eventArt.js';
import {cityScenery,releaseNode} from '../world/cityScenery.js';
import {stairs,layerOf} from '../world/transit.js';
import {stairArt,passageArt} from '../world/transitArt.js';
import {CityLighting,lampColour} from './cityLighting.js';
import {impactPool} from './impacts.js';
import * as THREE from 'three';
import { Renderer as LegacyRenderer } from './render.js';
import {containerAsset} from '../raid/containerArt.js';
import {tables} from '../raid/containers.js';

import { buildBackdrop } from './cityBackdrop.js';
import { towerBeam } from './checkpoint.js';
import { wetStreet } from './wetStreet.js';
import { PostProcess,presets } from './postProcess.js';
import { SIZE,SPAWN,dist,rng } from './config.js';
import { Batch,mat,label } from './art.js';
import { makeActor,updateActor } from './actors3d.js';
function ring(radius,color){const m=new THREE.Mesh(new THREE.RingGeometry(radius-.06,radius,64),new THREE.MeshBasicMaterial({color,side:THREE.DoubleSide,transparent:true,opacity:.85,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.065;return m;}
function glowTexture(){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.16,'rgba(255,255,255,.5)');g.addColorStop(.5,'rgba(255,255,255,.1)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new THREE.CanvasTexture(c);}
export class Renderer3D {
  constructor(canvas,map){
    this.canvas=canvas;this.map=map;this.mc=map.getContext('2d');this.cam={...SPAWN};this.t=0;
    this.scene=new THREE.Scene();this.scene.background=new THREE.Color(0x142a36);this.scene.fog=new THREE.Fog(0x324251,67,127);
    const requested=document.querySelector('#quality')?.value||'auto';
    const antialias=requested!=='low'&&(requested!=='auto'||!matchMedia('(pointer:coarse)').matches);
    this.renderer=new THREE.WebGLRenderer({canvas,antialias,powerPreference:'high-performance'});this.renderer.outputColorSpace=THREE.SRGBColorSpace;this.renderer.toneMapping=THREE.ACESFilmicToneMapping;this.renderer.toneMappingExposure=1.32;this.renderer.shadowMap.enabled=true;this.renderer.shadowMap.type=THREE.PCFSoftShadowMap;
    this.monitor=new FrameMonitor();this.view=new CameraController();
    if(import.meta.env.DEV && new URLSearchParams(location.search).has('qa')){
      const profile=new URLSearchParams(location.search).get('lens');
      if(profile==='ortho')this.view.camera=new THREE.OrthographicCamera(-20,20,15,-15,.1,170);
      else if(Object.hasOwn(lenses,profile))this.view.profile=profile;
    }
    this.camera=this.view.camera;const sky=new THREE.HemisphereLight(0xc0d8f0,0x817366,1.08);this.scene.add(sky);this.sun=new THREE.DirectionalLight(0xbcd3f5,1.55);this.sun.castShadow=true;Object.assign(this.sun.shadow.camera,{left:-30,right:30,top:30,bottom:-30,near:1,far:95});this.sun.shadow.bias=-.00045;this.sun.shadow.normalBias=.025;this.sun.shadow.radius=3;this.sun.shadow.mapSize.set(1024,1024);this.scene.add(this.sun,this.sun.target);
    this.lighting=new CityLighting(sky,this.sun,this.scene.fog);
    this.cityRoot=new THREE.Group();this.scene.add(this.cityRoot);this.dynamic=new THREE.Group();this.scene.add(this.dynamic);this.fxRoot=new THREE.Group();this.scene.add(this.fxRoot);this.updateImpacts=impactPool(this.fxRoot);this.glow=glowTexture();this.city=null;
    const gl=this.renderer.getContext();
    const debug=gl.getExtension('WEBGL_debug_renderer_info');
    this.softwareGPU=!!debug && /swiftshader|llvmpipe|software/i.test(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL));
    this.renderer.info.autoReset=false;
    this.post=new PostProcess(this.renderer);
    this.preference='auto';
    this.frameWindow=[];
    this.resize();window.addEventListener('resize',()=>this.resize());this.renderer.domElement.addEventListener('webglcontextlost',e=>e.preventDefault());
    const r=rng(429),count=350;this.rainData=new Float32Array(count*6);this.drops=Array.from({length:count},()=>({x:(r()-.5)*48,y:r()*17,z:(r()-.5)*48,s:8+r()*6}));const rg=new THREE.BufferGeometry();rg.setAttribute('position',new THREE.BufferAttribute(this.rainData,3));this.rain=new THREE.LineSegments(rg,new THREE.LineBasicMaterial({color:0xb7cbd7,transparent:true,opacity:.12,depthWrite:false}));this.rain.frustumCulled=false;this.scene.add(this.rain);
    this.traces=[];for(let i=0;i<20;i++){const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(6),3));const line=new THREE.Line(geo,new THREE.LineBasicMaterial({color:0xffdb9d,transparent:true,opacity:0}));line.frustumCulled=false;this.fxRoot.add(line);this.traces.push(line);}
    this.rings=Array.from({length:20},()=>{const m=ring(1,0xffc56b);m.visible=false;this.fxRoot.add(m);return m;});
  }
  resize(){const w=this.canvas.clientWidth||innerWidth,h=this.canvas.clientHeight||innerHeight;this.w=w;this.h=h;this.mobile=w<700||matchMedia('(pointer:coarse)').matches;this.autoTier??=this.mobile||this.softwareGPU?'low':'medium';
    this.quality=this.preference==='auto'?this.autoTier:this.preference;
    const tier=presets[this.quality];materialQuality(this.quality);
    if(this.street)this.street.material=pavement(this.quality);
    this.pools?.quality(this.quality);
    if(this.localLights)this.localLights[2].visible=this.quality!=='low';
    if(this.tower)this.tower.userData.spot.visible=this.quality!=='low';
    document.documentElement.dataset.quality=this.quality;
    this.renderer.shadowMap.enabled=tier.shadow;
    this.renderer.setPixelRatio(Math.min(devicePixelRatio||1,tier.ratio));
    this.renderer.setSize(w,h,false);
    this.post.configure(this.quality,this.canvas.width,this.canvas.height);
    this.view.resize(w,h,this.mobile);}
  setQuality(name){
    if(name!=='auto'&&!Object.hasOwn(presets,name))return;
    this.preference=name;this.frameWindow=[];this.resize();
  }
  measure(now){
    const dt=now-this.previousFrame;this.previousFrame=now;
    if(this.preference!=='auto'||!Number.isFinite(dt)||document.hidden||dt>5000)return;
    this.frameWindow.push(dt);
    if(this.frameWindow.length<48)return;
    const sorted=this.frameWindow.sort((a,b)=>a-b),ms=sorted[36];this.frameWindow=[];
    let next=this.quality;
    if(ms>35)next=this.quality==='high'?'medium':'low';
    else if(ms<19&&!this.mobile&&!this.softwareGPU)next='high';
    if(next!==this.quality){this.autoTier=next;this.resize();}
  }
  unproject(x,y){return this.view.aim(x,y,this.canvas.getBoundingClientRect());}
  glowSprite(color,size){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:this.glow,color,blending:THREE.AdditiveBlending,transparent:true,opacity:.38,depthWrite:false,toneMapped:false}));s.scale.set(size,size,1);return s;}
  resetScene(g){
    for(const obj of this.eventNodes||[])releaseNode(obj);
    this.eventNodes=g.city.operations.map(e=>{const obj=eventMarker(e),site=e.parking||e;obj.position.set(site.x,0,site.y);this.cityRoot.add(obj);return obj;});
    // Replays reuse immutable scenery. Bind the new raid state to its models.
    if(this.city){
      this.city=g.city;
      for(const o of this.crates.values()){releaseNode(o.group);releaseNode(o.s);}
      this.crates.clear();this.bindActors(g);
      return;
    }
    this.exposedRooms=new Set();this.city=g.city;this.crates=new Map();this.actors=[];this.markers=[];this.lamps=[];this.exits=[];
    const surface=this.street=new THREE.Mesh(streetGrid(SIZE),pavement(this.quality));
    surface.rotation.x=-Math.PI/2;surface.position.set(SIZE/2,-.015,SIZE/2);
    surface.receiveShadow=true;surface.renderOrder=3;
    const foundations=new Map(),pave=finish('concrete'),curb=finish('cement');
    for(const b of g.city.buildings){
      const {x,y,w,d}=b,{front,side}=curbRuns(b);
      const tile=Math.floor((x+w/2)/63)*4+Math.floor((y+d/2)/63);
      if(!foundations.has(tile))foundations.set(tile,new Batch());
      const a=foundations.get(tile);
      // Drop the foundation lip to the street at actual doors. The warehouse
      // uses its existing dedicated dock threshold.
      if((b.interior||b.recess)&&b.interior!=='shed'){
        a.part(entryWedge,x+w/2,-.015,y+d+1,3.72,.052,1.24,curb);
        if(side.length===2){
          const offset=(side[0][1]+side[1][0])/2;
          a.part(entryWedge,x+1,-.015,y+offset,2.48,.052,1.24,curb,Math.PI/2);
        }
      }
      a.box(x+w/2,-.012,y+d/2,w+.8,.08,d+.8,pave);
      for(const [u,v] of front)if(v>u)a.box(x+(u+v)/2,.064,y+d+.4,v-u,.065,.12,curb);
      for(const [u,v] of side)if(v>u)a.box(x+w+.4,.064,y+(u+v)/2,.12,.065,v-u,curb);
    }
    this.tower=towerBeam();this.tower.userData.spot.visible=this.quality!=='low';
    this.cityRoot.add(buildBackdrop(),surface,this.tower);this.water=riverWater();this.cityRoot.add(civicWorks(),plazaArt(),streetKits(),this.water);
    for(const tile of foundations.values())this.cityRoot.add(tile.finish(false));
    this.gateArt=g.city.gates.map(gate=>{
      const frame=new Batch(),steel=mat(0x677676,.45,.5),amber=mat(0xf1ac5b,.5,0,1);
      for(let x=.3;x<gate.w;x+=.5)frame.box(x,.08,.12,.075,2.55,.1,steel);
      for(let h=.55;h<2.6;h+=.65)frame.box(gate.w/2,h,.12,gate.w,.085,.12,steel);
      frame.box(gate.w/2,1.27,.25,.45,.51,.14,amber);
      const obj=frame.finish();obj.position.set(gate.x,0,gate.y);this.cityRoot.add(obj);return obj;
    });
    this.scenery=cityScenery(this.cityRoot,g.city);
    this.scenery.update(g.player,29,1);
    this.lamps=g.city.props.filter(o=>o.kind==='lamp');
    this.localLights=Array.from({length:3},()=>{const l=new THREE.PointLight(0xffc17d,0,12,2);this.dynamic.add(l);return l;});
    this.underground=new THREE.Group();this.scene.add(this.underground);districtDecals(this.cityRoot);this.showDetails=detailDisplay(this.cityRoot,this.underground);this.landings=stairs.map(s=>stairArt(s));this.cityRoot.add(...this.landings);

    for(const e of g.city.exits){const m=ring(2.6,0x8cf4bd);m.position.set(e.x,.08,e.y);this.cityRoot.add(m);const m2=ring(2.95,0x57a88a);m2.position.set(e.x,.07,e.y);this.cityRoot.add(m2);const s=label(e.name,'#a6f7c9');s.position.set(e.x,2.2,e.y);this.cityRoot.add(s);const beam=this.glowSprite(0x63efb3,4);beam.position.set(e.x,1.35,e.y);this.cityRoot.add(beam);this.exits.push({m,m2,beam,s,e});}
    this.localLights.forEach((l,i)=>{
      const o=this.lamps[i];if(o){l.position.set(o.x+.55,3.15,o.y);l.intensity=51;}
    });
    this.localLights[2].visible=this.quality!=='low';
    this.pools=wetStreet(g.city.buildings);this.pools.quality(this.quality);
    this.cityRoot.add(this.pools.mesh);
    this.bindActors(g);
    this.player=makeActor(g.player,true);this.dynamic.add(this.player.model);this.bossMarker=label('重装守卫 / WARDEN','#ffaf69');this.dynamic.add(this.bossMarker);this.telegraph=ring(1,0xff633f);this.telegraph.visible=false;this.dynamic.add(this.telegraph);
  }
  parkRaid(){
    if(!this.city)return;
    for(const cell of this.scenery.active.values())this.scenery.release(cell);
    this.scenery.active.clear();
    for(const o of this.crates.values()){releaseNode(o.group);releaseNode(o.s);}this.crates.clear();
    for(const {a} of this.actors)if(a){
      Object.values(a.fitted||{}).forEach(obj=>obj.removeFromParent());
      releaseNode(a.model);
    }
    this.actors=[];
    for(const obj of this.eventNodes)releaseNode(obj);this.eventNodes=[];
    this.renderer.renderLists.dispose();
  }
  bindActors(g){
    const previous=this.actors.filter(o=>o.a);
    for(const {a} of previous)a.model.visible=false;
    this.actors=g.enemies.map(e=>{
      const i=previous.findIndex(o=>o.e.type===e.type&&o.e.style===e.style);
      const a=i<0?null:previous.splice(i,1)[0].a;
      if(a){a.lastX=e.x;a.lastY=e.y;}return {e,a};
    });
    previous.forEach(({a})=>releaseNode(a.model));
  }
  addBox(b){const o=containerAsset(b.kind,b);o.group.position.set(b.x,.13,b.y);const root=layerOf(b)==='platform'?this.underground:this.cityRoot;root.add(o.group);const s=label(b.boss?'重装守卫遗物':tables[b.kind][0],'#f8cb79',160);s.position.set(b.x,1.35,b.y);s.scale.set(1.6,.55,1);root.add(s);this.crates.set(b,{b,...o,s});}
  draw(g,dt){
    if(this.city!==g.city)this.resetScene(g);this.t+=dt;const p=g.player;this.view.update(this.cam,p,dt,this.t,this.shake);this.showDetails(p);const unit=60/this.sun.shadow.mapSize.x;
    const sx=Math.round(p.x/unit)*unit,sz=Math.round(p.y/unit)*unit;
    this.sun.target.position.set(sx,0,sz);this.sun.position.set(sx-26,25,sz+11);this.sun.target.updateMatrixWorld();
    const below=layerOf(p)==='platform';
    if(below&&!this.tunnelBuilt){this.tunnel=passageArt();this.underground.add(this.tunnel);this.tunnelBuilt=true;}
    for(const portal of below?this.tunnel.userData.landings:this.landings){
      const distance=Math.hypot(portal.position.x-p.x,portal.position.z-p.y);
      portal.visible=distance<32;
      portal.userData.header.visible=distance>2.36;
    }
    this.underground.visible=below;this.cityRoot.visible=!below;const room=roomAt(g.city,p);this.rain.visible=!below&&!room;
    this.water.material.uniforms.time.value=this.t;
    this.lighting.update(p,!!room,dt);
    this.scene.background.set(below?0x19252a:0x142a36);
    this.eventNodes.forEach((obj,i)=>{
      const site=g.city.operations[i],point=site.parking||site;
      obj.visible=!below&&dist(p,point)<32;
      obj.userData.tag.visible=obj.visible&&playerSees(g.city,p,point);
    });
    this.gateArt.forEach((obj,i)=>obj.visible=!!g.city.gates[i].box.key);
    if(!below){
      const start=performance.now();
      if(this.scenery.update(p,this.mobile?28:38,1))this.monitor.add('stream',performance.now()-start);
    }
    if(!this.lastLamp||Math.hypot(p.x-this.lastLamp.x,p.y-this.lastLamp.y)>2){
      this.lastLamp={x:p.x,y:p.y};this.nearLamps=this.lamps.slice().sort((a,b)=>dist(a,p)-dist(b,p)).slice(0,3);
    }
    this.localLights.forEach((l,i)=>{
      const o=this.nearLamps[i];
      const weight=below||!o?0:1-THREE.MathUtils.smoothstep(dist(o,p),10,17);
      l.intensity=weight*(room?26:62);
      if(o){l.position.set(o.x+.55,3.15,o.y);l.color.copy(lampColour(o));}
    });
    for(const b of g.city.boxes){
      const distance=layerOf(b)===layerOf(p)?dist(b,p):Infinity;
      if(distance<33&&!this.crates.has(b))this.addBox(b);
      else if(distance>46&&this.crates.has(b)){
        const o=this.crates.get(b);releaseNode(o.group);releaseNode(o.s);this.crates.delete(b);
      }
    }
    for(const o of this.crates.values()){o.group.visible=(o.b.kind!=='loose'||o.b.contents.length>0)&&playerSees(g.city,p,o.b,33);o.lid.rotation.x+=((o.b.opened?-1.2:0)-o.lid.rotation.x)*Math.min(1,dt*7);o.s.visible=o.b.discovered&&(!o.b.opened||o.b.contents.length>0)&&playerSees(g.city,p,o.b,2.7);}for(const o of this.markers)o.s.visible=dist(o.z,p)<12;for(const o of this.exits){o.m2.scale.setScalar(1+Math.sin(this.t*2.8)*.035);o.beam.material.opacity=.23+Math.sin(this.t*2)*.08;o.s.visible=dist(o.e,p)<5;}
    this.exposedRooms.clear();
    updateActor(this.player,p,this.t,dt,this.camera,true);let boss=null,strike=null;for(const slot of this.actors){
      const e=slot.e,seen=playerSees(g.city,p,e);
      if(e.hp>0&&e.strike&&e.wind>0&&playerSees(g.city,p,e.strike))strike=e;
      if(!seen){if(slot.a)slot.a.model.visible=false;continue;}
      // A roof may never visually shield a hostile already visible through an opening.
      if(!below&&e.hp>0){
        const interior=roomAt(g.city,e);
        if(interior&&(interior.region==='market'||interior.region==='south'||interior.region==='medical'||interior.region==='homes'||interior.interior==='hall'||interior.region==='freight'))this.exposedRooms.add(interior.uid);
      }
      if(!slot.a){slot.a=makeActor(e);this.dynamic.add(slot.a.model);}
      const a=slot.a;updateActor(a,e,this.t,dt,this.camera);if(e.type==='boss'&&e.hp>0&&a.model.visible)boss=e;}
    for(const cell of this.scenery.active.values())for(const building of cell.buildings){
      const {b}=building;
      building.obj.visible=!below&&Math.hypot(Math.max(b.x-p.x,p.x-b.x-b.w,0),Math.max(b.y-p.y,p.y-b.y-b.d,0))<(this.mobile?30:40)+(b.grade==='S'?8:b.grade==='A'?3:0);
      if(building.obj.visible)building.obj.userData.surfaceQuality?.(this.quality);
      // Overhead members are not rooms. Only fade spans crossing a character sightline.
      if(b.portArea){
        if(building.obj.visible)updateBuildingFade(building,p,this.camera,dt,b.id==='lift'?boss:null);
      }else this.view.occlusion(building,p,this.exposedRooms.has(b.uid)?b:room,dt);
    }
    if(!below)syncApron(this.street,this.scenery.active.get('port:lift'),this.quality);
    this.bossMarker.visible=!!boss&&dist(boss,p)<19;if(boss&&this.bossMarker.userData.stage!==(boss.vent>0?4:boss.stage)){
      this.bossMarker.userData.stage=boss.vent>0?4:boss.stage;
      const sign=label(['守卫','装甲压制','装甲破损','强攻','散热 · 反击'][this.bossMarker.userData.stage]||'守卫','#ffca83');
      this.bossMarker.material.map.dispose();this.bossMarker.material.map=sign.material.map;sign.material.dispose();
    }if(boss)this.bossMarker.position.set(boss.x,4.1,boss.y);this.telegraph.visible=!!strike;if(strike){const point=strike.strike;this.telegraph.position.set(point.x,.07,point.y);this.telegraph.scale.setScalar(3.2);this.telegraph.material.opacity=.5+.4*Math.sin(this.t*18);}
    this.updateImpacts(g.impact,dt,layerOf(p),g.city,p);
    this.traces.forEach(l=>l.visible=false);this.rings.forEach(l=>l.visible=false);let i=0,j=0;for(const f of g.fx){if(!playerSees(g.city,p,f))continue;if(f.kind==='trace'&&i<this.traces.length){const l=this.traces[i++],a=l.geometry.attributes.position;l.visible=true;a.setXYZ(0,f.x,.94,f.y);a.setXYZ(1,f.tx,.88,f.ty);a.needsUpdate=true;l.material.color.set(f.color);l.material.opacity=f.life/f.max;}else if(f.kind==='ring'&&j<this.rings.length){const l=this.rings[j++];l.visible=true;l.position.set(f.x,.09,f.y);l.scale.setScalar(.35+(1-f.life/f.max)*1.8);l.material.color.set(f.color);l.material.opacity=f.life/f.max;}}
    const data=this.rainData;
    const count=this.quality==='low'?100:this.quality==='medium'?220:350;
    this.rain.geometry.setDrawRange(0,count*2);
    if(this.rain.visible)this.drops.forEach((d,i)=>{if(i>=count)return;d.y-=dt*d.s;d.x-=dt*1.3;if(d.y<0)d.y+=17;if(d.x< -24)d.x+=48;const k=i*6,x=d.x+p.x,z=d.z+p.y;
      if(d.roofX===undefined||Math.abs(d.roofX-x)+Math.abs(d.roofZ-z)>.45){
        d.cover=roomAt(g.city,{x,y:z});d.roofX=x;d.roofZ=z;
      }const cover=d.cover;
      if(cover&&d.y<cover.h){data.fill(-200,k,k+6);return;}
      data[k]=d.x+p.x;data[k+1]=d.y;data[k+2]=d.z+p.y;data[k+3]=d.x+p.x+.12;data[k+4]=d.y+.7;data[k+5]=d.z+p.y+.03;});this.rain.geometry.attributes.position.needsUpdate=true;this.post.draw(this.scene,this.camera,g,this.t);
  }
  minimap(g){LegacyRenderer.prototype.minimap.call(this,g);}
}
export function createRenderer(canvas,map){try{const renderer=new Renderer3D(canvas,map);document.documentElement.dataset.renderer='webgl';return renderer;}catch(error){console.info('WebGL unavailable; using Canvas fallback.',error);const replacement=canvas.cloneNode(true);canvas.replaceWith(replacement);document.documentElement.dataset.renderer='canvas';return new LegacyRenderer(replacement,map);}}
