import * as T from 'three';
import {paintGround} from '../src/world/cartography.js';
import {interiorWalls,sideWalls} from '../src/world/access.js';

export function blockout(city){
  const scene=new T.Scene();scene.background=new T.Color(0x263135);
  const canvas=document.createElement('canvas');canvas.width=canvas.height=1024;const c=canvas.getContext('2d');c.scale(1024/252,1024/252);c.fillStyle='#6c746e';c.fillRect(0,0,252,252);paintGround(c,true);
  const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;
  const ground=new T.Mesh(new T.PlaneGeometry(252,252),new T.MeshBasicMaterial({map:tex}));ground.rotation.x=-Math.PI/2;ground.position.set(126,0,126);scene.add(ground);
  const geometry=new T.BoxGeometry(),material=new T.MeshLambertMaterial({color:0xe3e3d7});
  function block(r,h){const m=new T.Mesh(geometry,material);m.position.set(r.x+r.w/2,h/2,r.y+r.d/2);m.scale.set(r.w,h,r.d);scene.add(m);}
  for(const b of city.buildings){
   if(!b.interior)block({...b,d:b.d-b.recess},b.h);
   for(const w of b.interior?interiorWalls(b):b.recess?sideWalls(b):[])block(w,2);
  }
  for(const r of city.covers)block(r,1.5);
  scene.add(new T.HemisphereLight(0xfff7df,0x78949a,1.8));const light=new T.DirectionalLight(0xffdfab,2.3);light.position.set(-90,135,40);scene.add(light);
  const camera=new T.OrthographicCamera(-151,151,144,-144,1,900);camera.position.set(148,470,365);camera.lookAt(126,0,126);
  const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});renderer.setSize(1100,1050);renderer.render(scene,camera);
  const url=renderer.domElement.toDataURL();renderer.dispose();renderer.forceContextLoss();return url;
}
