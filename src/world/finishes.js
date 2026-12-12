import * as THREE from 'three';
import catalog from './materials.json' with {type:'json'};

// Albedo reference, perceptual roughness, raw metal, tile width (m), relief (m).
export const surfaces=catalog;
const textures=new Map(),materials=new Map();
let tier='low';
function texture(name,physical=false){
 if(textures.has(name))return textures.get(name);
 const map=new THREE.TextureLoader().load((import.meta.env?.BASE_URL??'/')+'art/pbr/'+name);
 if(!physical)map.colorSpace=THREE.SRGBColorSpace;
 map.wrapS=map.wrapT=THREE.RepeatWrapping;
 map.anisotropy=physical?1:2;
 textures.set(name,map);
 return map;
}
function configure(key,m){
 const city=key==='city';
 const [,rough,metal,,relief]=city?['',.71,0,252,.022]:catalog[key];
 const variableMetal=['steel','paint','roof','rust'].includes(key);
 const channels=tier==='low'?null:texture(key+'-hrm.webp',true);
 // Three reads R for displacement slope, G for roughness and B for metallic coverage.
 m.roughnessMap=channels;m.roughness=channels?1:rough;
 m.metalnessMap=variableMetal?channels:null;
 m.metalness=m.metalnessMap?1:metal*(key==='rust' ? .52 : 1);
 m.bumpMap=relief&&tier==='high'?channels:null;m.bumpScale=relief;
 m.needsUpdate=true;
}
export function materialQuality(quality){
 if(tier===quality)return;
 tier=quality;
 for(const [key,m] of materials)configure(key,m);
}
export function finish(kind){
 if(materials.has(kind))return materials.get(kind);
 const m=new THREE.MeshStandardMaterial({map:texture(kind+'.webp')});
 m.userData.metres=kind==='city'?252:catalog[kind][3];
 configure(kind,m);materials.set(kind,m);
 return m;
}

let baked;
export function pavement(quality){
 if(quality!=='low')return finish('city');
 // Static ambient occlusion and wet highlights are in the plate on all tiers.
 return baked??=new THREE.MeshLambertMaterial({map:texture('city.webp')});
}
