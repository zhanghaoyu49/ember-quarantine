import {stalls} from './marketFrontage.js';
import {lampVerge} from './streetscape.js';
import {regions} from './districts.js';
import {parcels,forms,scaleOf} from './parcels.js';
const landmarkSites=new Set(['south-triage','market-inn','metro-concourse','medical-emergency','homes-mulberry','freight-bonded']);
export const buildings=[],searchPoints=[],props=[],encounters=[];
function supply(id,region,x,y,kind,extra={}){
 searchPoints.push({id,region,x,y,kind,table:kind,key:null,chance:1,alternates:[],fixed:[],...extra});
}
for(const [region,sites] of Object.entries(parcels)){
 const district=regions[region];
 for(const [index,[name,sign,x,y,w,d,h,style,form='block',room,frontage]] of sites.entries()){
  const uid=region+'-'+name;
  for(const [wing,[dx,dy,bw,bd]] of forms[form](w,d,frontage).entries()){
   buildings.push({uid:wing?uid+'-'+wing:uid,id:buildings.length,region,site:uid,x:x+dx,y:y+dy,w:bw,d:bd,h:h*(wing?.82:1),
    scale:scaleOf(w,d),grade:landmarkSites.has(uid)?'S':room?'A':'B',form,style,interior:name==='inn'&&region==='market'&&!wing?'lobby':['hall','ward','shed'].includes(room)?room:null,
    recess:room==='room'||room==='vault'?Math.min(6.5,bd-3):0,
    sign,c:district.color,kind:index%3});
  }
  const interior=['hall','ward','shed'].includes(room);
  const kind=room==='vault'?'vault':index===1&&!room?'loose':district.kinds[index%3];
  supply(uid+'-supply',region,x+w*.5,y+(interior?d*.55:room?d-2:d+1.7),kind,{
   room:room?uid:null,key:room==='vault'?(region==='metro'?'card':'key'):null,
   alternates:room?[]:[{x:x+w*.5+1.2,y:y+d+1.7}]
  });
  if(interior)for(const [tag,u,v,k] of [['east',.8,.75,district.kinds[0]],['west',.15,.25,district.kinds[1]]])
   supply(uid+'-'+tag,region,x+w*u,y+d*v,k,{room:uid});
  props.push([x+w+.8,y+d+1.5,'lamp']);
 }
}
const outdoor={
 south:[[14,219],[29,177],[54,193],[12,151]],
 market:[[106,170],[113,181],[84,169],[143,205],[150,226]],
 homes:[[204,196],[220,223],[235,171],[181,234],[217,143]],
 medical:[[32,43],[50,79],[15,55],[61,103]],
 metro:[[112,79],[119,33],[147,85],[106,96],[143,7]],
 freight:[[203,28],[229,67],[201,92],[236,32],[164,72]]
};
for(const [region,sites] of Object.entries(outdoor))for(const [i,[x,y]] of sites.entries()){
 supply(region+'-field-'+i,region,x,y,i===0?'loose':regions[region].kinds[i%3]);
}
supply('triage-counter','south',6.2,243,'medical',{fixed:['wrap'],drawLimit:0});
supply('mechanics-locker','south',8,240,'tools',{fixed:['bolt','wire'],drawLimit:0});
for(const [id,x,y,kind] of [['platform-signal',115,86,'terminal'],['platform-locker',86,144,'locker'],['platform-relay',162.8,47.2,'tools'],['platform-control',100,75,'terminal']])
 supply(id,'metro',x,y,kind,{layer:'platform',fixed:kind==='terminal'?['relay']:[]});

