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
export const undergroundObstacles=[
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
