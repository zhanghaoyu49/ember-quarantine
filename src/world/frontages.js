import {sidePassage} from './access.js';

// Offset ranges along the front (+z) and side (+x) curb, in footprint coordinates.
export function curbRuns(b){
 const front=b.interior?[[0,b.w/2-2],[b.w/2+2,b.w]]:b.recess?[]:[[0,b.w]];
 let side=[[0,b.d]];
 if(b.interior)side=[[0,b.d*.42],[b.d*.42+3,b.d]];
 else if(sidePassage(b))side=[[0,b.d-b.recess+1.5],[b.d-b.recess+4.2,b.d]];
 return {front,side};
}
export function paintApproaches(c,buildings){
 for(const b of buildings){
  if(!b.interior&&!b.recess)continue;
  const x=b.x+b.w/2,y=b.y+b.d;
  c.save();c.translate(x,y);c.fillStyle='#84887e';c.fillRect(-1.9,0,3.8,2.55);
  if(b.interior==='hall'){
   c.fillStyle='#b4a576';c.fillRect(-.36,.1,.72,2.45);
   c.fillStyle='#847b5b';for(let i=-.26;i<.34;i+=.12)c.fillRect(i,.17,.045,2.25);
  }else if(b.interior==='ward'){
   c.fillStyle='#758e84';c.fillRect(-1.89,.21,.15,2.13);c.fillRect(1.74,.21,.15,2.13);
   c.fillStyle='#d1c9a7';c.fillRect(-.42,1,.84,.25);c.fillRect(-.13,.71,.26,.82);
  }else if(b.interior==='shed'){
   c.fillStyle='#b39b69';
   for(const side of [-1,1])for(let n=0;n<4;n++){c.save();c.translate(side*2.36,.26+n*.61);
    c.rotate(-side*.38);c.fillRect(-.47,0,.94,.12);c.restore();}
  }else{
   c.fillStyle='#505a5477';c.fillRect(-1.25,.22,2.5,.12);
  }
  c.restore();
 }
}
