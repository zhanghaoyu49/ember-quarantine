import {crossings} from './quay.js';

// Fixed ground features, in world metres. Only flush surfaces belong here.
// Vehicle routes, building solids and enterable wall breaks remain authoritative.
export const precincts=[
 // south
 ['concrete',12,209.5,25,6],['floor',13,221,24,7.8],['gravel',12,229.8,24,4],
 ['soil',16,191.9,14,3.7],['concrete',16,174,13,4],['soil',32,157,5,14],
 // market
 ['tile',73,193.3,38,5],['concrete',75,202,33,5.6],
 ['tile',109,195,26,8],['tile',133,179,23,6],['tile',97,165,34,14],
 ['concrete',116,221,27,5],['soil',78,221,22,4],['gravel',76,152,15,5],
 // homes
 ['tile',186.8,157,13,18],['soil',187,160,3.4,11],['soil',196,158,4,12],
 ['concrete',191,189,14,6],['soil',181,189,9,8],['gravel',212,179,5,7],
 ['tile',226,202,17,6],['soil',226,188,12,9],['soil',210,215,12,10],
 // medical
 ['concrete',20,93,27,9],['tile',18,69,30,6.9],['concrete',44.9,77,23.2,11],
 ['soil',24,101,17,2],['soil',49,84.8,16,2.4],['tile',49,100,17.8,2.4],
 ['concrete',3,104,14,6],['soil',32,27,20,10],
 // metro
 ['tile',110,67.5,28.5,18],['floor',92,69,17,18],
 ['concrete',92,93,10,9],['soil',127,77,9,6],['soil',111,72,4,8],
 ['gravel',153,90,10,16],['concrete',120,101,30,4],
 // freight
 ['floor',162,52,15.5,13],['floor',179,71,28,12],['concrete',216,87,32,5.8],
 ['floor',227,58,24,12.8],['gravel',167,64.8,85,5.1],['floor',197,9,20,19],
 ['concrete',218,3,28,6],['floor',226,23,16,11],
];
export const walks=[
 // south
 [1.25,[[30.5,241],[30.5,243.5],[19.5,243.5],[19.5,233.3],[25,233.3],[25,227]]],
 [1.8,[[21.5,174],[21.5,176],[12,176]]],
 [2,[[13,212],[24,212],[28.5,209]]],
 // market
 [2,[[70,196.5],[104.8,196.5],[114,197],[121,197],[121,201]]],
 [2,[[121,210],[121,223],[132,223],[137,222],[149,222]]],
 [1.7,[[89,144],[89,154],[84,159]]],
 [1.7,[[107,173],[117,170],[128,170],[128,181]]],
 [1.6,[[146,195],[146,199],[137,199]]],
 [2,[[137,180.7],[158.5,180.7]]],
 // homes
 [1.7,[[194.5,176.9],[194.5,167.45],[192,167.45],[192,158]]],
 [1.55,[[198,193],[191,193],[189,196],[174,196]]],
 [1.8,[[217,195],[217,200]]],
 [1.6,[[235,190],[235,204],[246,204]]],
 [1.6,[[191,231],[191,236.5],[215,236.5],[215,231]]],
 [1.5,[[164,229],[164,233.5]]],
 // medical
 [1.85,[[8,32],[8,37],[16,37],[16,43]]],
 [2,[[33.5,93],[33.5,95],[21,95],[21,74],[25,73],[16,70]]],
 [1.7,[[44,84.6],[49,84.6],[49,78.6],[65,78.6],[71,78.6]]],
 [1.6,[[58,100],[58,102],[46.9,102]]],
 [2,[[8,110],[8,117]]],
 // metro
 [3,[[119.5,67],[119.5,75],[117,78],[117,83]]],
 [2,[[101,75],[117,75],[140,75]]],
 [2.2,[[120.5,100],[120.5,102.5],[105,102.5]]],
 [2,[[105,105],[98,105],[96,110],[81,110]]],
 // freight
 [1.9,[[202.5,70],[202.5,73],[207,73],[207,78]]],
 [1.6,[[243,60],[243,62],[231,62]]],
 [1.65,[[166,45],[166,37]]],
 [1.8,[[184,97.65],[181.8,97.65],[181.8,103]]],
];
const palette={concrete:'#8c8c80',tile:'#9b9284',floor:'#787d78',soil:'#556852',gravel:'#827866',asphalt:'#505a59'};
export function line(c,p,width,color){
 c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
 c.lineWidth=width;c.strokeStyle=color;c.stroke();
}
export function realm(c,detail,mask){
 c.save();
 for(const [kind,x,y,w,d] of precincts){
  c.fillStyle=mask?mask(kind):palette[kind];c.fillRect(x,y,w,d);
  if(mask||!detail)continue;
  c.strokeStyle='#292f304f';c.lineWidth=.11;c.strokeRect(x,y,w,d);
  const size={concrete:2.5,tile:1.3,floor:4}[kind];
  if(size){
   for(let a=x+size;a<x+w;a+=size)line(c,[[a,y],[a,y+d]],.065,'#35393566');
   for(let b=y+size;b<y+d;b+=size)line(c,[[x,b],[x+w,b]],.06,'#35393566');
  }
 }
 c.lineJoin='round';
 for(const [width,p] of walks){
  if(!mask)line(c,p,width+.24,'#55574e');
  line(c,p,width,mask?mask('concrete'):'#a19e8d');
  if(detail&&!mask){
   c.setLineDash([.07,1.45]);line(c,p,width,'#58595188');c.setLineDash([]);
  }
 }
 c.restore();
}
const cream='#d1c599',amber='#d3a756';
export function loading(c,x,y,w,d){
 c.save();c.translate(x,y);c.strokeStyle=amber;c.lineWidth=.11;c.strokeRect(0,0,w,d);
 c.beginPath();c.rect(0,0,w,d);c.clip();
 for(let i=-d;i<w;i+=.8)line(c,[[i,0],[i+d,d]],.12,'#d3a756ba');
 c.restore();
}
export function arrow(c,x,y,angle,ink=cream){
 c.save();c.translate(x,y);c.rotate(angle);
 line(c,[[-1.25,0],[.86,0]],.22,ink);
 line(c,[[.19,-.51],[1,0],[.19,.51]],.22,ink);
 c.restore();
}
export function markings(c){
 c.save();
 // south
 loading(c,20.1,222.6,2,1.7);
 for(const x of [19,24,33])line(c,[[x,214],[x,210],[x+2.7,210],[x+2.7,214]],.12,cream);
 arrow(c,16,216.45,0);arrow(c,23,219.55,Math.PI);
 for(const x of [24.3,27.7])line(c,[[x,227.7],[x,230.7]],.14,amber);
 // market
 loading(c,96,202.6,6,1.5);
 for(const x of [84,93,102,119,128])line(c,[[x,197],[x,198]],.16,amber);
 line(c,[[118,202.8],[118,202.25],[124,202.25],[124,202.8]],.12,cream);
 // homes
 for(const x of [192,195,202])line(c,[[x,194],[x,190],[x+2.3,190],[x+2.3,194]],.09,cream);
 for(const z of [175.1,175.55])line(c,[[193.25,z],[196,z]],.11,cream);
  const teal='#8dc9b6';
 for(const x of [26,37]){
  line(c,[[x,96],[x,93.8],[x+4.6,93.8],[x+4.6,96]],.12,teal);
  line(c,[[x+1.6,94.8],[x+3,94.8]],.34,cream);
 // medical
 line(c,[[x+2.3,94.1],[x+2.3,95.5]],.34,cream);
 }
 arrow(c,27.8,98,0);arrow(c,40,98,0);arrow(c,46.9,91,-Math.PI/2);
 line(c,[[21,100.3],[44.5,100.3]],.16,teal);
 for(let i=0;i<5;i++)line(c,[[45.3,86+i*.39],[48.55,86+i*.39]],.2,cream);
 // metro
 line(c,[[119.5,69.4],[119.5,75],[117,78],[117,81.4]],.37,amber);
 line(c,[[109.4,75],[119.5,75]],.34,amber);
 for(const x of [113,126,132])line(c,[[x,68.6],[x,72]],.12,cream);
 for(const [x,y] of [[97.3,82],[100,96.5]])line(c,[[x-1.4,y+3.6],[x+1.4,y+3.6],[x+1.4,y-3.6],[x-1.4,y-3.6]],.13,amber);
 arrow(c,94,79,-Math.PI/2);arrow(c,107,79,Math.PI/2);
 for(let y=74.2;y<76;y+=.4)line(c,[[105.3,y],[108.7,y]],.23,cream);
 // freight
 for(const x of [179.5,185.5,191.5])line(c,[[x,74.5],[x,71.4],[x+4.8,71.4],[x+4.8,74.5]],.13,amber);
 loading(c,201.2,71.2,2.6,3.2);
 loading(c,229.7,87.55,3.6,1.2);
 for(const x of [221,240])arrow(c,x,89.65,0);
 for(const [x,w] of crossings){
  for(const z of [63.8,70.4])line(c,[[x-w/2,z],[x+w/2,z]],.22,amber);
 }
 c.restore();
}
