// Metres, Y-up. These mount on an existing counter, roof, workbench or tunnel wall.
export const detailAssets=[
 {id:'market-canopy',model:'marquee',layer:'street',position:[102,2.35,168.8],scale:.83,near:23},
 {id:'cinema-board',model:'marquee',layer:'street',position:[144,3.1,179.2],scale:1.45,near:35},
 {id:'ward-gases',model:'oxygen',layer:'street',position:[33.5,1.78,78.12],scale:.88,near:26},
 {id:'service-exhaust',model:'ventilator',layer:'platform',position:[115.25,1.63,86.2],scale:.98,near:26},
 {id:'port-cable',model:'drum',layer:'street',position:[215,1.83,31],scale:1,near:30}
];
const models=new Map();
function load(name){
 if(!models.has(name)){
  const url=new URL('art/city/'+name+'.glb',document.baseURI).href;
  models.set(name,import('three/addons/loaders/GLTFLoader.js').then(({GLTFLoader})=>new GLTFLoader().loadAsync(url)).then(g=>g.scene));
 }
 return models.get(name);
}
export function detailDisplay(street,platform){
 const slots=detailAssets.map(asset=>({asset}));let last=null;
 return p=>{
  const layer=p.layer||'street';
  if(last?.layer===layer&&Math.hypot(last.x-p.x,last.y-p.y)<1.5)return;
  last={x:p.x,y:p.y,layer};
  for(const slot of slots){
   const a=slot.asset,[x,,z]=a.position;
   slot.visible=a.layer===layer&&Math.hypot(x-p.x,z-p.y)<a.near;
   if(slot.node){slot.node.visible=slot.visible;continue;}
   if(!slot.visible||slot.pending)continue;slot.pending=true;
   load(a.model).then(source=>{
    const n=source.clone();n.name=a.id;n.position.set(...a.position);n.scale.setScalar(a.scale);n.visible=slot.visible;
    (a.layer==='street'?street:platform).add(n);slot.node=n;
   }).catch(()=>{models.delete(a.model);slot.pending=false;});
  }
 };
}
