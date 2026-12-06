import test from 'node:test';
import assert from 'node:assert/strict';
import {Vector3} from 'three';
import {CameraController} from '../src/game/cameraController.js';
import {groundMotion} from '../src/game/viewBasis.js';
test('perspective ground rays, movement axes and player framing across viewports',()=>{
 for(const [width,height,touch] of [[1280,800,false],[844,390,true],[390,844,true]])for(const lens of ['A','B','C']){
  const v=new CameraController();v.profile=lens;v.resize(width,height,touch);
  const p={x:33,y:86,angle:1,layer:'street'};v.update({...p},p,.05,0,false);
  const rect={left:17,top:31,width,height};
  for(const [x,z] of [[33,86],[38,82],[29,90]]){
   const q=new Vector3(x,0,z).project(v.camera);
   const back=v.aim(rect.left+(q.x+1)*width/2,rect.top+(1-q.y)*height/2,rect);
   assert(Math.hypot(back.x-x,back.y-z)<1e-8);
  }
  const base=new Vector3(p.x,0,p.y).project(v.camera);
  assert(Math.abs(base.x)<.1&&Math.abs(base.y)<.2);
  for(const [x,y] of [[1,0],[0,-1]]){const d=groundMotion(x,y),screen=new Vector3(p.x+d.x,0,p.y+d.y).project(v.camera);
   assert(x?screen.x>base.x:screen.y>base.y);}
 }
});
