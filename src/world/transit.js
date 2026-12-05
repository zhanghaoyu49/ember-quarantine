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
export function inTransit(x,y,r=.45){
 if(platforms.some(p=>x>=p.x+r&&y>=p.y+r&&x<=p.x+p.w-r&&y<=p.y+p.d-r))return true;
 return track.slice(1).some(([bx,by],i)=>{
  const [ax,ay]=track[i],dx=bx-ax,dy=by-ay,t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy)));
  return Math.hypot(x-ax-dx*t,y-ay-dy*t)<=2.8-r;
 });
}
