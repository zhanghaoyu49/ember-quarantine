// Additive props use a floor or countertop origin. Width, height and depth are in metres.
export function interiorKits({steel,dark,cream,red,glass,amber,paint}){
 const mint=paint(0x80aaa1),blue=paint(0x356882),paper=paint(0xceb98c),rubber=paint(0x273133);
 return {
 lantern(a){for(const x of [-.7,.7]){a('box',[x,.48,0],[.035,.96,.035],steel);a('blade',[x,.27,0],[.75,.64,.75],red);for(const y of [.03,.49])a('tank',[x,y,0],[.20,.05,.20],amber);}a('box',[0,1,0],[1.68,.07,.1],dark);},
 tea(a){a('tank',[0,.25,0],[.39,.5,.39],steel);a('blade',[0,.53,0],[.8,.18,.8],cream);a('box',[.41,.35,0],[.28,.13,.12],dark);for(let i=0;i<4;i++)a('tank',[-.6,.12,i*.21-.3],[.09,.22,.09],glass);},
 news(a){for(let i=0;i<5;i++){a('box',[0,.08+i*.18,i*.06],[1.18,.15,.63],i%2?paper:cream);for(const x of [-.32,.32])a('box',[x,.166+i*.18,i*.06],[.07,.016,.65],red);} },
 scale(a){a('box',[0,.08,0],[.9,.16,.72],mint);a('box',[0,.36,-.2],[.12,.6,.12],steel);a('dial',[0,.67,-.19],[.29,.29,.13],cream);a('box',[.04,.7,-.10],[.025,.28,.025],red,-.6);a('blade',[0,.23,.13],[.94,.12,.61],steel);},
 monitor(a){a('box',[0,.5,0],[.75,.57,.24],cream);a('box',[0,.53,.135],[.58,.37,.04],dark);for(let i=0;i<9;i++)a('box',[-.24+i*.054,.52+.065*Math.sin(i*2),.159],[.057,.025,.012],mint,Math.cos(i*2)*.65);a('tank',[0,.13,0],[.08,.26,.08],steel);a('box',[0,.025,0],[.49,.05,.31],dark);},
 drip(a){a('tank',[0,.86,0],[.027,1.72,.027],steel);a('box',[0,1.7,0],[.64,.04,.04],steel);for(const x of [-.25,.25]){a('blade',[x,1.48,0],[.19,.37,.14],mint);a('box',[x,.97,0],[.018,.7,.018],cream);}for(const z of [-.16,.16])a('box',[0,.03,z],[.52,.06,.06],dark);},
 linen(a){a('box',[0,.21,0],[1,.35,.55],mint);for(let i=0;i<4;i++)a('blade',[0,.42+i*.082,0],[.94,.15,.54],i%2?paper:cream);},
 xray(a){a('box',[0,.8,0],[1.58,1.08,.1],dark);a('box',[0,.8,.07],[1.4,.9,.05],glass);for(const x of [-.32,.32])for(let i=0;i<5;i++)a('blade',[x,.55+i*.115,.11],[.47-i*.03,.04,.022],cream,x);a('box',[0,.18,0],[.11,.36,.1],steel);},
 relaypanel(a){a('box',[0,.72,0],[1.2,1.44,.34],blue);for(let i=0;i<4;i++){a('box',[-.32,.31+i*.27,.18],[.25,.15,.08],dark);a('dial',[.31,.31+i*.27,.2],[.075,.075,.045],i===3?red:amber);} },
 pump(a){a('box',[0,.08,0],[1.55,.16,.85],dark);a('reel',[0,.45,0],[.37,1.12,.37],blue);for(const x of [-.5,-.35,-.2,-.05,.1])a('reel',[x,.45,0],[.41,.045,.41],steel);a('tank',[.51,.85,0],[.17,.45,.17],red);},
 isolator(a){for(const x of [-.52,0,.52]){a('tank',[x,.52,0],[.10,1.04,.10],steel);for(let i=0;i<5;i++)a('tank',[x,.25+i*.13,0],[.18,.045,.18],cream);}a('box',[0,.085,0],[1.5,.17,.49],blue);},
 hose(a){for(let i=0;i<6;i++)a('reel',[-.47+i*.16,.46,0],[.4,.16,.4],rubber);for(const x of [-.59,.59])a('reel',[x,.46,0],[.47,.07,.47],red);a('box',[0,.055,0],[1.3,.11,.7],steel);}
 };
}
