import {realm} from '../src/world/publicRealm.js';
import {parcelGround} from '../src/world/parcelGround.js';
import {gutterSites} from '../src/world/streetscape.js';
import {paintGround} from '../src/world/cartography.js';
import {rng,SIZE} from '../src/game/config.js';
import {roads,places,bridges,riverY} from '../src/world/geography.js';
import {streetSection} from '../src/world/streetscape.js';
import {stalls} from '../src/world/marketFrontage.js';

export function paving(city){
  const c=document.createElement('canvas');c.width=c.height=3072;
  const ctx=c.getContext('2d'),s=c.width/SIZE,r=rng(243);
  ctx.scale(s,s);parcelGround(ctx,city);paintGround(ctx,true,city);
  for(const [i,drain] of gutterSites(city.buildings).entries()){
    if(i%6===0)continue;
    ctx.save();ctx.translate(drain.x,drain.y);ctx.rotate(drain.angle);
    ctx.fillStyle='#273b4482';ctx.beginPath();ctx.ellipse(-.35,0,.8+r()*.75,.12+r()*.18,0,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#aabcc248';ctx.fillRect(-.67,.1,.64,.055);ctx.restore();
  }
  for(const b of city.buildings){
    for(let n=0;n<6;n++){
      const x=b.x+(n<3?.22:b.w-.95)+r()*.66,z=b.y+b.d+r()*.58;
      ctx.fillStyle=n%2?'rgba(27,34,31,.22)':'rgba(166,158,117,.16)';
      ctx.fillRect(x,z,.13+r()*.45,.04+r()*.16);
    }
  }
  // A broad penumbra on the lee side and a much narrower contact at
  // the foundation. No second wall wash over this one in wear().
  for(const b of city.buildings){
    const depth=Math.min(3.1,.38*b.h);
    for(let k=9;k>0;k--){
      const distance=k/9,pad=.25+.49*distance;
      ctx.fillStyle='rgba(11,19,29,.037)';
      ctx.fillRect(b.x+depth*distance-pad,b.y-.42*depth*distance-pad,b.w+2*pad,b.d+2*pad);
      const rim=.085*k;
      ctx.fillStyle='rgba(12,20,23,.071)';
      ctx.fillRect(b.x-rim,b.y-rim,b.w+rim*2,b.d+rim*2);
    }
  }
  for(const {x,y,w,d} of city.covers){
    for(let k=7;k>0;k--){
      const pad=.073*k;
      ctx.fillStyle='rgba(7,14,19,.125)';
      ctx.fillRect(x-.72*pad,y-1.31*pad,w+2.24*pad,d+2*pad);
    }
  }
  for(let i=0;i<1450;i++){
    const x=r()*15,z=231+r()*21;
    ctx.fillStyle=i%4?'rgba(19,27,33,.18)':'rgba(215,210,184,.2)';
    ctx.fillRect(x,z,.023+r()*.16,.022+r()*.055);
  }
  ctx.fillStyle='rgba(200,167,104,.7)';
  ctx.save();ctx.translate(0,168);
  for(let z=64;z<84;z+=1.5)for(const x of [4.3,11.8])ctx.fillRect(x,z,.11,.96);
  ctx.save();ctx.translate(5.2,80);ctx.fillStyle='rgba(223,206,152,.72)';
  ctx.font='bold 1.1px sans-serif';ctx.fillText('SOUTH  /  07',0,0);ctx.restore();
  for(let i=0;i<186;i++){
    const x=r()*15,z=63+r()*21;
    ctx.fillStyle=i%3?'rgba(18,22,25,.32)':'rgba(201,170,127,.48)';
    ctx.fillRect(x,z,.025+r()*.12,.025+r()*.09);
  }
  for(let z=64;z<83;z+=.19)for(const x of [3,4.38]){ctx.fillStyle='rgba(20,27,29,.4)';ctx.fillRect(x,z,.22,.08);}
  for(const z of [65.3,74,80.4])for(let k=0;k<8;k++){ctx.fillStyle='#35434a';ctx.fillRect(12.8+k*.12,z,.07,.44);}
  ctx.restore();
  return c;
}

const classes=['soil','gravel','concrete','floor','asphalt','wet','tile'];
const scale=3072/SIZE;
function field(){
 const c=document.createElement('canvas');c.width=c.height=3072;
 const g=c.getContext('2d',{willReadFrequently:true});g.scale(scale,scale);return g;
}
function path(g,points,width,ink){
 g.strokeStyle=ink;g.lineJoin='round';g.lineWidth=width;g.beginPath();
 points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();
}
function mask(city){
 const g=field(),index=k=>'rgb('+classes.indexOf(k)*36+',0,0)';
 g.fillStyle=index('gravel');g.fillRect(0,0,SIZE,SIZE);
 for(const b of city.buildings){
  g.fillStyle=index('concrete');g.fillRect(b.x-1.6,b.y-1.3,b.w+3.2,b.d+3.6);
 }
 const type={park:'soil',camp:'gravel',works:'gravel',yard:'floor',market:'tile',parking:'asphalt'};
 for(const [k,x,y,w,d] of places){
  g.fillStyle=index(type[k]||'concrete');g.fillRect(x,y,w,d);
 }
 realm(g,false,index);
 for(const [w,p] of roads)path(g,p,w+2*streetSection(w).walk,index('concrete'));
 for(const [w,p] of roads)path(g,p,w,index('asphalt'));
 for(const {x,width} of bridges){
  g.fillStyle=index('asphalt');g.fillRect(x-width/2,riverY(x)-10,width,20);
 }
 for(const o of gutterSites(city.buildings)){
  g.save();g.translate(o.x,o.y);g.rotate(o.angle);g.fillStyle=index('wet');
  g.beginPath();g.ellipse(-.45,0,1.23,.34,0,0,Math.PI*2);g.fill();g.restore();
 }
 return g.getImageData(0,0,3072,3072).data;
}

function wash(g,x,y,w,d,ink){
 g.save();g.translate(x,y);g.scale(w,d);
 const fade=g.createRadialGradient(0,0,.12,0,0,1);
 fade.addColorStop(0,ink);fade.addColorStop(1,'transparent');
 g.fillStyle=fade;g.fillRect(-1,-1,2,2);g.restore();
}
function wear(g,city){
 const r=rng(190);
 // Hard braking near intersections leaves parallel, broken wheel tracks.
 for(const [width,points] of roads){
  for(let i=1;i<points.length;i++){
   const [x,y]=points[i-1],[u,v]=points[i],length=Math.hypot(u-x,v-y);
   if(length<5)continue;
   g.save();g.translate(x,y);g.rotate(Math.atan2(v-y,u-x));
   g.beginPath();g.rect(1,-width/2+.18,length-2,width-.36);g.clip();
   if(width>=4){
    for(const side of [-1,1])for(const offset of [-.72,.72]){
     const z=side*width*.24+offset;
     for(let j=0;j<2;j++){
      const start=length*.34+r()*.2*length;
      path(g,[[start,z-.06],[length*.62,z],[length-1.45,z+.09]],.08+r()*.15,'#161e211b');
     }
    }
   }
   if(length>12&&i%3!==0){
    const q=length*(.25+r()*.34),s=width*.22*(i%2?1:-1);
    g.fillStyle='#19242866';g.fillRect(q,s-.63,2.65,1.26);
    g.fillStyle='#7c847857';g.fillRect(q+.08,s-.56,2.51,1.13);
    path(g,[[q,s],[q-.36,s-.25],[q-.6,s-.21],[q-1,s-.6],[q-1.26,s-1.4]],.065,'#161f21c0');
    path(g,[[q-.6,s-.21],[q-.82,s+.45],[q-1.35,s+.86]],.047,'#1a2025ce');
   }
   g.restore();
  }
 }
 // Slab patchwork and tactile paving stop at the central station stairs.
 for(const x of [115.28,118.54]){
  g.fillStyle='#cbb568b3';g.fillRect(x,81.9,.31,2.6);
  g.fillStyle='#544532bf';
  for(let y=82;y<84.5;y+=.27)g.fillRect(x+.035,y,.24,.065);
 }
 for(const b of city.buildings){
  const edge=b.y+b.d;
  if(!b.recess&&!b.interior)continue;
  wash(g,b.x+b.w/2,edge+.85,3,1.8,b.region==='medical'?'#e2f1ff47':'#fdaa5534');
 }
 for(const o of city.props){
  if(o.kind==='lamp'){
   wash(g,o.x+.55,o.y,3.6,3.1,'#ffd19020');
   wash(g,o.x+.45,o.y-.9,.32,2.6,'#ffd48737');
  }else if(o.kind==='tree'){
   wash(g,o.x+.57,o.y-.22,2.24,1.63,'#13211ed5');
   wash(g,o.x,o.y,.64,.57,'#090f15ed');
  }
  else if(o.kind==='marketstall')wash(g,o.x,o.y,1.9,1.45,'#140e0aa6');
 }
 for(const [name,[x,y]] of Object.entries(stalls)){
  const tint=['cloth','lantern','news'].includes(name)?'#eba25a5e':'#62d7c449';
  wash(g,x,y+1,2.8,2.2,tint);
  wash(g,x-.24,y+1.75,.57,2.5,tint);
 }
 for(const {x,y,angle} of gutterSites(city.buildings)){
  g.save();g.translate(x,y);g.rotate(angle);
  for(let n=0;n<8;n++){
   const start=-.95-r()*.42;
   path(g,[[start,0],[start+r()*.37,r()*.31-.16]],.064,n%2?'#828351':'#535b39');
  }
  g.restore();
 }
}

// Dithered multi-scale grading is baked once. Road paint, room entries and
// crossing geometry come from the same functions as the in-game atlas.
export async function bake(city){
 const g=paving(city).getContext('2d'),kinds=mask(city),p=field(),r=rng(411);
 wear(g,city);
 const load=async name=>{
  const img=new Image();img.src='/art/pbr/'+name+'.webp';await img.decode();
  const c=document.createElement('canvas');c.width=c.height=256;
  const ctx=c.getContext('2d');ctx.drawImage(img,0,0,256,256);
  return ctx.getImageData(0,0,256,256).data;
 };
 const tiles=await Promise.all(classes.map(load)),data=await Promise.all(classes.map(k=>load(k+'-hrm')));
 const avgs=tiles.map(t=>{let sum=0;for(let i=1;i<t.length;i+=4)sum+=t[i];return sum/65536;});
 const base=g.getImageData(0,0,3072,3072),physical=p.createImageData(3072,3072);
 const c=base.data,f=physical.data;
 // Frequency bands with independent periods break up repeated aggregate.
 const noise=Float32Array.from({length:256*256},()=>r()-.5);
 function noiseAt(x,z){
  const i=Math.floor(x),j=Math.floor(z),s=x-i,t=z-j;
  const a=(j&255)*256,b=((j+1)&255)*256,u=i&255,v=(i+1)&255;
  return (noise[a+u]*(1-s)+noise[a+v]*s)*(1-t)+(noise[b+u]*(1-s)+noise[b+v]*s)*t;
 }
 for(let z=0,j=0;z<3072;z++)for(let x=0;x<3072;x++,j+=4){
  const broad=noiseAt(x/56,z/61),mid=noiseAt(x/14,z/13),fine=noiseAt(x/4,z/3);
  // Compare the road mask to its neighbours at about 0.7 m. A gutter
  // retains more water than the crowned middle even in the same rain.
  const verge=kinds[j]===144&&[j-32,j+32,j-98304,j+98304].some(n=>kinds[n]<144);
  const wet=kinds[j]===180?1:Math.max(0,Math.min(1,(-broad-.35*mid-.15*fine+(verge?.16:-.10))*2.9));
  const id=Math.round(kinds[j]/36),road=id===4||id===5;
  const i=road&&wet>.45?5:id;
  const repeat=[4,5,3,3,2,2,3][i],k=4*((x*repeat&255)+256*(z*repeat&255));
  const tile=tiles[i],hrm=data[i];
  const exposed=road?wet:wet*.38;
  const shade=(tile[k+1]-avgs[i])*.36+broad*16+mid*6+fine*3+(r()-.5)*5;
  const gloss=exposed*(.34+.66*Math.max(0,mid+fine+.47));
  for(let band=0;band<3;band++){
   const v=c[j+band],chipped=v>146&&r()<.07? .8 : 1;
   c[j+band]=(v*chipped+shade)*(1-.16*exposed)+gloss*(band===0?12:band===1?17:20);
  }
  f[j]=hrm[k];f[j+1]=hrm[k+1]*(1-.15*exposed);f[j+2]=0;f[j+3]=255;
 }
 g.putImageData(base,0,0);p.putImageData(physical,0,0);
 const small=document.createElement('canvas');small.width=small.height=1024;
 small.getContext('2d').drawImage(p.canvas,0,0,1024,1024);
 const ctx=small.getContext('2d'),channels=ctx.getImageData(0,0,1024,1024);
 for(let j=0;j<channels.data.length;j+=4){channels.data[j]&=248;channels.data[j+1]&=248;}
 ctx.putImageData(channels,0,0);
 return [g.canvas.toDataURL('image/webp',.80),small.toDataURL('image/png')];
}
