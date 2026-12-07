import {furniture} from './furnishingArt.js';
import {sockets} from './construction.js';
import * as T from 'three';
import {bays,stationAt,walkable} from './layout.js';
import {shell,stationModel} from './art.js';
import {CameraController} from '../game/cameraController.js';
import {groundMotion} from '../game/viewBasis.js';
import {makeActor,updateActor} from '../game/actors3d.js';
import {releaseNode} from '../world/cityScenery.js';

export class SceneManager{
 constructor(){this.active=false;this.overview=false;this.position={x:16,y:12};}
 enter(host,save){
  if(!host.renderer)return false;
  this.host=host;this.footDistance=0;
  if(!this.scene){
   this.scene=new T.Scene();this.scene.background=new T.Color(0x17232a);
   this.scene.add(new T.HemisphereLight(0xc4d7e1,0xa28867,1.9));
   const sun=new T.DirectionalLight(0xffcc95,2.4);sun.position.set(-5,26,12);this.scene.add(sun);
   this.scene.add(shell());this.view=new CameraController();this.view.lookAhead=false;this.view.profile='B';
   this.p={...this.position,hp:100,angle:-1,layer:'base'};this.anchor={...this.position};this.actor=makeActor(this.p,true);this.scene.add(this.actor.model);
  }
  this.p.outfit=save.plan;this.updateStations(save);this.updateDecor(save);this.active=true;this.size='';this.t=0;return true;
 }
 updateStations(s){
  const key=JSON.stringify(s.levels);if(this.stationsKey===key)return;this.stationsKey=key;
  if(this.stations)releaseNode(this.stations);this.stations=new T.Group();
  for(const bay of bays)this.stations.add(stationModel(bay,s.levels[bay.id]||1));this.scene.add(this.stations);
 }
 updateDecor(save){
  const key=JSON.stringify(save.furnishings||{});if(this.decorKey===key)return;
  this.decorKey=key;if(this.decor)releaseNode(this.decor);this.decor=new T.Group();this.obstacles=[];
  for(const [pad,value] of Object.entries(save.furnishings||{})){
   const p=sockets[pad];if(!p)continue;this.decor.add(furniture(pad,value));this.obstacles.push({x:p.x-.85,y:p.y-.85,w:1.7,d:1.7});
  }this.scene.add(this.decor);
 }
 clearPreview(save){
  if(this.preview){releaseNode(this.preview);this.preview=null;}
  this.focus=null;this.updateStations(save);this.updateDecor(save);
  this.stations.children.forEach(n=>n.visible=true);this.decor.children.forEach(n=>n.visible=true);
 }
 previewStation(bay,level,save){
  this.clearPreview(save);this.stations.children[bays.indexOf(bay)].visible=false;
  this.preview=stationModel(bay,level);this.scene.add(this.preview);this.focus=bay;
 }
 previewDecor(pad,value,save){
  this.clearPreview(save);const p=sockets[pad];this.decor.children.forEach(n=>{if(n.position.x===p.x&&n.position.z===p.y)n.visible=false;});
  this.preview=furniture(pad,value);this.scene.add(this.preview);this.focus=p;
 }
 step(input,dt){
  const p=this.p,d=this.focus?{x:0,y:0}:groundMotion(input.x,input.y),speed=4.6/Math.max(1,Math.hypot(d.x,d.y));
  const oldX=p.x,oldY=p.y;
  const x=p.x+d.x*speed*dt,y=p.y+d.y*speed*dt;
  if(walkable(x,p.y,this.obstacles))p.x=x;if(walkable(p.x,y,this.obstacles))p.y=y;
  this.footDistance+=Math.hypot(p.x-oldX,p.y-oldY);
  p.moving=Boolean(d.x||d.y);if(input.aim)p.angle=Math.atan2(input.aim.y-p.y,input.aim.x-p.x);else if(p.moving)p.angle=Math.atan2(d.y,d.x);
  this.t+=dt;
  const {w,h,mobile}=this.host,size=[w,h,this.overview].join('/');
  if(this.size!==size){this.view.resize(w,h,mobile);this.view.offset.multiplyScalar(this.overview?(w<h?2.75:1.66):.76);this.size=size;}
  this.view.update(this.anchor,this.focus?{...p,x:this.focus.x,y:this.focus.y}:this.overview?{...p,x:16,y:12}:p,dt,this.t,false);
  updateActor(this.actor,p,this.t,dt,this.view.camera,true);
  this.host.renderer.setRenderTarget(null);this.host.renderer.info.reset();this.host.renderer.render(this.scene,this.view.camera);
  return stationAt(p);
 }
 aim(x,y){return this.view.aim(x,y,this.host.canvas.getBoundingClientRect());}
 leave(release=false){
  this.active=false;
  if(!release||!this.scene)return;this.position={x:this.p.x,y:this.p.y};
  for(const fitted of Object.values(this.actor.fitted||{}))fitted.removeFromParent();
  for(const node of [this.actor.ring,this.actor.fill,...this.actor.health.children])node.material?.dispose();
  releaseNode(this.scene);this.scene=null;this.stations=null;this.stationsKey=null;this.decorKey=null;this.decor=null;this.focus=null;this.preview=null;
 }
}