// Reassign existing supplies to functional rooms without changing the loot budget.
for(const [id,room,type,u,v] of [
 ['market-inn-supply','market-inn','locker',.53,.53],
 ['market-field-4','market-grocer','locker',.8,.85],
 ['homes-field-0','homes-garage','tools',.76,.82],
 ['medical-emergency-west','medical-emergency','medical',.15,.35],
 ['metro-concourse-west','metro-concourse','terminal',.15,.14],
 ['freight-bonded-east','freight-bonded','military',.84,.74]
]){
 const box=searchPoints.find(p=>p.id===id),b=buildings.find(b=>b.uid===room);
 Object.assign(box,{room,kind:type,table:type,x:b.x+b.w*u,y:b.y+b.d*v,alternates:[]});
}
const patrols={
 south:[[30,211],[38,194],[52,172],[28,150]],
 market:[[79,159],[106,182],[113,196],[120,222],[144,206],[156,172],[134,146],[99,165],[137,226]],
 medical:[[27,42],[47,71],[15,91],[33.5,83],[65,40],[51,101],[75,73],[62,84],[18,38]],
 metro:[[94,83],[113,68],[117,92],[140,79],[120,31],[148,53],[110,91],[116.5,72],[139,18]],
 homes:[[180,180],[214,173],[206,204],[231,217],[208,234],[242,153],[187,230],[213,209],[193,137]],
 freight:[[186,36],[199,66],[196,103],[232,22],[218,37],[171,69],[203,83],[235,62],[198,10],[211,25],[227,91]]
};
// Retain old patrol IDs and roles. New posts use named locations at facilities,
// including the underground control room. A watch post stays near its home.
const originalScouts={south:4,market:7,homes:7,medical:6,metro:6,freight:6};
const posts={
 south:[['radio-yard',55,210,'light']],
 market:[['arcade',89,222,'light'],['inn-desk',122,207,'assault'],['silk-lane',85,195,'light'],['loading',128,242,'heavy'],['cinema',147,176,'assault']],
 homes:[['garage',199,187,'light'],['school',232,246,'assault'],['bakery',217,193,'light'],['well',220,210,'heavy']],
 medical:[['emergency',40,89,'assault'],['oxygen',73,41,'heavy'],['clinic',12,101,'light'],['isolation',10,30,'light'],['dispensary',75,19,'precision']],
 metro:[['ticket-hall',132,60,'assault'],['control',101,76,'light','platform'],['dispatch',132,34,'precision'],['switches',94,36,'heavy'],['exchange',120,98,'light']],
 freight:[['bonded-east',219,57,'heavy'],['bonded-west',185,47,'assault'],['cold-store',232,85,'assault'],['siding',247,16,'precision'],['weighbridge',166,105,'light'],['quay',202,91,'heavy']]
};
for(const [region,points] of Object.entries(patrols)){
 for(const [i,[x,y]] of points.entries()){
  const type=i<originalScouts[region]?'scout':'guard';
  const style=type==='guard'?(i%3===0?'assault':'heavy'):(region!=='south'&&i%4===3?'assault':'light');
  encounters.push({id:region+'-patrol-'+i,x,y,region,type,style,layer:region==='metro'&&(i===2||i===7)?'platform':undefined});
 }
 for(const [name,x,y,style,layer] of posts[region]){
  encounters.push({id:region+'-post-'+name,x,y,region,style,type:['heavy','precision'].includes(style)?'guard':'scout',duty:'watch',layer});
 }
}
encounters.push({id:'warden',region:'freight',type:'boss',x:225,y:23});
props.push([8,233,'gate'],[3.2,246,'truck'],[12.7,247,'watchtower'],[5.5,239,'lamp'],[13.5,243,'car'],[239,5,'gate']);
for(const [kind,points] of Object.entries({
 sandbags:[[15,232],[26,225],[31,212.5],[51.5,194],[22,178],[225,32]],
 truck:[[38,224],[27,162],[172,92],[234.5,31]],watchtower:[[44,220],[55,185]],
 marketstall:Object.values(stalls),
 container:[[200,12],[204,12],[200,18],[205,19],[213.5,20.5],[235,25],[232,81],[235,81],[238,81],[168,58],[172,58]],
 tree:[[16,147],[23,146],[39,145],[54,140],[61,137],[122,140],[130,141],[136.5,142.5],[145,145],[218,121],[228,120],[237,119],[186,192],[215,227],[36,35]],
 car:[[21,160],[25,160],[29,160],[52,75],[58,75],[64,75],[214.5,182.5],[231,230.5],[126,244],[132,244]],
 crane:[[205.5,7],[247,61.8]],barrier:[[16,222.2],[32,190],[185,99]],bus:[[97.3,82],[100,96.5]]
}))for(const [x,y] of points)props.push([x,y,kind]);


// Keep the post and its pooled point light on the same side of the curb.
for(const p of props){
 if(p[2]!=='lamp')continue;
 const verge=lampVerge(p[0],p[1],buildings);
 if(verge){p[0]=verge.x;p[1]=verge.y;}
}
