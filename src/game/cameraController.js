import * as THREE from 'three';
import {heading} from './viewBasis.js';
import {SIZE} from './config.js';
import {updateBuildingFade} from './buildingFade.js';
export const lenses={A:[65,30,49],B:[60,40,36],C:[50,50,28]};
const ground=new THREE.Plane(new THREE.Vector3(0,1,0),0);
export class CameraController{
 constructor(){
  this.camera=new THREE.PerspectiveCamera(40,1,.2,152);
  this.ray=new THREE.Raycaster();this.hit=new THREE.Vector3();this.ndc=new THREE.Vector2();
  this.target=new THREE.Vector3();this.offset=new THREE.Vector3();this.profile='B';this.lookAhead=true;
 }
 resize(w,h,touch){
  this.viewport=[w,h,touch];const aspect=w/h,[pitch,fov,base]=lenses[this.profile]||lenses.B;
  const distance=base*(touch?(w>=h?.81:1.16):1);
  const a=pitch*Math.PI/180;
  this.offset.set(distance*Math.cos(a)*Math.sin(heading),distance*Math.sin(a),distance*Math.cos(a)*Math.cos(heading));
  if(this.camera.isPerspectiveCamera){this.camera.aspect=aspect;this.camera.fov=fov;}
  else{const height=touch?Math.max(16.5/aspect,17.3):Math.max(28/aspect,19);Object.assign(this.camera,{left:-height*aspect/2,right:height*aspect/2,top:height/2,bottom:-height/2});this.offset.set(36,51,36);}
  this.camera.updateProjectionMatrix();
 }
 update(anchor,p,dt,t,shake){
  const lead=this.lookAhead&&(p.moving||p.kick>0)?1.15:0;
  const alpha=1-Math.exp(-9*dt);
  const x=THREE.MathUtils.clamp(p.x+Math.cos(p.angle)*lead,1,SIZE-1),z=THREE.MathUtils.clamp(p.y+Math.sin(p.angle)*lead,1,SIZE-1);
  if(this.layer!==p.layer){anchor.x=p.x;anchor.y=p.y;this.layer=p.layer;}
  anchor.x+=(x-anchor.x)*alpha;anchor.y+=(z-anchor.y)*alpha;
  const k=shake?((p.kick||0)*.48+(p.flash||0)*.4):0;
  const portrait=this.viewport[2]&&this.viewport[0]<this.viewport[1];
  const leadUp=portrait?1.1:0;
  this.target.set(anchor.x-leadUp+k*Math.sin(t*130),.55,anchor.y-leadUp+k*Math.cos(t*97));
  this.camera.position.copy(this.target).add(this.offset);this.camera.lookAt(this.target);this.camera.updateMatrixWorld();
 }
 aim(x,y,rect){
  this.ndc.set((x-rect.left)/rect.width*2-1,1-(y-rect.top)/rect.height*2);
  this.ray.setFromCamera(this.ndc,this.camera);
  return this.ray.ray.intersectPlane(ground,this.hit)?{x:this.hit.x,y:this.hit.z}:null;
 }
 occlusion(building,player,room,dt){
  if(building.roof)building.roof.visible=room?.uid!==building.b.uid;
  if(building.obj.visible)updateBuildingFade(building,player,this.camera,dt);
 }
}
