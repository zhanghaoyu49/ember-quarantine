// The shelter diagram is drawn from the same isometric projection for every
// facility level. No textures, fonts or images are downloaded at runtime.
export function drawShelter(canvas,levels){
 if(!canvas)return;
 const c=canvas.getContext('2d');canvas.width=760;canvas.height=410;
 const P=(x,y,z=0)=>[374+(x-y)*19,80+(x+y)*8-z*19];
 function polygon(points,color){c.beginPath();for(const [i,p] of points.entries()){const [x,y]=P(...p);i?c.lineTo(x,y):c.moveTo(x,y);}c.closePath();c.fillStyle=color;c.fill();}
 function block(x,y,z,w,d,h,top,left,right){
  polygon([[x+w,y,z],[x+w,y+d,z],[x+w,y+d,z+h],[x+w,y,z+h]],right);
  polygon([[x,y+d,z],[x+w,y+d,z],[x+w,y+d,z+h],[x,y+d,z+h]],left);
  polygon([[x,y,z+h],[x+w,y,z+h],[x+w,y+d,z+h],[x,y+d,z+h]],top);
 }
 const steel=['#61767a','#293e47','#344e53'],crate=['#ae936b','#6d6551','#7e674c'];
 block(0,0,-.55,19,14,.55,'#48585c','#263339','#293a42');
 for(let i=0;i<19;i++)for(let j=0;j<14;j++)block(i,j,0,.95,.96,.04,(i+j)%3?'#47595b':'#4c6061','#263b40','#324447');
 block(0,0,0,19,.4,3.4,...steel);block(0,0,0,.4,14,3.4,...steel);
 for(let i=1;i<19;i+=2){block(i,.25,.1,.18,.5,3.4,...steel);block(i,.51,2.7,1.15,.13,.11,'#ffe7af','#e9bb75','#fdce90');}
 for(let j=1;j<13;j+=2)block(.3,j,.6,.25,.15,2.8,...steel);
 for(let i=0;i<3;i++){block(2+i*2.3,2,.1,1.9,.95,1.25,...steel);block(2+i*2.3,2,1.37,1.5,.24,.95,'#8db7aa','#72bdad','#466761');}
 for(let j=0;j<3;j++)for(let i=0;i<levels.store+1;i++){block(2+i*1.55,7+j*1.65,.07,1.38,1.25,.94,...crate);block(2.3+i*1.55,7+j*1.65,1.02,.13,1.25,.045,...steel);}
 for(let i=0;i<3;i++){block(13,2+i*2.6,.14,3.2,1.25,.52,...steel);block(13,2+i*2.6,.66,3.2,1.25,.24,'#b6c5b1','#82988c','#738f86');}
 block(9,8,.1,3.2,1.6,1.2,...steel);block(9,8,1.3,3.2,1.6,.16,...crate);
 for(const [x,y] of [[3,2],[11,9],[16,3]]){const [u,v]=P(x,y,1.6),g=c.createRadialGradient(u,v,2,u,v,75);g.addColorStop(0,'#ffc16e42');g.addColorStop(1,'#ffc16e00');c.fillStyle=g;c.fillRect(u-75,v-75,150,150);}
}
