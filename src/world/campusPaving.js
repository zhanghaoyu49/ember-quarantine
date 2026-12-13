import {districtSites} from './yardFixtures.js';

// Short, world-space receiver sheets, clipped to each forecourt. Coordinates
// below are actual map positions, not texture coordinates.
export function campusPaving(city,{sheet,stripe,spill,ink}){
 function patch(x,y,w,d,paint){
  const m=sheet(w,d,c=>{
   c.save();c.translate(-x,-y);paint(c);
   for(const [,u,v,width,depth] of districtSites){
    if(u<x||v<y||u>x+w||v>y+d)continue;
    c.save();c.translate(u,v);c.scale(width+.93,depth+.97);
    spill(c,0,0,.64,'#0c181eef');c.restore();
   }
   c.restore();
  },448);
  m.position.set(x+w/2,.074,y+d/2);city.add(m);
 }
 const cream='#ecdcacb5',silver='#cbdad18e',yellow='#dda050c4';
 function paving(c,x,y,w,d){
  stripe(c,x,y,w,d,'#918f8170');
  for(let k=0;k<w;k+=.86)stripe(c,x+k,y,.035,d,'#20272470');
  for(let k=0;k<d;k+=.69)stripe(c,x,y+k,w,.037,'#30393185');
 }
 function grate(c,x,y,w){
  stripe(c,x,y,w,.22,'#162025cb');
  for(let i=0;i<w;i+=.19)stripe(c,x+i,y,.06,.22,'#738080b2');
 }
 patch(20,92.7,26,9.5,c=>{
  for(const u of [28.33,38.97]){
   spill(c,u,94,3.26,'#bceaff70');
   for(let j=-3;j<=3;j++)stripe(c,u+j*.61,95.72,.36,.13,cream);
   grate(c,u-1.66,96.01,3.34);
  }
  for(let j=0;j<8;j++)stripe(c,32.09,93.45+j*.32,2.86,.071,silver);
  for(const u of [31.81,35.02])stripe(c,u,93.37,.13,2.57,yellow);
  spill(c,33.5,94.16,2.17,'#ffd6908e');
  ink(c,'急救',32.52,98.42,1.04,'#e9d5a285');
  for(const x of [22,42])for(let j=0;j<4;j++)stripe(c,x+j*.42,93.67,.19,1.49,'#aca7809d');
 });
 patch(31,19,25,21,c=>{
  paving(c,42.05,19,2.9,20.48);
  paving(c,32.88,27.35,9.17,2.39);paving(c,44.95,27.35,9.24,2.39);
  paving(c,44.95,24.4,3.11,2.9);
  for(const x of [41.78,45.13])stripe(c,x,19,.11,20,'#ede7c37c');
  spill(c,43.5,20,5,'#eaddae78');grate(c,41.86,37.5,3.24);
 });
 patch(22,69,23,7.11,c=>{
  for(let j=0;j<2;j++)stripe(c,23,70.5+j*3.78,21,.11,silver);
  for(let i=0;i<7;i++)stripe(c,27.81+i*.68,73.91,.28,.12,yellow);
  ink(c,'临时分诊',33,73.48,1.29,'#315b57df');
  spill(c,30,73.44,2.86,'#caebef65');
 });
 patch(49,83.4,18,4.6,c=>{
  for(let j=0;j<11;j++)stripe(c,61.9+j*.39,84.96,.09,1.96,yellow);
  stripe(c,49,84.32,17.68,.073,silver);
  grate(c,57,85.09,3.1);
 });
 patch(186.8,156.3,13.39,17.85,c=>{
  paving(c,191.17,156.38,2.37,11.36);paving(c,191.85,166.97,3.73,7);
  paving(c,187.01,162.3,4.16,1.21);paving(c,193.54,162.3,6.31,1.21);
  for(const v of [158.6,165.2,167.3])for(const x of [187.66,188.6,189.54])stripe(c,x,v,.73,.65,'#8c897092');
  grate(c,192.18,173.34,3.3);spill(c,192.05,157.6,3.66,'#ffbb6383');
  spill(c,187.26,163.63,2.7,'#ffad505e');
 });
 patch(229.38,187.7,10.2,13.32,c=>{
  paving(c,234.06,187.7,1.9,13.29);paving(c,235.95,189.48,3.5,2.38);
  for(let i=0;i<4;i++)stripe(c,231.1+i*.76,196.2,.67,1.09,'#a2988077');
  spill(c,235,188.21,3.87,'#ffc68277');grate(c,233.8,199.14,2.34);
 });
 patch(190.6,189,15.8,7,c=>{
  for(const x of [197.53,198.87])stripe(c,x,189.03,.18,5.81,'#282b2595');
  grate(c,196.55,189.64,3.81);spill(c,198.5,189.64,3.28,'#ffcd7e75');
 });
}
