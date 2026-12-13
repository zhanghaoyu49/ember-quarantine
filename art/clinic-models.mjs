// X right, Z toward the street. Hosts are specified in world/detailAssets.
export function clinicModels({dark,steel,cream,amber,paint}){
 const teal=paint(0x478178,0),rust=paint(0x905335,0),rubber=paint(0x1f282c,0);
 return {
  roadster(add){
   const rod=(x,y,u,v,w=.044,m=teal,z=0)=>add('box',[(x+u)*.5,(y+v)*.5,z],[Math.hypot(x-u,y-v),w,w],m,Math.atan2(v-y,u-x));
   for(const x of [-.56,.56]){
    add('tyre',[x,.337,0],[.62,.62,.62],rubber);
    for(let i=0;i<5;i++)add('box',[x,.337,0],[.61,.012,.012],steel,i*Math.PI/5);
    add('dial',[x,.337,0],[.046,.046,.095],steel);
   }
   for(const [x,y,u,v] of [[-.56,.34,-.19,.77],[-.56,.34,-.04,.27],[-.04,.27,-.22,.87],[-.19,.77,.38,.72],[-.04,.27,.38,.72],[.56,.34,.31,1.05]])rod(x,y,u,v);
   rod(-.69,.724,-.29,.724,.033,steel);rod(-.6,.35,-.51,.724,.026,steel);
   add('box',[-.22,.87,0],[.29,.075,.15],rust);
   add('box',[.31,1.056,0],[.04,.043,.49],rubber);
   add('box',[.608,.88,0],[.328,.223,.32],rust);
   add('box',[.608,.993,0],[.275,.02,.28],dark);
   add('dial',[-.04,.27,0],[.117,.117,.09],steel);
  },
  'care-tray'(add){
   add('box',[0,.045,0],[.78,.09,.47],teal);
   for(let i=-1;i<=1;i++){
    add('box',[i*.238,.149,.052],[.2,.126,.24],cream);
    add('box',[i*.238,.216,.052],[.064,.01,.235],rust);
    add('tank',[i*.19,.19,-.134],[.05,.22,.05],steel);
   }
  },
  'bread-bin'(add){
   add('box',[0,.043,0],[1.6,.085,.71],rust);
   for(const x of [-.76,.76])add('box',[x,.212,-.19],[.07,.39,.05],steel);
   add('box',[0,.427,-.064],[1.61,.055,.5],cream);
   for(let j=0;j<2;j++)for(let i=-2;i<=2;i++)
    add('blade',[i*.281,.18+j*.36,.04-j*.09],[.235,.18,.414],i%2?amber:rust);
  }
 };
}
