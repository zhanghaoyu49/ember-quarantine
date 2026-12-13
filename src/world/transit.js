export const metroLayer='platform';
export const layerOf=o=>o.layer||'street';
export const stairs=[
 {id:'market-steps',x:89,y:144,name:'夜市地下通道'},
 {id:'signal-steps',x:117,y:83,name:'中央信号站出入口'},
 {id:'depot-steps',x:166,y:45,name:'货场维修梯'}
];
export const track=[[89,148],[89,100],[117,100],[117,87],[117,45],[173,45]];
export const platforms=[
 {x:96,y:70,w:12,d:11},{x:106,y:73,w:12,d:4.5},
 {x:82,y:139,w:14,d:12},{x:110,y:82,w:14,d:12},{x:161,y:39,w:16,d:12}
];
// A small service curb doubles as a handrail footing on both floors.
// The depot stair is turned 90 degrees to keep the east-west through line clear.
const railBeds=below=>stairs.flatMap(s=>[-1,1].map(side=>{
 const turn=below&&s.id==='depot-steps';
 return ['handrail',s.x+(turn?0:side*1.78),s.y+(turn?side*1.78:0),turn?2.55:.16,turn ? .16 : 2.55];
}));
export const stairRails=railBeds(false),lowerRails=railBeds(true);
export const plantSites=[
 ['fan',148.2,42.85,3.81,1.08],['switchgear',137,42.85,4.32,1.05],
 ['fan',114.84,62.57,1.1,3.52],['tools',114.93,55.7,1.04,2.46],
 ['switchgear',87,124,1.16,3.95],['tools',90.85,113,1.11,2.28],
 ['relay',111.46,89.1,1.68,3.68],['barrier',111.7,85.92,3.4,.19],
 ['barrier',105.31,79,3.92,.18],['tools',106.96,71.41,1.05,1.84],
 ['closet',82.81,142.26,1.18,3.91],['fan',174.82,40.44,3.82,1.18],
 ['switchgear',161.91,41.21,1.08,3.22],['barrier',172.23,49.96,4.82,.18],
 ['column',94.82,140.3,.75,.75],['column',94.82,149.62,.75,.75]
];
export const undergroundObstacles=[
 ...[...plantSites,...lowerRails].map(([kind,x,y,w,d])=>({kind,x:x-w/2,y:y-d/2,w,d,material:'metal'})),
 ...[81,86,91].map(y=>({x:123.26,y:y-.24,w:.48,d:.48})),
 ...[0,1,2,3].map(n=>({x:98.6+n*1.22-.525,y:71.1,w:1.05,d:.88})),
 {x:100.275,y:78.66,w:1.45,d:.68}
];
const segments=track.slice(1).map(([bx,by],i)=>{
 const [x,y]=track[i],dx=bx-x,dy=by-y;
 return {x,y,dx,dy,inverse:1/(dx*dx+dy*dy)};
});
export function inTransit(x,y,r=.45){
 for(const p of platforms)if(x>=p.x+r&&y>=p.y+r&&x<=p.x+p.w-r&&y<=p.y+p.d-r)return true;
 const radius=2.8-r;if(radius<0)return false;
 for(const s of segments){
  const px=x-s.x,py=y-s.y,t=Math.max(0,Math.min(1,(px*s.dx+py*s.dy)*s.inverse));
  const dx=px-s.dx*t,dy=py-s.dy*t;
  if(dx*dx+dy*dy<=radius*radius)return true;
 }
 return false;
}
