import * as THREE from 'three';

const probe=new THREE.Raycaster(),hits=[];
const bodySamples=[.25,.95,1.68];

// Sample the actual character-to-lens rays at feet, chest and head height.
export function prepareBuilding(obj){
  obj.updateWorldMatrix(true,true);
  const bounds=new THREE.Box3().setFromObject(obj);
  const meshes=[],surfaces=[],parts=obj.children.filter(n=>n.userData.independentWall).map(n=>prepareBuilding(n));
  const roof=obj.getObjectByName("cutawayRoof");
  obj.traverse(node=>{
    if(node.userData.keepVisible||node.parent?.userData.independentWall&&node.parent!==obj)return;
    if(node.isMesh)meshes.push(node);
    if(node.isMesh||node.isSprite)surfaces.push({node,original:node.material});
  });
  return {obj,roof,sills:roof&&obj.getObjectByName('closedThresholds'),stock:roof&&obj.getObjectByName("shelteredStock"),parts,bounds,meshes,withoutRoof:meshes.filter(n=>n.parent!==roof),surfaces,opacity:1,variants:null};
}

export function updateBuildingFade(building,player,camera,dt,secondary=null){
  const {bounds,meshes,surfaces,obj}=building;
  for(const part of building.parts)updateBuildingFade(part,player,camera,dt,secondary);
  let blocked=false;
  for(let i=0;obj.visible&&!blocked&&i<(secondary?2:1);i++){
    const point=i?secondary:player;
    for(const y of bodySamples){
      probe.ray.origin.set(point.x,y,point.y);
      if(camera.isPerspectiveCamera){probe.ray.direction.subVectors(camera.position,probe.ray.origin);probe.far=probe.ray.direction.length();probe.ray.direction.normalize();}
      else if(camera.isCamera){camera.getWorldDirection(probe.ray.direction).negate();probe.far=Infinity;}
      else{probe.ray.direction.copy(camera);probe.far=Infinity;}
      if(!probe.ray.intersectsBox(bounds))continue;
      hits.length=0;
      probe.intersectObjects(building.roof&&!building.roof.visible?building.withoutRoof:meshes,false,hits);
      if(hits.length){blocked=true;break;}
    }
  }
  const opacity=obj.userData.fadeOpacity ?? (obj.userData.independentWall ? .48 : building.b?.interior ? .42 : .18);
  const target=blocked?opacity:1;
  // Opt-in only for static racks recessed behind a sealed roof. Restore them
  // before the first translucent frame. This never touches loot or enemies.
  if(building.stock)building.stock.visible=!building.roof.visible||blocked||building.opacity<1;
  if(building.sills)building.sills.visible=!building.stock.visible;
  if(building.opacity===target)return;
  const step=dt*5;
  building.opacity+=THREE.MathUtils.clamp(target-building.opacity,-step,step);
  if(Math.abs(target-building.opacity)<.001)building.opacity=target;
  if(!building.variants){
    building.variants=new Map();
    for(const {original} of surfaces){
      if(building.variants.has(original))continue;
      const faded=original.clone();faded.transparent=true;faded.depthWrite=false;
      building.variants.set(original,faded);
    }
  }
  for(const [original,faded] of building.variants)faded.opacity=original.opacity*building.opacity;
  for(const {node,original} of surfaces)
    node.material=building.opacity===1?original:building.variants.get(original);
}
