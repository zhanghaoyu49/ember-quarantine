import {finish} from '../world/finishes.js';
import {northlightSection} from '../world/roofSections.js';
import { Batch,mat,label } from './art.js';
import { rng } from './config.js';
export function landmarkBuilding(b){
  if(!['station','hotel','warehouse','barracks','market','office'].includes(b.style))return null;
  const a=new Batch(),r=rng(31+b.id*179),w=b.w,d=b.d,h=b.h;
  const concrete=finish('cement'),dark=mat(0x303e42),steel=mat(0x586b70,.48,.35),glass=finish('glass'),warm=mat(0xffc779,.65,0,.9),teal=mat(0x63ddcd,.62,0,1.15);
  const tags=[];
  function sign(text,x,y,z,color='#b7e4d6',width=2.5){
    const s=label(text,color,256);s.position.set(x,y,z);s.scale.set(width,.52,1);s.material.depthTest=true;tags.push(s);
  }
  function windows(y){
    for(let x=.8;x<w-.4;x+=1.15){
      a.box(x,y,d+.025,.92,.76,.13,dark);a.box(x,y+.09,d+.105,.76,.58,.055,r()<.2?warm:glass);
    }
    for(let z=.8;z<d-.4;z+=1.15){a.box(w+.025,y,z,.13,.76,.92,dark);a.box(w+.105,y+.09,z,.055,.58,.76,r()<.12?warm:glass);}
  }
  if(b.style==='station'){
    a.box(w/2,0,d/2,w,h*.52,d,concrete);a.box(w/2,h*.52,d/2,w*.72,h*.32,d*.72,glass);a.box(w/2,h*.84,d/2,w*.81,.28,d*.83,steel);
    for(let x=1;x<w;x+=2.1){a.box(x,0,d+.07,.36,h*.55,.42,steel);a.box(x,h*.52,d/2,.09,h*.31,d*.75,dark);}
    a.box(w/2,.25,d+.045,w*.55,2.35,.15,glass);a.box(w/2,2.6,d+.45,w+.3,.35,.95,steel);a.box(w/2,2.95,d+.89,w*.8,.12,.08,teal);
    for(let z=1;z<d;z+=1.2)a.box(w/2,h*.84,z,w*.62,.045,.11,teal);
    sign('CENTRAL / 中央站',w/2,3.6,d+.55,'#99f5df',3.9);
  }else if(b.style==='hotel'){
    a.box(w/2,0,d/2,w,h*.32,d,concrete);a.box(w/2,h*.32,d/2,w-.72,h*.68,d-.6,finish('brick'));
    for(let k=1.25;k<h*.32;k+=1.3)windows(k);
    for(let k=h*.32+.65;k<h-.4;k+=1.35){
      for(let x=1;x<w-.5;x+=1.05){a.box(x,k,d-.29,.74,.79,.12,dark);a.box(x,k+.1,d-.2,.55,.56,.035,r()<.22?warm:glass);}
      for(let z=1;z<d-.5;z+=1.1)a.box(w-.31,k,z,.1,.75,.68,glass);
    }
    a.box(w/2,h,d/2,w-.45,.22,d-.35,steel);a.box(w-.65,2.15,d+.18,.62,h*.62,.26,mat(0xd166a1,.6,0,1.25));a.box(w/2,2.25,d+.3,w+.2,.18,.62,steel);a.box(w/2,2.45,d+.62,w*.95,.09,.06,teal);a.cylinder(w/2,h+.1,d/2,.6,1.2,steel);
    sign('夜航 HOTEL',w/2,3.02,d+.7,'#f3b8d8',2.9);
  }else if(b.style==='warehouse'){
    const rust=finish('paint'),roof=finish('roof');a.box(w/2,0,d/2,w,h*.72,d,rust);a.box(w/2,h*.72,d/2,w+.16,.16,d+.16,roof);
    const bays=Math.max(1,Math.round(d/4)),depth=d/bays,rise=Math.min(1.3,h*.26);
    for(let k=0;k<bays;k++){
      const z=k*depth;
      a.part(northlightSection,w/2,h*.72+.14,z+depth/2,w+.18,rise,depth,roof);
      a.box(w/2,h*.72+.2,z-.016,w*.91,rise*.75,.046,glass);
    }
    for(let x=.3;x<w;x+=.95)a.box(x,.18,d+.04,.12,h*.65,.13,dark);
    for(const x of [w*.28,w*.73]){a.box(x,0,d+.10,w*.36,h*.52,.22,dark);for(let k=.25;k<h*.49;k+=.32)a.box(x,k,d+.24,w*.34,.06,.07,steel);a.box(x,h*.54,d+.18,.55,.16,.1,warm);}
    sign(b.sign,w/2,h*.78,d+.25,'#e9bd81',2.3);
  }else if(b.style==='market'){
    a.box(w/2,0,d/2,w,h*.5,d,dark);a.box(w/2,h*.5,d/2,w+.2,.18,d+.2,mat(0x496a62));
    for(let x=1;x<w;x+=2.2){a.box(x,.05,d+.05,1.65,1.35,.14,glass);a.box(x,1.5,d+.25,1.9,.10,.6,mat(0x9b7661));a.box(x,1.62,d+.51,1.7,.07,.08,teal);}
    sign('旧城夜市',w/2,h*.63,d+.22,'#a2f2d5',3.2);
  }else if(b.style==='barracks'){
    a.box(w/2,0,d/2,w,h*.73,d,finish('cement'));a.box(w/2,h*.73,d/2,w+.22,.2,d+.22,finish('roof'));
    for(let x=1;x<w-.5;x+=1.55)a.box(x,1.25,d+.06,1.05,.72,.13,glass);
    a.box(w/2,0,d+.08,1.7,2.2,.16,steel);a.box(w/2,2.18,d+.3,2.2,.16,.65,steel);a.box(w/2,2.32,d+.61,.52,.16,.08,warm);
    for(let x=1;x<w;x+=2.5)a.box(x,h*.75,d/2,1.2,.2,d*.8,mat(0x3e5550));
    sign(b.sign,w/2,2.85,d+.45,'#d9e9c5',2.8);
  }else{
    a.box(w/2,0,d/2,w,h,d,dark);a.box(w/2,0,d/2,w+.25,.4,d+.25,concrete);
    for(let k=1.2;k<h-.3;k+=1.25){a.box(w/2,k,d+.025,w-.25,.85,.12,glass);a.box(w+.025,k,d/2,.12,.85,d-.25,glass);for(let x=.8;x<w;x+=1.2)a.box(x,k,d+.1,.09,.85,.12,steel);for(let z=.8;z<d;z+=1.2)a.box(w+.1,k,z,.12,.85,.09,steel);}
    for(let x=1;x<w;x+=2.2)a.box(x,0,d+.2,.22,h,.24,concrete);
    a.box(w/2,h,d/2,w+.16,.25,d+.16,concrete);sign(b.sign,w/2,2.8,d+.38,'#bfdedc',2.9);
  }
  const g=a.finish();for(const s of tags)g.add(s);g.position.set(b.x,0,b.y);return g;
}
export function landmarkProp(o){
  if(!['marketstall','kiosk','bus','sandbags','watchtower','fountain','crane','rubble'].includes(o.kind))return null;
  const a=new Batch(),steel=mat(0x64777a,.5,.4),dark=mat(0x25373e),amber=mat(0xffbf6d,.7,0,1.1),teal=mat(0x65dccb,.7,0,1),glass=mat(0x284854,.25,.2),stone=mat(0x797f76);
  if(o.kind==='marketstall'){
    for(const x of [-.78,.78])for(const z of [-.55,.55])a.box(x,0,z,.08,2.1,.08,steel);
    a.box(0,.1,0,1.6,.87,.92,mat(0x74604d));a.box(0,1,0,1.8,.1,1.1,steel);
    for(let i=0;i<6;i++)a.box(-.8+i*.32,2.1,0,.32,.1,1.4,mat(i%2?0x9e765e:0x466f6c));
    a.box(0,1.96,.7,1.65,.08,.06,amber);for(let i=0;i<3;i++)a.box(-.5+i*.5,1.1,.1,.32,.24,.4,mat(0x9c825a));
  }else if(o.kind==='kiosk'){
    a.box(0,0,0,1.35,1.8,1.35,steel);a.box(0,.32,.7,.92,1.1,.08,glass);a.box(0,1.8,0,1.52,.15,1.52,dark);a.box(0,1.66,.77,1.08,.09,.06,teal);
  }else if(o.kind==='bus'){
    a.box(0,.35,0,2.12,1.55,6.35,mat(0x6a827b,.45,.25));a.box(0,1.9,0,2.1,.15,6.38,stone);a.box(0,.9,3.2,1.87,.75,.08,glass);
    for(const x of [-1.07,1.07])for(let z=-2.5;z<2.6;z+=1.06)a.box(x,1.07,z,.06,.68,.84,glass);
    for(const x of [-1,1])for(const z of [-2,2])a.box(x,.05,z,.28,.65,.7,dark);a.box(0,.55,3.24,1.8,.13,.08,amber);
  }else if(o.kind==='sandbags'){
    for(let row=0;row<3;row++)for(let i=0;i<4;i++)a.sphere(-.77+i*.51+(row%2)*.04,row*.24,0,.29,.16,.36,mat(row%2?0x9a9171:0x7c8064));
  }else if(o.kind==='watchtower'){
    for(const x of [-.62,.62])for(const z of [-.62,.62])a.box(x,0,z,.11,4.1,.11,steel);
    for(let k=.7;k<3.5;k+=1){a.box(0,k,-.62,1.35,.09,.09,steel);a.box(.62,k,0,.09,.09,1.35,steel);}
    a.box(0,3.6,0,1.6,.2,1.6,dark);for(const x of [-.78,.78])a.box(x,3.8,0,.1,.6,1.6,steel);
    a.box(0,4.65,0,1.8,.15,1.8,steel);a.box(0,4.33,.75,.6,.3,.25,amber);
  }else if(o.kind==='fountain'){
    a.cylinder(0,0,0,1.25,.27,stone);a.cylinder(0,.27,0,1.08,.025,mat(0x315b60,.2,.5));a.cylinder(0,.29,0,.16,.82,steel);a.sphere(0,1.1,0,.33,.13,.33,mat(0x5b9690,.3,.3));
  }else if(o.kind==='crane'){
    const yellow=mat(0xb08a4f,.7,.25);a.box(0,0,0,2.45,.35,2.45,dark);
    for(const x of [-.35,.35])for(const z of [-.35,.35])a.box(x,.35,z,.11,6,.11,yellow);
    for(let y=.65;y<6.1;y+=.5){for(const x of [-.35,.35])a.box(x,y,0,.08,.07,.77,yellow);for(const z of [-.35,.35])a.box(0,y,z,.77,.07,.08,yellow);}
    a.box(2.1,6.35,0,6.8,.18,.25,yellow);a.box(3,6.55,0,5,.1,.18,yellow);a.box(5.1,3.2,0,.055,3.25,.055,dark);a.box(5.1,3,0,.3,.22,.25,steel);a.box(-.5,6.5,0,1.4,.7,.7,steel);a.box(0,6.95,0,.17,.13,.17,amber);
  }else{
    const r=rng(123);for(let i=0;i<12;i++)a.box((r()-.5)*1.2,r()*.19,(r()-.5)*.85,.2+r()*.35,.1+r()*.25,.2+r()*.3,stone,r()*3);
  }
  const g=a.finish();g.position.set(o.x,0,o.y);g.rotation.y=(o.rot||0)*Math.PI/2;return g;
}
export function groundDetails(surfaces){
  const a=new Batch(),colors={checkpoint:0x69746d,market:0x5d6e70,plaza:0x828985,cargo:0x655f58,road:0x4e5e66};
  for(const p of surfaces){
    const h=p.type==='road'?.01:.025,m=mat(p.type==='checkpoint'?0x686862:colors[p.type]||colors.road,p.type==='road'?.32:.59,.13);a.box(p.x+p.w/2,h,p.y+p.d/2,p.w,.016,p.d,m);
    if(p.type==='road')continue;
    const seam=mat(0x445457),step=p.type==='checkpoint'?4:p.type==='plaza'?2:1.6;
    for(let x=p.x+step;x<p.x+p.w;x+=step)a.box(x,h+.017,p.y+p.d/2,.025,.006,p.d,seam);
    for(let z=p.y+step;z<p.y+p.d;z+=step)a.box(p.x+p.w/2,h+.017,z,p.w,.006,.025,seam);
    if(p.type==='cargo'||p.type==='checkpoint')for(const z of [p.y+.4,p.y+p.d-.4])for(let x=p.x+.6;x<p.x+p.w-.6;x+=1.1)a.box(x,h+.026,z,.65,.012,.09,mat(0xc9a26a));
  }
  return a.finish(false);
}
