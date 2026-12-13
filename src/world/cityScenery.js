import {freightBuilding} from './freightBuildings.js';
import {areas,portArea,yardContainer} from './freightYard.js';
import {stationBuilding} from './stationKit.js';
import {courtyardAsset} from './courtyardKit.js';
import {districtSites} from './yardFixtures.js';
import {medicalBuilding} from './clinicKit.js';
import {homeBuilding} from './oldTownKit.js';
import {frontageBuilding,inspectionGate} from './frontageKit.js';
import {bondedWarehouse} from './bondedWarehouse.js';
import {buildingTrim,marketStand} from './landmarkKits.js';
import {fixtureArt} from './fixtureArt.js';
import {openHall,tentShell} from './riverArt.js';
import * as THREE from 'three';
import {CityStream} from './spatial.js';
import {regionalShell,furnishFacade,furnishRoom} from './districtArt.js';
import {landmarkBuilding,landmarkProp} from '../game/landmarks.js';
import {fitRoom} from '../raid/roomArt.js';
import {prepareBuilding} from '../game/buildingFade.js';
import {buildingAsset,propAsset} from '../game/art.js';
import {gateAsset,fitBarracks,fitTower,fitTransport} from '../game/checkpoint.js';

function releaseOwnedMap(texture){
 if(!texture)return;
 texture.dispose();
 // WebKit can retain the 2D backing store until GC, beyond the texture's GPU lifetime.
 if(texture.isCanvasTexture){texture.image.width=0;texture.image.height=0;}
}

export function releaseNode(root){
 root.removeFromParent();
 root.traverse(n=>{
  if(n.isSprite){if(n.material.map?.userData.ownedCanvas)releaseOwnedMap(n.material.map);n.material.dispose();}
  else if(n.isInstancedMesh)n.dispose();
  else {
   n.geometry?.dispose();
   if(n.userData.ownsMaterial)n.material.dispose();
   if(n.userData.ownsSignMaterial){releaseOwnedMap(n.material.map);n.material.dispose();}
  }
 });
}
function shell(b){
 if(b.uid==='metro-concourse')return {...prepareBuilding(stationBuilding(b)),b};
 if(b.region==='medical')return {...prepareBuilding(medicalBuilding(b)),b};
 if(b.region==='homes')return {...prepareBuilding(homeBuilding(b)),b};
 if(b.region==='market'||b.region==='south')return {...prepareBuilding(frontageBuilding(b)),b};
 if(b.uid==='freight-bonded')return {...prepareBuilding(bondedWarehouse(b)),b};
 if(b.region==='freight')return {...prepareBuilding(freightBuilding(b)),b};
 if(b.interior){const obj=openHall(b);obj.add(fixtureArt(b),buildingTrim(b));return {...prepareBuilding(obj),b};}
 const footprint=b.recess?{...b,d:b.d-b.recess}:b;
 const obj=b.style==='tent'?tentShell(footprint):regionalShell(footprint)||landmarkBuilding(footprint)||buildingAsset(footprint);
 if(b.style!=='tent')furnishFacade(obj,footprint);
 if(b.recess){fitRoom(obj,b);furnishRoom(obj,b);obj.add(fixtureArt(b));}
 if(b.style==='barracks')fitBarracks(obj,b);
 obj.add(buildingTrim(footprint));return {...prepareBuilding(obj),b};
}
function furniture(o){
 if(o.kind==='marketstall')return marketStand(o);
 const obj=o.kind==='gate'?gateAsset():landmarkProp(o)||propAsset(o);
 if(o.kind==='gate')obj.position.set(o.x,0,o.y);
 if(o.kind==='watchtower')fitTower(obj);
 if(o.kind==='truck')fitTransport(obj);
 return obj;
}
export function cityScenery(root,city){
 const fixture=propAsset({kind:'lamp',x:0,y:0}),matrix=new THREE.Matrix4();
 const local=districtSites.map(([kind,x,y,w,d])=>({kind,x,y,w,d,local:true}));
 return new CityStream([...city.buildings,...city.props,...local,...areas],records=>{
  const group=new THREE.Group(),buildings=[],lamps=[];
  let apron;
  for(const r of records){
   if(r.uid){const b=shell(r);group.add(b.obj);buildings.push(b);}
   else if(r.portArea){
    const obj=portArea(r);group.add(obj);
    if(r.id==='lift'){
     apron=obj.children.find(m=>m.material?.isMeshLambertMaterial);
     apron.userData.lit=apron.material;
    }
    if(obj.getObjectByName('cutawayRoof'))buildings.push({...prepareBuilding(obj),b:r});
   }else if(r.kind==='container'){
    const obj=yardContainer(r);group.add(obj);
    buildings.push({...prepareBuilding(obj),b:{x:r.x-1.075,y:r.y-1.85,w:2.15,d:3.7}});
   }else if(r.local){
    const obj=courtyardAsset(r);group.add(obj);
    buildings.push({...prepareBuilding(obj),b:{x:r.x-r.w/2,y:r.y-r.d/2,w:r.w,d:r.d}});
   }else if(r.kind==='gate'&&r.y===233){
    const obj=inspectionGate(r);group.add(obj);
    buildings.push({...prepareBuilding(obj),b:{x:r.x-3.2,y:r.y-1,w:6.4,d:2.4}});
   }else if(r.kind==='lamp')lamps.push(r);
   else group.add(furniture(r));
  }
  if(lamps.length)fixture.traverse(n=>{
   if(!n.isMesh)return;
   const cluster=new THREE.InstancedMesh(n.geometry,n.material,lamps.length);
   lamps.forEach((p,i)=>cluster.setMatrixAt(i,matrix.makeTranslation(p.x,0,p.y)));
   cluster.computeBoundingSphere();group.add(cluster);
  });
  root.add(group);return {group,buildings,apron};
 },({group,buildings})=>{
  for(const parent of buildings)for(const b of [parent,...parent.parts]){
   for(const {node,original} of b.surfaces)node.material=original;
   b.variants?.forEach(m=>m.dispose());
  }
  releaseNode(group);
 },16);
}
