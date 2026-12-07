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
  this.host=host;
  if(!this.scene){
   this.scene=new T.Scene();this.scene.background=new T.Color(0x17232a);
   this.scene.add(new T.HemisphereLight(0xc4d7e1,0xa28867,1.9));
   const sun=new T.DirectionalLight(0xffcc95,2.4);sun.position.set(-5,26,12);this.scene.add(sun);
   this.scene.add(shell());this.view=new CameraController();this.view.lookAhead=false;this.view.profile='B';
   this.p={...this.position,hp:100,angle:-1,layer:'base'};this.anchor={...this.position};this.actor=makeActor(this.p,true);this.scene.add(this.actor.model);
  }
  this.p.outfit=save.plan;this.updateStations(save);this.active=true;this.size='';this.t=0;return true;
 }
 updateStations(s){
  const key=JSON.stringify(s.levels);if(this.stationsKey===key)return;this.stationsKey=key;
  if(this.stations)releaseNode(this.stations);this.stations=new T.Group();
  for(const bay of bays)this.stations.add(stationModel(bay,s.levels[bay.id]||1));this.scene.add(this.stations);
 }
 step(input,dt){
  const p=this.p,d=groundMotion(input.x,input.y),speed=4.6/Math.max(1,Math.hypot(d.x,d.y));
  const x=p.x+d.x*speed*dt,y=p.y+d.y*speed*dt;
  if(walkable(x,p.y,this.obstacles))p.x=x;if(walkable(p.x,y,this.obstacles))p.y=y;
  p.moving=Boolean(d.x||d.y);if(input.aim)p.angle=Math.atan2(input.aim.y-p.y,input.aim.x-p.x);else if(p.moving)p.angle=Math.atan2(d.y,d.x);
  this.t+=dt;
  const {w,h,mobile}=this.host,size=[w,h,this.overview].join('/');
  if(this.size!==size){this.view.resize(w,h,mobile);this.view.offset.multiplyScalar(this.overview?(w<h?2.75:1.66):.76);this.size=size;}
  this.view.update(this.anchor,this.overview?{...p,x:16,y:12}:p,dt,this.t,false);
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
  releaseNode(this.scene);this.scene=null;this.stations=null;this.stationsKey=null;
 }
}
