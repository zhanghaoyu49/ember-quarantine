// +Y up, +Z toward the operator. The host cabinet supplies the footprint.
export function stationModels({dark,steel,cream,amber,red,paint}){
 const green=paint(0x457161,0,.6,0x234e40);
 return {
  'traction-valve'(add){
   add('box',[0,.04,0],[1.27,.08,.53],steel);
   for(const s of [-1,1]){
    const x=s*.42;
    add('tank',[x,.39,0],[.117,.73,.117],dark);
    for(const y of [.21,.65])add('tank',[x,y,0],[.17,.063,.17],cream);
    add('dial',[x,.48,.15],[.08,.08,.21],steel);
    add('tyre',[x,.48,.27],[.37,.37,.37],red);
    for(let j=0;j<3;j++)add('box',[x,.48,.27],[.38,.036,.04],red,j*Math.PI/3);
   }
   add('reel',[0,.75,0],[.132,1.11,.132],steel);
   add('dial',[0,.81,.142],[.176,.176,.14],dark);
   add('dial',[0,.81,.218],[.138,.138,.038],cream);
   add('box',[.03,.85,.239],[.14,.025,.015],red,.88);
  },
  'public-address'(add){
   for(const s of [-1,1]){
    add('box',[s*.38,.21,0],[.095,.42,.15],dark);
    add('dial',[s*.28,.41,.11],[.23,.23,.29],cream);
    add('dial',[s*.28,.41,.263],[.187,.187,.032],dark);
    add('dial',[s*.28,.41,.283],[.074,.074,.055],steel);
   }
   add('box',[0,.044,0],[1.08,.088,.26],steel);
  },
  'service-toolbox'(add){
   add('box',[0,.118,0],[.83,.23,.39],red);
   add('box',[0,.234,0],[.74,.023,.32],dark);
   for(let k=0;k<4;k++)add('box',[-.14,.255,-.107+k*.07],[.36-k*.037,.03,.038],cream);
   for(const x of [-.31,.31])add('box',[x,.302,0],[.053,.33,.065],amber);
   add('reel',[0,.47,0],[.039,.67,.039],dark);
   add('box',[.149,.273,.047],[.19,.08,.17],green);
  }
 };
}
