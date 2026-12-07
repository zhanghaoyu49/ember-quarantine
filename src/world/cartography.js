import {channel,bridges,riverY,roads,places,districts,viaduct,cordon} from './geography.js';
export function trace(c,points){
 c.beginPath();for(const [i,[x,y]] of points.entries())i?c.lineTo(x,y):c.moveTo(x,y);
}
function stroke(c,points,width,color){trace(c,points);c.strokeStyle=color;c.lineWidth=width;c.stroke();}
export const paving={park:'#49584e',parking:'#50595a',plaza:'#737b77',yard:'#67675e',works:'#6c675a',court:'#696c62',market:'#70665e',camp:'#62695b'};
const roadSegments=roads.flatMap(([width,points],road)=>points.slice(1).map((b,i)=>({road,width,a:points[i],b})));
function distanceToSegment(x,y,{a,b}){
 const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1)));
 return Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy);
}
// Keep lane paint out of cross streets and use one continuous carriageway at junctions.
function laneMarks(c){
 for(const [road,[width,points]] of roads.entries()){
  if(width<5.5)continue;
  let distance=0,next=2;
  for(let i=1;i<points.length;i++){
   const [x,y]=points[i-1],[u,v]=points[i],len=Math.hypot(u-x,v-y);
   if(!len)continue;
   while(next+1.5<=distance+len){
    const t=(next-distance)/len,s=t+1.5/len,m=(t+s)/2,mx=x+(u-x)*m,my=y+(v-y)*m;
    if(t>=0&&!roadSegments.some(q=>q.road!==road&&distanceToSegment(mx,my,q)<q.width/2+1.2)){
     stroke(c,[[x+(u-x)*t,y+(v-y)*t],[x+(u-x)*s,y+(v-y)*s]],.115,'#a6a58b');
    }
    next+=4;
   }
   distance+=len;
   if(next<distance)next=distance+1.2;
  }
 }
}
export function paintGround(c,detail=false){
 c.save();c.lineJoin='round';c.lineCap='butt';
 for(const [kind,x,y,w,d] of places){
  c.fillStyle=paving[kind];c.fillRect(x,y,w,d);
  if(detail&&kind!=='park'&&kind!=='camp'){
   c.save();c.beginPath();c.rect(x,y,w,d);c.clip();
   const base=kind==='plaza'?2.8:kind==='yard'||kind==='works'?5.5:3.6;
   for(let z=y;z<y+d;z+=base){
    stroke(c,[[x,z],[x+w,z]],.055,'#39464338');
    for(let u=x+(Math.round((z-y)/base)%2)*base;u<x+w;u+=base*2)stroke(c,[[u,z],[u,z+base]],.055,'#39464338');
   }c.restore();
  }
  if(detail&&kind==='parking'){
   for(let px=x+1;px<x+w-2;px+=2.6)stroke(c,[[px,y+1],[px,y+5],[px+2.5,y+5]],.1,'#939d92');
  }else if(detail&&kind==='park'){
   stroke(c,[[x,y+d*.75],[x+w*.45,y+d*.45],[x+w,y+d*.55]],1.4,'#868477');
  }
 }
 // Draw every shoulder first, then every carriageway: no curbs across intersections.
 for(const [width,points] of roads)stroke(c,points,width+(width>=5?.9:.42),'#747d77');
 for(const [width,points] of roads)stroke(c,points,width,'#414c50');
 if(detail)laneMarks(c);
 const bank=offset=>channel.map(([x,y])=>[x,y+offset]);
 const strip=(a,b,color)=>{trace(c,[...bank(a),...bank(b).reverse()]);c.closePath();c.fillStyle=color;c.fill();};
 strip(-7,7,'#64746f');strip(-5,5,'#264e5b');
 if(detail){
  for(let x=.3;x<252;x+=.51){
   const y=riverY(x),t=Math.sin(x*29.4);
   for(let band=-3;band<=3;band++){
    const wave=Math.sin(x*.39+band*3.2),z=y+band*1.25+wave*.28;
    const glint=.22+.48*(1+Math.cos(x*1.6+band*1.9));
    stroke(c,[[x,z],[x+glint,z+.07*wave]],.065,band%2?'#3b6770':'#345c69');
   }
   stroke(c,[[x,y+t*3],[x+.3+Math.abs(t)*.7,y+t*3-.04]],.12,'#53818a');
   if(Math.round(x*2)%5===0){stroke(c,[[x,y-6.7],[x,y-5.1]],.08,'#434f51');stroke(c,[[x,y+5.1],[x,y+6.7]],.08,'#434f51');}
  }
 }
 for(const b of bridges){
  const y=riverY(b.x);c.fillStyle='#9d9781';c.fillRect(b.x-b.width/2,y-10,b.width,20);
  c.fillStyle='#535e60';c.fillRect(b.x-b.width/2+.27,y-10,b.width-.54,20);
  if(detail){
   for(const z of [-9.4,-8.9,8.9,9.4])stroke(c,[[b.x-b.width/2+.3,y+z],[b.x+b.width/2-.3,y+z]],.15,'#323e44');
   for(let z=-8;z<9;z+=3.6)stroke(c,[[b.x,y+z],[b.x,y+z+1.4]],.12,'#c4af80');
   for(const side of [-1,1]){const u=b.x+side*(b.width/2-.55);stroke(c,[[u,y-10],[u,y+10]],.18,'#b5a385');}
  }
 }
 if(!detail){stroke(c,viaduct,2,'#a49b78');c.fillStyle='#c39467';for(const r of cordon)c.fillRect(r.x,r.y,r.w,r.d);}
 c.restore();
}
export function districtBase(c,color){
 for(const [id,d] of Object.entries(districts)){trace(c,d.outline);c.closePath();c.fillStyle=color(id);c.fill();}
}
