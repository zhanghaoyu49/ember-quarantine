(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={bed:[1.16,2.32,.83,`obstacle`],screen:[1.8,.15,1.5,`cover`],bench:[2.8,.65,1,`obstacle`],turnstile:[.48,2.15,1.25,`cover`],rack:[3.1,1.45,1.85,`cover`],counter:[2.4,.95,1.3,`cover`],sofa:[2,.94,1.03,`obstacle`],locker:[.85,.75,1.85,`cover`],strip:[2.1,.16,.02,`decor`]};function t(t){let n=[],r=(r,i,a)=>{let[o,s,c,l]=e[r];n.push({kind:r,w:o,d:s,h:c,role:l,x:t.x+i-o/2,y:t.y+a-s/2,material:`metal`})},{w:i,d:a}=t;if(t.interior===`ward`){for(let e of[.18,.48,.81])for(let t of[.22,.8])r(`bed`,i*e,a*t),r(`screen`,i*e+.65,a*t+1.5);r(`counter`,i*.5,a*.13),r(`locker`,i*.9,1)}else if(t.interior===`hall`){for(let e=3;e<i-2;e+=4)r(`bench`,e,a*.29);for(let e=6;e<i-5;e+=5)r(`turnstile`,e,a*.72);for(let e=5;e<i-3;e+=8)r(`counter`,e,2)}else if(t.interior===`shed`)for(let e of[2,6,a-3])for(let t=4;t<i-4;t+=6)Math.abs(t-i/2)>3&&r(`rack`,t,e);else if(t.interior===`lobby`){for(let e of[3,i-3])r(`sofa`,e,a*.45);r(`counter`,i*.68,1.4)}else if(t.recess){let e=a-t.recess;r(t.region===`medical`?`bed`:t.region===`homes`?`sofa`:t.region===`market`?`counter`:`locker`,i*.23,e+Math.min(2,t.recess*.45))}return(t.recess||t.interior)&&r(`strip`,i*.51,a-.55),n}function n(e,t,n,r=0){return t>=e.x+r&&t<=e.x+e.w-r&&n>=e.y+(e.interior?0:e.d-e.recess)+r&&n<=e.y+e.d-r}function r(e,t){return t.layer===`platform`?null:e.roofIndex(t.x,t.y,0).find(e=>n(e,t.x,t.y))}var i=[[0,134],[46,134],[76,117],[113,117],[153,130],[184,130],[213,106],[252,106]],a=[{x:31,width:8,name:`西湾石桥`},{x:105,width:10,name:`中央站桥`},{x:194,width:7,name:`旧港吊桥`}];function o(e){let t=i.findIndex(([t])=>t>e);if(t<=0)return i[t===0?0:i.length-1][1];let[n,r]=i[t-1],[a,o]=i[t];return r+(o-r)*(e-n)/(a-n)}function s(e,t,n=0){return Math.abs(t-o(e))<5+n&&!a.some(t=>Math.abs(e-t.x)<=t.width/2-n)}var[c,l,u,d,f,p,m,h]=i,g={medical:{center:[42,53],outline:[[0,0],[88,0],[85,44],[73,76],u,l,c]},metro:{center:[121,63],outline:[[88,0],[161,0],[172,42],[159,84],f,d,u,[73,76],[85,44]]},freight:{center:[213,53],outline:[[161,0],[252,0],h,m,p,f,[159,84],[172,42]]},south:{center:[34,201],outline:[c,l,u,[72,165],[57,194],[71,252],[0,252]]},market:{center:[118,188],outline:[u,d,f,p,[173,160],[178,181],[151,214],[161,252],[71,252],[57,194],[72,165]]},homes:{center:[210,178],outline:[p,m,h,[252,252],[161,252],[151,214],[178,181],[173,160]]}};function _(e,t,n){let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let[o,s]=e[i],[c,l]=e[a];s>n!=l>n&&t<(c-o)*(n-s)/(l-s)+o&&(r=!r)}return r}var v=[[7,[[8,252],[11,194],[8,156],[31,148],[31,105],[68,105],[72,84],[69,73],[80,41],[84,17],[84,4]]],[7,[[8,227],[41,213],[41,207],[49,181],[68,176],[69,161],[91,159],[107,179],[135,184],[137,186],[137,199],[151,203],[147,245],[145,247]]],[5,[[31,153],[66,138],[86,130],[114,132],[151,144],[182,144],[183,145],[208,125],[250,121]]],[6,[[0,119],[42,119],[72,103],[114,104],[151,116],[181,115],[208,93],[252,93]]],[8,[[105,164],[105,102],[110,87],[121,87],[145,80],[161,80],[161,60],[147,49],[148,1]]],[7,[[177,165],[177,147],[194,143],[194,99],[202,82],[212,67],[231,67],[231,37],[212,6]]],[4,[[145,247],[168,233],[173,232],[173,211],[183,208],[204,200],[209,191],[213,173],[234,171],[239,153],[252,154]]],[4,[[183,208],[191,211],[191,225],[201,230],[221,232],[244,217],[247,201],[247,192],[247,179],[231,177],[213,173]]],[6,[[51,84],[77,81],[95,90],[121,87],[157,88],[161,90],[178,78],[202,82],[212,67],[252,67]]],[2.8,[[77,169],[92,168],[97,163]]],[3,[[103,174],[109,172],[124,165],[130,164]]],[2.7,[[109,180],[113,184],[113,192],[113,199],[112,200],[101,202]]],[3.2,[[139,192],[139,185],[153,184],[158,180],[159,174],[163,166]]],[2.5,[[197,173],[199,177],[202,178],[208,178],[211,180],[215,175]]],[2.7,[[208,202],[218,202],[218,210],[225,210],[234,213]]],[3.4,[[31,105],[20,95],[16,63],[16,43],[47,42],[70,43],[78,41],[78,37],[94,36],[98,36],[103,32],[125,34],[139,33],[147,29],[173,35],[212,38],[246,37]]]],y=[[`park`,0,141,70,16],[`park`,53,89,51,15],[`park`,116,139,49,14],[`park`,206,116,46,15],[`parking`,13,157,27,25],[`parking`,46,72,34,18],[`plaza`,95,69,48,31],[`yard`,167,2,83,33],[`yard`,179,67,70,24],[`works`,122,1,25,26],[`court`,19,28,33,27],[`court`,180,185,32,20],[`court`,211,212,24,19],[`market`,96,167,30,18],[`camp`,11,212,39,27],[`camp`,32,167,33,27],[`park`,0,3,18,94],[`works`,155,51,20,37],[`parking`,102,226,43,22],[`park`,209,134,41,18],[`plaza`,74,5,42,28],[`yard`,177,40,33,28]],b=[{x:12,y:229,w:11,d:.6},{x:29,y:229,w:11,d:.6},{x:41,y:218,w:.6,d:11},{x:41,y:202,w:.6,d:10},{x:47,y:183,w:11,d:.6},{x:63,y:183,w:8,d:.6}],x=[[77,3],[87,31],[89,64],[89,98],[95,124],[106,149],[119,162]],S=a.flatMap(e=>[-1,1].map(t=>({x:e.x+t*e.width/2-.08,y:o(e.x)-9.5,w:.16,d:19,material:`metal`}))),C=x.slice(1,-1).map(([e,t])=>({x:e-.65,y:t-.65,w:1.3,d:1.3})),w={x:8,y:243},T=[{id:`ambulance`,x:8,y:156,name:`西岸救护渡口`},{id:`courtyard`,x:248,y:192,name:`东堤疏散桥`},{id:`rail`,x:239,y:5,name:`北线货运闸`}],E={south:{hint:`营地补给 · 向西岸撤离`,name:`南侧检查站`,kinds:[`medical`,`military`,`tools`],pool:[`round`,`wrap`,`cap`,`bolt`,`kit`],color:`#bca376`,risk:`低`,scouts:4,guards:0},market:{hint:`弯街转角 · 夜市与连排商铺`,name:`霓虹商业街`,kinds:[`locker`,`terminal`,`tools`],pool:[`tea`,`film`,`watch`,`jade`,`key`,`radio`],color:`#c27fa3`,risk:`中`,scouts:7,guards:2},homes:{hint:`里弄穿行 · 庭院与社区商铺`,name:`旧城居民区`,kinds:[`locker`,`tools`,`medical`],pool:[`water`,`cloth`,`soap`,`watch`,`key`,`wire`],color:`#c79d72`,risk:`中`,scouts:7,guards:2},medical:{hint:`急诊楼可穿行 · 病区有医疗物资`,name:`医疗隔离区`,kinds:[`medical`,`terminal`,`tools`],pool:[`kit`,`trauma`,`filter`,`soap`,`cell`,`coil`],color:`#80c2ae`,risk:`高`,scouts:6,guards:3},metro:{hint:`站前广场 · 三处地下出入口`,name:`中央地铁站`,kinds:[`terminal`,`military`,`tools`],pool:[`chip`,`board`,`drive`,`card`,`relay`,`lens`],color:`#87aac5`,risk:`高`,scouts:6,guards:3},freight:{hint:`保税仓双入口 · 吊装场有重装守卫`,name:`北部货运港`,kinds:[`military`,`tools`,`terminal`],pool:[`gear`,`alloy`,`motor`,`shell`,`kiln`,`orbit`,`coil`],color:`#ca886c`,risk:`极高`,scouts:6,guards:5}};function D(e,t){e=Math.max(.001,Math.min(251.999,e)),t=Math.max(.001,Math.min(251.999,t));for(let[n,r]of Object.entries(g))if(_(r.outline,e,t))return n;return`south`}var O={nose:`枪口`,optic:`瞄具`,mag:`弹匣`,grip:`握把`},k={emberTip:[`余辉套筒`,`nose`,1,180,[2,.01,0,0,0]],kilnTip:[`热流导帽`,`nose`,2,300,[5,.03,0,0,-1]],frostTip:[`冷弧罩`,`nose`,3,390,[-2,-.012,0,0,1]],pinSight:[`针点镜`,`optic`,1,150,[0,0,0,.04,2]],prismSight:[`棱光镜`,`optic`,2,330,[0,.015,0,.09,4]],duskSight:[`暮光镜`,`optic`,3,420,[1,.025,0,.14,5]],slimCell:[`轻型弹盒`,`mag`,1,170,[0,0,-2,-.24,0]],fieldCell:[`巡勤弹盒`,`mag`,2,300,[0,0,5,.15,0]],drumCell:[`长时弹盒`,`mag`,3,450,[0,.014,10,.37,0]],weaveGrip:[`织纹握把`,`grip`,1,160,[0,-.008,0,.03,0]],braceGrip:[`撑架握把`,`grip`,2,260,[2,0,0,.07,1]],quickGrip:[`快拔握把`,`grip`,3,390,[-2,-.012,0,-.12,0]]};function A(e){return(e==null?void 0:e.condition)??1}function ee(e,t){let n=[...e];for(let e of Object.values((t==null?void 0:t.mods)||{})){let t=k[e.type];t&&t[4].forEach((e,t)=>n[t]+=e)}return n[1]=Math.max(.055,n[1]),n[2]=Math.max(2,n[2]),n[3]=Math.max(.45,n[3])*(1+(1-A(t))*.25),n}var te=1e3,j=1001,ne=1002,M=1003,re=1004,ie=1005,ae=1006,oe=1007,se=1008,ce=1009,le=1010,ue=1011,de=1012,fe=1013,pe=1014,me=1015,he=1016,ge=1017,_e=1018,ve=1020,N=35902,ye=1021,be=1022,xe=1023,P=1024,Se=1025,F=1026,I=1027,Ce=1028,we=1029,Te=1030,Ee=1031,De=1033,Oe=33776,ke=33777,Ae=33778,je=33779,Me=35840,Ne=35841,Pe=35842,Fe=35843,Ie=36196,Le=37492,Re=37496,ze=37808,Be=37809,Ve=37810,He=37811,Ue=37812,We=37813,Ge=37814,Ke=37815,qe=37816,Je=37817,Ye=37818,Xe=37819,Ze=37820,Qe=37821,$e=36492,et=36494,tt=36495,nt=36283,rt=36284,it=36285,at=36286,ot=2300,st=2301,ct=2302,lt=2400,ut=2401,dt=2402,ft=3200,pt=3201,mt=`srgb`,ht=`srgb-linear`,gt=`linear`,_t=`srgb`,vt=7680,yt=35044,bt=35048,xt=2e3,St=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let e=n.indexOf(t);e!==-1&&n.splice(e,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let t=0,r=n.length;t<r;t++)n[t].call(this,e);e.target=null}}},Ct=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),wt=1234567,Tt=Math.PI/180,Et=180/Math.PI;function Dt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Ct[e&255]+Ct[e>>8&255]+Ct[e>>16&255]+Ct[e>>24&255]+`-`+Ct[t&255]+Ct[t>>8&255]+`-`+Ct[t>>16&15|64]+Ct[t>>24&255]+`-`+Ct[n&63|128]+Ct[n>>8&255]+`-`+Ct[n>>16&255]+Ct[n>>24&255]+Ct[r&255]+Ct[r>>8&255]+Ct[r>>16&255]+Ct[r>>24&255]).toLowerCase()}function Ot(e,t,n){return Math.max(t,Math.min(n,e))}function kt(e,t){return(e%t+t)%t}function At(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function jt(e,t,n){return e===t?0:(n-e)/(t-e)}function Mt(e,t,n){return(1-n)*e+n*t}function Nt(e,t,n,r){return Mt(e,t,1-Math.exp(-n*r))}function Pt(e,t=1){return t-Math.abs(kt(e,t*2)-t)}function Ft(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function It(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Lt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Rt(e,t){return e+Math.random()*(t-e)}function zt(e){return e*(.5-Math.random())}function Bt(e){e!==void 0&&(wt=e);let t=wt+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Vt(e){return e*Tt}function Ht(e){return e*Et}function Ut(e){return!(e&e-1)&&e!==0}function Wt(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Gt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Kt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:console.warn(`THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function qt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function Jt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*0xffffffff);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*0x7fffffff);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var Yt={DEG2RAD:Tt,RAD2DEG:Et,generateUUID:Dt,clamp:Ot,euclideanModulo:kt,mapLinear:At,inverseLerp:jt,lerp:Mt,damp:Nt,pingpong:Pt,smoothstep:Ft,smootherstep:It,randInt:Lt,randFloat:Rt,randFloatSpread:zt,seededRandom:Bt,degToRad:Vt,radToDeg:Ht,isPowerOfTwo:Ut,ceilPowerOfTwo:Wt,floorPowerOfTwo:Gt,setQuaternionFromProperEuler:Kt,normalize:Jt,denormalize:qt},L=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},R=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Xt.makeScale(e,t)),this}rotate(e){return this.premultiply(Xt.makeRotation(-e)),this}translate(e,t){return this.premultiply(Xt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Xt=new R;function Zt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Qt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function $t(){let e=Qt(`canvas`);return e.style.display=`block`,e}var en={};function tn(e){e in en||(en[e]=!0,console.warn(e))}function nn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}function rn(e){let t=e.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function an(e){let t=e.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var z={enabled:!0,workingColorSpace:ht,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=on(e.r),e.g=on(e.g),e.b=on(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=sn(e.r),e.g=sn(e.g),e.b=sn(e.b))),e},fromWorkingColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?gt:this.spaces[e].transfer},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}};function on(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function sn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var cn=[.64,.33,.3,.6,.15,.06],ln=[.2126,.7152,.0722],un=[.3127,.329],dn=new R().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fn=new R().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);z.define({[ht]:{primaries:cn,whitePoint:un,transfer:gt,toXYZ:dn,fromXYZ:fn,luminanceCoefficients:ln,workingColorSpaceConfig:{unpackColorSpace:mt},outputColorSpaceConfig:{drawingBufferColorSpace:mt}},[mt]:{primaries:cn,whitePoint:un,transfer:_t,toXYZ:dn,fromXYZ:fn,luminanceCoefficients:ln,outputColorSpaceConfig:{drawingBufferColorSpace:mt}}});var pn,mn=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{pn===void 0&&(pn=Qt(`canvas`)),pn.width=e.width,pn.height=e.height;let n=pn.getContext(`2d`);e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=pn}return t.width>2048||t.height>2048?(console.warn(`THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons`,e),t.toDataURL(`image/jpeg`,.6)):t.toDataURL(`image/png`)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Qt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=on(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(on(t[e]/255)*255):t[e]=on(t[e]);return{data:t,width:e.width,height:e.height}}return console.warn(`THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},hn=0,gn=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hn++}),this.uuid=Dt(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(_n(r[t].image)):e.push(_n(r[t]))}else e=_n(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function _n(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?mn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn(`THREE.Texture: Unable to serialize Texture.`),{})}var vn=0,yn=class e extends St{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=j,i=j,a=ae,o=se,s=xe,c=ce,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vn++}),this.uuid=Dt(),this.name=``,this.source=new gn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new L(0,0),this.repeat=new L(1,1),this.center=new L(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new R,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case te:e.x-=Math.floor(e.x);break;case j:e.x=e.x<0?0:1;break;case ne:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case te:e.y-=Math.floor(e.y);break;case j:e.y=e.y<0?0:1;break;case ne:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null,yn.DEFAULT_MAPPING=300,yn.DEFAULT_ANISOTROPY=1;var bn=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xn=class extends St{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new bn(0,0,e,t),this.scissorTest=!1,this.viewport=new bn(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ae,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let i=new yn(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);i.flipY=!1,i.generateMipmaps=n.generateMipmaps,i.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let e=0;e<a;e++)this.textures[e]=i.clone(),this.textures[e].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++)this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new gn(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:`dispose`})}},Sn=class extends xn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Cn=class extends yn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=M,this.minFilter=M,this.wrapR=j,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},wn=class extends yn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=M,this.minFilter=M,this.wrapR=j,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Tn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o===0)e[t+0]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u;else if(o===1)e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;else{if(u!==m||s!==d||c!==f||l!==p){let e=1-o,t=s*d+c*f+l*p+u*m,n=t>=0?1:-1,r=1-t*t;if(r>2**-52){let i=Math.sqrt(r),a=Math.atan2(i,t*n);e=Math.sin(e*a)/i,o=Math.sin(o*a)/i}let i=o*n;if(s=s*e+d*i,c=c*e+f*i,l=l*e+p*i,u=u*e+m*i,e===1-o){let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:console.warn(`THREE.Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<2**-52?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;let s=1-o*o;if(s<=2**-52){let e=1-t;return this._w=e*a+t*this._w,this._x=e*n+t*this._x,this._y=e*r+t*this._y,this._z=e*i+t*this._z,this.normalize(),this}let c=Math.sqrt(s),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=i*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return En.copy(this).projectOnVector(e),this.sub(En)}reflect(e){return this.sub(En.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},En=new B,Dn=new Tn,On=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(An.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(An.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=An.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,An):An.fromBufferAttribute(r,t),An.applyMatrix4(e.matrixWorld),this.expandByPoint(An);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),jn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),jn.copy(e.boundingBox)),jn.applyMatrix4(e.matrixWorld),this.union(jn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,An),An.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Rn),zn.subVectors(this.max,Rn),Mn.subVectors(e.a,Rn),Nn.subVectors(e.b,Rn),Pn.subVectors(e.c,Rn),Fn.subVectors(Nn,Mn),In.subVectors(Pn,Nn),Ln.subVectors(Mn,Pn);let t=[0,-Fn.z,Fn.y,0,-In.z,In.y,0,-Ln.z,Ln.y,Fn.z,0,-Fn.x,In.z,0,-In.x,Ln.z,0,-Ln.x,-Fn.y,Fn.x,0,-In.y,In.x,0,-Ln.y,Ln.x,0];return!Hn(t,Mn,Nn,Pn,zn)||(t=[1,0,0,0,1,0,0,0,1],!Hn(t,Mn,Nn,Pn,zn))?!1:(Bn.crossVectors(Fn,In),t=[Bn.x,Bn.y,Bn.z],Hn(t,Mn,Nn,Pn,zn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,An).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(An).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(kn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},kn=[new B,new B,new B,new B,new B,new B,new B,new B],An=new B,jn=new On,Mn=new B,Nn=new B,Pn=new B,Fn=new B,In=new B,Ln=new B,Rn=new B,zn=new B,Bn=new B,Vn=new B;function Hn(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Vn.fromArray(e,a);let o=i.x*Math.abs(Vn.x)+i.y*Math.abs(Vn.y)+i.z*Math.abs(Vn.z),s=t.dot(Vn),c=n.dot(Vn),l=r.dot(Vn);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Un=new On,Wn=new B,Gn=new B,Kn=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Un.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wn.subVectors(e,this.center);let t=Wn.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Wn,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gn.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wn.copy(e.center).add(Gn)),this.expandByPoint(Wn.copy(e.center).sub(Gn))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},qn=new B,Jn=new B,Yn=new B,Xn=new B,Zn=new B,Qn=new B,$n=new B,er=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qn.copy(this.origin).addScaledVector(this.direction,t),qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Jn.copy(e).add(t).multiplyScalar(.5),Yn.copy(t).sub(e).normalize(),Xn.copy(this.origin).sub(Jn);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Yn),o=Xn.dot(this.direction),s=-Xn.dot(Yn),c=Xn.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Jn).addScaledVector(Yn,d),f}intersectSphere(e,t){qn.subVectors(e.center,this.origin);let n=qn.dot(this.direction),r=qn.dot(qn)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,qn)!==null}intersectTriangle(e,t,n,r,i){Zn.subVectors(t,e),Qn.subVectors(n,e),$n.crossVectors(Zn,Qn);let a=this.direction.dot($n),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Xn.subVectors(this.origin,e);let s=o*this.direction.dot(Qn.crossVectors(Xn,Qn));if(s<0)return null;let c=o*this.direction.dot(Zn.cross(Xn));if(c<0||s+c>a)return null;let l=-o*Xn.dot($n);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},V=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/tr.setFromMatrixColumn(e,0).length(),i=1/tr.setFromMatrixColumn(e,1).length(),a=1/tr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rr,e,ir)}lookAt(e,t,n){let r=this.elements;return sr.subVectors(e,t),sr.lengthSq()===0&&(sr.z=1),sr.normalize(),ar.crossVectors(n,sr),ar.lengthSq()===0&&(Math.abs(n.z)===1?sr.x+=1e-4:sr.z+=1e-4,sr.normalize(),ar.crossVectors(n,sr)),ar.normalize(),or.crossVectors(sr,ar),r[0]=ar.x,r[4]=or.x,r[8]=sr.x,r[1]=ar.y,r[5]=or.y,r[9]=sr.y,r[2]=ar.z,r[6]=or.z,r[10]=sr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],te=r[14],j=r[3],ne=r[7],M=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*j,i[4]=a*S+o*E+s*A+c*ne,i[8]=a*C+o*D+s*ee+c*M,i[12]=a*w+o*O+s*te+c*re,i[1]=l*x+u*T+d*k+f*j,i[5]=l*S+u*E+d*A+f*ne,i[9]=l*C+u*D+d*ee+f*M,i[13]=l*w+u*O+d*te+f*re,i[2]=p*x+m*T+h*k+g*j,i[6]=p*S+m*E+h*A+g*ne,i[10]=p*C+m*D+h*ee+g*M,i[14]=p*w+m*O+h*te+g*re,i[3]=_*x+v*T+y*k+b*j,i[7]=_*S+v*E+y*A+b*ne,i[11]=_*C+v*D+y*ee+b*M,i[15]=_*w+v*O+y*te+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15];return p*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+m*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+h*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+g*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=tr.set(r[0],r[1],r[2]).length(),a=tr.set(r[4],r[5],r[6]).length(),o=tr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],nr.copy(this);let s=1/i,c=1/a,l=1/o;return nr.elements[0]*=s,nr.elements[1]*=s,nr.elements[2]*=s,nr.elements[4]*=c,nr.elements[5]*=c,nr.elements[6]*=c,nr.elements[8]*=l,nr.elements[9]*=l,nr.elements[10]*=l,t.setFromRotationMatrix(nr),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=xt){let s=this.elements,c=2*i/(t-e),l=2*i/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),f,p;if(o===2e3)f=-(a+i)/(a-i),p=-2*a*i/(a-i);else if(o===2001)f=-a/(a-i),p=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return s[0]=c,s[4]=0,s[8]=u,s[12]=0,s[1]=0,s[5]=l,s[9]=d,s[13]=0,s[2]=0,s[6]=0,s[10]=f,s[14]=p,s[3]=0,s[7]=0,s[11]=-1,s[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=xt){let s=this.elements,c=1/(t-e),l=1/(n-r),u=1/(a-i),d=(t+e)*c,f=(n+r)*l,p,m;if(o===2e3)p=(a+i)*u,m=-2*u;else if(o===2001)p=i*u,m=-1*u;else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return s[0]=2*c,s[4]=0,s[8]=0,s[12]=-d,s[1]=0,s[5]=2*l,s[9]=0,s[13]=-f,s[2]=0,s[6]=0,s[10]=m,s[14]=-p,s[3]=0,s[7]=0,s[11]=0,s[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},tr=new B,nr=new V,rr=new B(0,0,0),ir=new B(1,1,1),ar=new B,or=new B,sr=new B,cr=new V,lr=new Tn,ur=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(Ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-Ot(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(Ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-Ot(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(Ot(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-Ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn(`THREE.Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lr.setFromEuler(this),this.setFromQuaternion(lr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ur.DEFAULT_ORDER=`XYZ`;var dr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},fr=0,pr=new B,mr=new Tn,hr=new V,gr=new B,_r=new B,vr=new B,yr=new Tn,br=new B(1,0,0),xr=new B(0,1,0),Sr=new B(0,0,1),Cr={type:`added`},wr={type:`removed`},Tr={type:`childadded`,child:null},Er={type:`childremoved`,child:null},Dr=class e extends St{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fr++}),this.uuid=Dt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new ur,r=new Tn,i=new B(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new V},normalMatrix:{value:new R}}),this.matrix=new V,this.matrixWorld=new V,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.multiply(mr),this}rotateOnWorldAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.premultiply(mr),this}rotateX(e){return this.rotateOnAxis(br,e)}rotateY(e){return this.rotateOnAxis(xr,e)}rotateZ(e){return this.rotateOnAxis(Sr,e)}translateOnAxis(e,t){return pr.copy(e).applyQuaternion(this.quaternion),this.position.add(pr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(br,e)}translateY(e){return this.translateOnAxis(xr,e)}translateZ(e){return this.translateOnAxis(Sr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?gr.copy(e):gr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hr.lookAt(_r,gr,this.up):hr.lookAt(gr,_r,this.up),this.quaternion.setFromRotationMatrix(hr),r&&(hr.extractRotation(r.matrixWorld),mr.setFromRotationMatrix(hr),this.quaternion.premultiply(mr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(console.error(`THREE.Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cr),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null):console.error(`THREE.Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wr),Er.child=e,this.dispatchEvent(Er),Er.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hr.multiply(e.parent.matrixWorld)),e.applyMatrix4(hr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cr),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,e,vr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,yr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(e=>({boxInitialized:e.boxInitialized,boxMin:e.box.min.toArray(),boxMax:e.box.max.toArray(),sphereInitialized:e.sphereInitialized,sphereRadius:e.sphere.radius,sphereCenter:e.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};Dr.DEFAULT_UP=new B(0,1,0),Dr.DEFAULT_MATRIX_AUTO_UPDATE=!0,Dr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Or=new B,kr=new B,Ar=new B,jr=new B,Mr=new B,Nr=new B,Pr=new B,Fr=new B,Ir=new B,Lr=new B,Rr=new bn,zr=new bn,Br=new bn,Vr=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Or.subVectors(e,t),r.cross(Or);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Or.subVectors(r,t),kr.subVectors(n,t),Ar.subVectors(e,t);let a=Or.dot(Or),o=Or.dot(kr),s=Or.dot(Ar),c=kr.dot(kr),l=kr.dot(Ar),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,jr)!==null&&jr.x>=0&&jr.y>=0&&jr.x+jr.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,jr)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,jr.x),s.addScaledVector(a,jr.y),s.addScaledVector(o,jr.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Rr.setScalar(0),zr.setScalar(0),Br.setScalar(0),Rr.fromBufferAttribute(e,t),zr.fromBufferAttribute(e,n),Br.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Rr,i.x),a.addScaledVector(zr,i.y),a.addScaledVector(Br,i.z),a}static isFrontFacing(e,t,n,r){return Or.subVectors(n,t),kr.subVectors(e,t),Or.cross(kr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Or.subVectors(this.c,this.b),kr.subVectors(this.a,this.b),Or.cross(kr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Mr.subVectors(r,n),Nr.subVectors(i,n),Fr.subVectors(e,n);let s=Mr.dot(Fr),c=Nr.dot(Fr);if(s<=0&&c<=0)return t.copy(n);Ir.subVectors(e,r);let l=Mr.dot(Ir),u=Nr.dot(Ir);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(Mr,a);Lr.subVectors(e,i);let f=Mr.dot(Lr),p=Nr.dot(Lr);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Nr,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Pr.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Pr,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Mr,a).addScaledVector(Nr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hr={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Ur={h:0,s:0,l:0},Wr={h:0,s:0,l:0};function Gr(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var H=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,z.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=z.workingColorSpace){return this.r=e,this.g=t,this.b=n,z.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=z.workingColorSpace){if(e=kt(e,1),t=Ot(t,0,1),n=Ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Gr(i,r,e+1/3),this.g=Gr(i,r,e),this.b=Gr(i,r,e-1/3)}return z.toWorkingColorSpace(this,r),this}setStyle(e,t=mt){function n(t){t!==void 0&&parseFloat(t)<1&&console.warn(`THREE.Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn(`THREE.Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);console.warn(`THREE.Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mt){let n=Hr[e.toLowerCase()];return n===void 0?console.warn(`THREE.Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=on(e.r),this.g=on(e.g),this.b=on(e.b),this}copyLinearToSRGB(e){return this.r=sn(e.r),this.g=sn(e.g),this.b=sn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mt){return z.fromWorkingColorSpace(Kr.copy(this),e),Math.round(Ot(Kr.r*255,0,255))*65536+Math.round(Ot(Kr.g*255,0,255))*256+Math.round(Ot(Kr.b*255,0,255))}getHexString(e=mt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=z.workingColorSpace){z.fromWorkingColorSpace(Kr.copy(this),t);let n=Kr.r,r=Kr.g,i=Kr.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=z.workingColorSpace){return z.fromWorkingColorSpace(Kr.copy(this),t),e.r=Kr.r,e.g=Kr.g,e.b=Kr.b,e}getStyle(e=mt){z.fromWorkingColorSpace(Kr.copy(this),e);let t=Kr.r,n=Kr.g,r=Kr.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Ur),this.setHSL(Ur.h+e,Ur.s+t,Ur.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ur),e.getHSL(Wr);let n=Mt(Ur.h,Wr.h,t),r=Mt(Ur.s,Wr.s,t),i=Mt(Ur.l,Wr.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kr=new H;H.NAMES=Hr;var qr=0,Jr=class extends St{static get type(){return`Material`}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qr++}),this.uuid=Dt(),this.name=``,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new H(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vt,this.stencilZFail=vt,this.stencilZPass=vt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn(`Material: onBuild() has been removed.`)}},Yr=class extends Jr{static get type(){return`MeshBasicMaterial`}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new H(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ur,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Xr=new B,Zr=new L,Qr=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=yt,this.updateRanges=[],this.gpuType=me,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Zr.fromBufferAttribute(this,t),Zr.applyMatrix3(e),this.setXY(t,Zr.x,Zr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xr.fromBufferAttribute(this,t),Xr.applyMatrix3(e),this.setXYZ(t,Xr.x,Xr.y,Xr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xr.fromBufferAttribute(this,t),Xr.applyMatrix4(e),this.setXYZ(t,Xr.x,Xr.y,Xr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xr.fromBufferAttribute(this,t),Xr.applyNormalMatrix(e),this.setXYZ(t,Xr.x,Xr.y,Xr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xr.fromBufferAttribute(this,t),Xr.transformDirection(e),this.setXYZ(t,Xr.x,Xr.y,Xr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=qt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Jt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qt(t,this.array)),t}setX(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qt(t,this.array)),t}setY(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qt(t,this.array)),t}setW(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array),r=Jt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array),r=Jt(r,this.array),i=Jt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},$r=class extends Qr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ei=class extends Qr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},U=class extends Qr{constructor(e,t,n){super(new Float32Array(e),t,n)}},ti=0,ni=new V,ri=new Dr,ii=new B,ai=new On,oi=new On,si=new B,ci=class e extends St{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ti++}),this.uuid=Dt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Zt(e)?ei:$r)(e,1):e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new R().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,t,n){return ni.makeTranslation(e,t,n),this.applyMatrix4(ni),this}scale(e,t,n){return ni.makeScale(e,t,n),this.applyMatrix4(ni),this}lookAt(e){return ri.lookAt(e),ri.updateMatrix(),this.applyMatrix4(ri.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ii).negate(),this.translate(ii.x,ii.y,ii.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new U(t,3))}else{for(let n=0,r=t.count;n<r;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn(`THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ai.setFromBufferAttribute(n),this.morphTargetsRelative?(si.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(si),si.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(si)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error(`THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(ai.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];oi.setFromBufferAttribute(n),this.morphTargetsRelative?(si.addVectors(ai.min,oi.min),ai.expandByPoint(si),si.addVectors(ai.max,oi.max),ai.expandByPoint(si)):(ai.expandByPoint(oi.min),ai.expandByPoint(oi.max))}ai.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)si.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(si));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)si.fromBufferAttribute(a,t),o&&(ii.fromBufferAttribute(e,t),si.add(ii)),r=Math.max(r,n.distanceToSquared(si))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error(`THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new Qr(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let c=new B,l=new B,u=new B,d=new L,f=new L,p=new L,m=new B,h=new B;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new B,y=new B,b=new B,x=new B;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new Qr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)si.fromBufferAttribute(e,t),si.normalize(),e.setXYZ(t,si.x,si.y,si.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Qr(a,r,i)}if(this.index===null)return console.warn(`THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.6,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},li=new V,ui=new er,di=new Kn,fi=new B,pi=new B,mi=new B,hi=new B,gi=new B,_i=new B,vi=new B,yi=new B,bi=class extends Dr{constructor(e=new ci,t=new Yr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){_i.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(gi.fromBufferAttribute(s,e),a?_i.addScaledVector(gi,r):_i.addScaledVector(gi.sub(t),r))}t.add(_i)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),di.copy(n.boundingSphere),di.applyMatrix4(i),ui.copy(e.ray).recast(e.near),di.containsPoint(ui.origin)===!1&&(ui.intersectSphere(di,fi)===null||ui.origin.distanceToSquared(fi)>(e.far-e.near)**2)||(li.copy(i).invert(),ui.copy(e.ray).applyMatrix4(li),(n.boundingBox===null||ui.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ui)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Si(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Si(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Si(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Si(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function xi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;yi.copy(s),yi.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(yi);return l<n.near||l>n.far?null:{distance:l,point:yi.clone(),object:e}}function Si(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,pi),e.getVertexPosition(c,mi),e.getVertexPosition(l,hi);let u=xi(e,t,n,r,pi,mi,hi,vi);if(u){let e=new B;Vr.getBarycoord(vi,pi,mi,hi,e),i&&(u.uv=Vr.getInterpolatedAttribute(i,s,c,l,e,new L)),a&&(u.uv1=Vr.getInterpolatedAttribute(a,s,c,l,e,new L)),o&&(u.normal=Vr.getInterpolatedAttribute(o,s,c,l,e,new B),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new B,materialIndex:0};Vr.getNormal(pi,mi,hi,t.normal),u.face=t,u.barycoord=e}return u}var Ci=class e extends ci{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new U(c,3)),this.setAttribute(`normal`,new U(l,3)),this.setAttribute(`uv`,new U(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function wi(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function Ti(e){let t={};for(let n=0;n<e.length;n++){let r=wi(e[n]);for(let e in r)t[e]=r[e]}return t}function Ei(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Di(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:z.workingColorSpace}var Oi={clone:wi,merge:Ti},ki=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ai=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ji=class extends Jr{static get type(){return`ShaderMaterial`}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ki,this.fragmentShader=Ai,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wi(e.uniforms),this.uniformsGroups=Ei(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Mi=class extends Dr{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new V,this.projectionMatrix=new V,this.projectionMatrixInverse=new V,this.coordinateSystem=xt}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ni=new B,Pi=new L,Fi=new L,Ii=class extends Mi{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Et*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Tt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Et*2*Math.atan(Math.tan(Tt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z)}getViewSize(e,t){return this.getViewBounds(e,Pi,Fi),t.subVectors(Fi,Pi)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Tt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Li=-90,Ri=1,zi=class extends Dr{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ii(Li,Ri,e,t);r.layers=this.layers,this.add(r);let i=new Ii(Li,Ri,e,t);i.layers=this.layers,this.add(i);let a=new Ii(Li,Ri,e,t);a.layers=this.layers,this.add(a);let o=new Ii(Li,Ri,e,t);o.layers=this.layers,this.add(o);let s=new Ii(Li,Ri,e,t);s.layers=this.layers,this.add(s);let c=new Ii(Li,Ri,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,i),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,s),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Bi=class extends yn{constructor(e,t,n,r,i,a,o,s,c,l){e=e===void 0?[]:e,t=t===void 0?301:t,super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Vi=class extends Sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Bi(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter===void 0?ae:t.minFilter}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Ci(5,5,5),i=new ji({name:`CubemapFromEquirect`,uniforms:wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new bi(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=ae),new zi(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Hi=new B,Ui=new B,Wi=new R,Gi=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Hi.subVectors(n,t).cross(Ui.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Hi),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Wi.getNormalMatrix(e),r=this.coplanarPoint(Hi).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ki=new Kn,qi=new B,Ji=class{constructor(e=new Gi,t=new Gi,n=new Gi,r=new Gi,i=new Gi,a=new Gi){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xt){let n=this.planes,r=e.elements,i=r[0],a=r[1],o=r[2],s=r[3],c=r[4],l=r[5],u=r[6],d=r[7],f=r[8],p=r[9],m=r[10],h=r[11],g=r[12],_=r[13],v=r[14],y=r[15];if(n[0].setComponents(s-i,d-c,h-f,y-g).normalize(),n[1].setComponents(s+i,d+c,h+f,y+g).normalize(),n[2].setComponents(s+a,d+l,h+p,y+_).normalize(),n[3].setComponents(s-a,d-l,h-p,y-_).normalize(),n[4].setComponents(s-o,d-u,h-m,y-v).normalize(),t===2e3)n[5].setComponents(s+o,d+u,h+m,y+v).normalize();else if(t===2001)n[5].setComponents(o,u,m,v).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(e){return Ki.center.set(0,0,0),Ki.radius=.7071067811865476,Ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(qi.x=r.normal.x>0?e.max.x:e.min.x,qi.y=r.normal.y>0?e.max.y:e.min.y,qi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(qi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Yi(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Xi(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Zi=class e extends ci{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new U(p,3)),this.setAttribute(`normal`,new U(m,3)),this.setAttribute(`uv`,new U(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},W={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},G={common:{diffuse:{value:new H(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new R},alphaMap:{value:null},alphaMapTransform:{value:new R},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new R}},envmap:{envMap:{value:null},envMapRotation:{value:new R},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new R}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new R}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new R},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new R},normalScale:{value:new L(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new R},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new R}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new R}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new R}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new H(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new H(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new R},alphaTest:{value:0},uvTransform:{value:new R}},sprite:{diffuse:{value:new H(0xffffff)},opacity:{value:1},center:{value:new L(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new R},alphaMap:{value:null},alphaMapTransform:{value:new R},alphaTest:{value:0}}},Qi={basic:{uniforms:Ti([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.fog]),vertexShader:W.meshbasic_vert,fragmentShader:W.meshbasic_frag},lambert:{uniforms:Ti([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new H(0)}}]),vertexShader:W.meshlambert_vert,fragmentShader:W.meshlambert_frag},phong:{uniforms:Ti([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new H(0)},specular:{value:new H(1118481)},shininess:{value:30}}]),vertexShader:W.meshphong_vert,fragmentShader:W.meshphong_frag},standard:{uniforms:Ti([G.common,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.roughnessmap,G.metalnessmap,G.fog,G.lights,{emissive:{value:new H(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:W.meshphysical_vert,fragmentShader:W.meshphysical_frag},toon:{uniforms:Ti([G.common,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.gradientmap,G.fog,G.lights,{emissive:{value:new H(0)}}]),vertexShader:W.meshtoon_vert,fragmentShader:W.meshtoon_frag},matcap:{uniforms:Ti([G.common,G.bumpmap,G.normalmap,G.displacementmap,G.fog,{matcap:{value:null}}]),vertexShader:W.meshmatcap_vert,fragmentShader:W.meshmatcap_frag},points:{uniforms:Ti([G.points,G.fog]),vertexShader:W.points_vert,fragmentShader:W.points_frag},dashed:{uniforms:Ti([G.common,G.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:W.linedashed_vert,fragmentShader:W.linedashed_frag},depth:{uniforms:Ti([G.common,G.displacementmap]),vertexShader:W.depth_vert,fragmentShader:W.depth_frag},normal:{uniforms:Ti([G.common,G.bumpmap,G.normalmap,G.displacementmap,{opacity:{value:1}}]),vertexShader:W.meshnormal_vert,fragmentShader:W.meshnormal_frag},sprite:{uniforms:Ti([G.sprite,G.fog]),vertexShader:W.sprite_vert,fragmentShader:W.sprite_frag},background:{uniforms:{uvTransform:{value:new R},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:W.background_vert,fragmentShader:W.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new R}},vertexShader:W.backgroundCube_vert,fragmentShader:W.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:W.cube_vert,fragmentShader:W.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:W.equirect_vert,fragmentShader:W.equirect_frag},distanceRGBA:{uniforms:Ti([G.common,G.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:W.distanceRGBA_vert,fragmentShader:W.distanceRGBA_frag},shadow:{uniforms:Ti([G.lights,G.fog,{color:{value:new H(0)},opacity:{value:1}}]),vertexShader:W.shadow_vert,fragmentShader:W.shadow_frag}};Qi.physical={uniforms:Ti([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new R},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new R},clearcoatNormalScale:{value:new L(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new R},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new R},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new R},sheen:{value:0},sheenColor:{value:new H(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new R},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new R},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new R},transmissionSamplerSize:{value:new L},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new R},attenuationDistance:{value:0},attenuationColor:{value:new H(0)},specularColor:{value:new H(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new R},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new R},anisotropyVector:{value:new L},anisotropyMap:{value:null},anisotropyMapTransform:{value:new R}}]),vertexShader:W.meshphysical_vert,fragmentShader:W.meshphysical_frag};var $i={r:0,b:0,g:0},ea=new ur,ta=new V;function na(e,t,n,r,i,a,o){let s=new H(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let r=e.isScene===!0?e.background:null;return r&&r.isTexture&&(r=(e.backgroundBlurriness>0?n:t).get(r)),r}function h(t){let n=!1,i=m(t);i===null?_(s,c):i&&i.isColor&&(_(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(t,n){let r=m(n);r&&(r.isCubeTexture||r.mapping===306)?(u===void 0&&(u=new bi(new Ci(1,1,1),new ji({name:`BackgroundCubeMaterial`,uniforms:wi(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),ea.copy(n.backgroundRotation),ea.x*=-1,ea.y*=-1,ea.z*=-1,r.isCubeTexture&&r.isRenderTargetTexture===!1&&(ea.y*=-1,ea.z*=-1),u.material.uniforms.envMap.value=r,u.material.uniforms.flipEnvMap.value=r.isCubeTexture&&r.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ta.makeRotationFromEuler(ea)),u.material.toneMapped=z.getTransfer(r.colorSpace)!==_t,(d!==r||f!==r.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):r&&r.isTexture&&(l===void 0&&(l=new bi(new Zi(2,2),new ji({name:`BackgroundMaterial`,uniforms:wi(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=r,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=z.getTransfer(r.colorSpace)!==_t,r.matrixAutoUpdate===!0&&r.updateMatrix(),l.material.uniforms.uvTransform.value.copy(r.matrix),(d!==r||f!==r.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))}function _(t,n){t.getRGB($i,Di(e)),r.buffers.color.setClear($i.r,$i.g,$i.b,n,o)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,_(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,_(s,c)},render:h,addToRenderList:g}}function ra(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n){let i=n.wireframe===!0,a=r[e.id];a===void 0&&(a={},r[e.id]=a);let o=a[t.id];o===void 0&&(o={},a[t.id]=o);let s=o[i];return s===void 0&&(s=f(c()),o[i]=s),s}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){w();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n)u(n[e].object),delete n[e];delete t[e]}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n)u(n[e].object),delete n[e];delete t[e]}delete r[e.id]}function C(e){for(let t in r){let n=r[t];if(n[e.id]===void 0)continue;let i=n[e.id];for(let e in i)u(i[e].object),delete i[e];delete n[e.id]}}function w(){T(),o=!0,a!==i&&(a=i,l(a.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:w,resetDefaultState:T,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function ia(e,t,n){let r;function i(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=i,this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)},this.renderMultiDrawInstances=function(e,a,o,s){if(o===0)return;let c=t.get(`WEBGL_multi_draw`);if(c===null)for(let t=0;t<e.length;t++)i(e[t],a[t],s[t]);else{c.multiDrawArraysInstancedWEBGL(r,e,0,a,0,s,0,o);let t=0;for(let e=0;e<o;e++)t+=a[e]*s[e];n.update(t,r,1)}}}function aa(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(console.warn(`THREE.WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reverseDepthBuffer===!0&&t.has(`EXT_clip_control`),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=m>0,S=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:x,maxSamples:S}}function oa(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Gi,s=new R,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function sa(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(r){if(r&&r.isTexture){let a=r.mapping;if(a===303||a===304){if(t.has(r))return n(t.get(r).texture,r.mapping);{let a=r.image;if(a&&a.height>0){let o=new Vi(a.height);return o.fromEquirectangularTexture(e,r),t.set(r,o),r.addEventListener(`dispose`,i),n(o.texture,r.mapping)}return null}}}return r}function i(e){let n=e.target;n.removeEventListener(`dispose`,i);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function a(){t=new WeakMap}return{get:r,dispose:a}}var ca=class extends Mi{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},la=4,ua=[.125,.215,.35,.446,.526,.582],da=20,fa=new ca,pa=new H,ma=null,ha=0,ga=0,_a=!1,va=(1+Math.sqrt(5))/2,ya=1/va,ba=[new B(-va,ya,0),new B(va,ya,0),new B(-ya,0,va),new B(ya,0,va),new B(0,va,-ya),new B(0,va,ya),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],xa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){ma=this._renderer.getRenderTarget(),ha=this._renderer.getActiveCubeFace(),ga=this._renderer.getActiveMipmapLevel(),_a=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let i=this._allocateTargets();return i.depthBuffer=!0,this._sceneToCubeUV(e,n,r,i),t>0&&this._blur(i,0,0,t),this._applyPMREM(i),this._cleanup(i),i}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Da(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ea(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ma,ha,ga),this._renderer.xr.enabled=_a,e.scissorTest=!1,wa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ma=this._renderer.getRenderTarget(),ha=this._renderer.getActiveCubeFace(),ga=this._renderer.getActiveMipmapLevel(),_a=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ae,minFilter:ae,generateMipmaps:!1,type:he,format:xe,colorSpace:ht,depthBuffer:!1},r=Ca(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ca(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sa(r)),this._blurMaterial=Ta(r,e,t)}return r}_compileMaterial(e){let t=new bi(this._lodPlanes[0],e);this._renderer.compile(t,fa)}_sceneToCubeUV(e,t,n,r){let i=new Ii(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],s=this._renderer,c=s.autoClear,l=s.toneMapping;s.getClearColor(pa),s.toneMapping=0,s.autoClear=!1;let u=new Yr({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),d=new bi(new Ci,u),f=!1,p=e.background;p?p.isColor&&(u.color.copy(p),e.background=null,f=!0):(u.color.copy(pa),f=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(i.up.set(0,a[t],0),i.lookAt(o[t],0,0)):n===1?(i.up.set(0,0,a[t]),i.lookAt(0,o[t],0)):(i.up.set(0,a[t],0),i.lookAt(0,0,o[t]));let c=this._cubeSize;wa(r,n*c,t>2?c:0,c,c),s.setRenderTarget(r),f&&s.render(d,i),s.render(e,i)}d.geometry.dispose(),d.material.dispose(),s.toneMapping=l,s.autoClear=c,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Da()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ea());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new bi(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;wa(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,fa)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let t=1;t<r;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),i=ba[(r-t-1)%ba.length];this._blur(e,t-1,t,n,i)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let l=new bi(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):da;m>da&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${da}`);let h=[],g=0;for(let e=0;e<da;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];wa(t,3*v*(r>_-la?r-_+la:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,fa)}};function Sa(e){let t=[],n=[],r=[],i=e,a=e-la+1+ua.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-la?s=ua[o-e+la-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new ci;h.setAttribute(`position`,new Qr(f,3)),h.setAttribute(`uv`,new Qr(p,2)),h.setAttribute(`faceIndex`,new Qr(m,1)),t.push(h),i>la&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}function Ca(e,t,n){let r=new Sn(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function wa(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function Ta(e,t,n){let r=new Float32Array(da),i=new B(0,1,0);return new ji({name:`SphericalGaussianBlur`,defines:{n:da,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Oa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ea(){return new ji({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:Oa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Da(){return new ji({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Oa(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function ka(e){let t=new WeakMap,n=null;function r(r){if(r&&r.isTexture){let o=r.mapping,s=o===303||o===304,c=o===301||o===302;if(s||c){let o=t.get(r),l=o===void 0?0:o.texture.pmremVersion;if(r.isRenderTargetTexture&&r.pmremVersion!==l)return n===null&&(n=new xa(e)),o=s?n.fromEquirectangular(r,o):n.fromCubemap(r,o),o.texture.pmremVersion=r.pmremVersion,t.set(r,o),o.texture;if(o!==void 0)return o.texture;{let l=r.image;return s&&l&&l.height>0||c&&l&&i(l)?(n===null&&(n=new xa(e)),o=s?n.fromEquirectangular(r):n.fromCubemap(r),o.texture.pmremVersion=r.pmremVersion,t.set(r,o),r.addEventListener(`dispose`,a),o.texture):null}}}return r}function i(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:o}}function Aa(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&tn(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function ja(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);for(let e in s.morphAttributes){let n=s.morphAttributes[e];for(let e=0,r=n.length;e<r;e++)t.remove(n[e])}s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER);let i=n.morphAttributes;for(let n in i){let r=i[n];for(let n=0,i=r.length;n<i;n++)t.update(r[n],e.ARRAY_BUFFER)}}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(Zt(n)?ei:$r)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function Ma(e,t,n){let r,i,a;function o(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))}this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=o,this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)},this.renderMultiDrawInstances=function(e,s,c,l){if(c===0)return;let u=t.get(`WEBGL_multi_draw`);if(u===null)for(let t=0;t<e.length;t++)o(e[t]/a,s[t],l[t]);else{u.multiDrawElementsInstancedWEBGL(r,s,0,i,e,0,l,0,c);let t=0;for(let e=0;e<c;e++)t+=s[e]*l[e];n.update(t,r,1)}}}function Na(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Pa(e,t,n){let r=new WeakMap,i=new bn;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Cn(h,p,m,u);g.type=me,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new L(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Fa(e,t,n,r){let i=new WeakMap;function a(a){let o=r.render.frame,c=a.geometry,l=t.get(a,c);if(i.get(l)!==o&&(t.update(l),i.set(l,o)),a.isInstancedMesh&&(a.hasEventListener(`dispose`,s)===!1&&a.addEventListener(`dispose`,s),i.get(a)!==o&&(n.update(a.instanceMatrix,e.ARRAY_BUFFER),a.instanceColor!==null&&n.update(a.instanceColor,e.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let e=a.skeleton;i.get(e)!==o&&(e.update(),i.set(e,o))}return l}function o(){i=new WeakMap}function s(e){let t=e.target;t.removeEventListener(`dispose`,s),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:a,dispose:o}}var Ia=class extends yn{constructor(e,t,n,r,i,a,o,s,c,l=F){if(l!==1026&&l!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);n===void 0&&l===1026&&(n=pe),n===void 0&&l===1027&&(n=ve),super(null,r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o===void 0?M:o,this.minFilter=s===void 0?M:s,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},La=new yn,Ra=new Ia(1,1),za=new Cn,Ba=new wn,Va=new Bi,Ha=[],Ua=[],Wa=new Float32Array(16),Ga=new Float32Array(9),Ka=new Float32Array(4);function qa(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Ha[i];if(a===void 0&&(a=new Float32Array(i),Ha[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Ja(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Ya(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Xa(e,t){let n=Ua[t];n===void 0&&(n=new Int32Array(t),Ua[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Za(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Qa(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ja(n,t))return;e.uniform2fv(this.addr,t),Ya(n,t)}}function $a(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ja(n,t))return;e.uniform3fv(this.addr,t),Ya(n,t)}}function eo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ja(n,t))return;e.uniform4fv(this.addr,t),Ya(n,t)}}function to(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ja(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ya(n,t)}else{if(Ja(n,r))return;Ka.set(r),e.uniformMatrix2fv(this.addr,!1,Ka),Ya(n,r)}}function no(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ja(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ya(n,t)}else{if(Ja(n,r))return;Ga.set(r),e.uniformMatrix3fv(this.addr,!1,Ga),Ya(n,r)}}function ro(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ja(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ya(n,t)}else{if(Ja(n,r))return;Wa.set(r),e.uniformMatrix4fv(this.addr,!1,Wa),Ya(n,r)}}function io(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ao(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ja(n,t))return;e.uniform2iv(this.addr,t),Ya(n,t)}}function oo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ja(n,t))return;e.uniform3iv(this.addr,t),Ya(n,t)}}function so(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ja(n,t))return;e.uniform4iv(this.addr,t),Ya(n,t)}}function co(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function lo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ja(n,t))return;e.uniform2uiv(this.addr,t),Ya(n,t)}}function uo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ja(n,t))return;e.uniform3uiv(this.addr,t),Ya(n,t)}}function fo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ja(n,t))return;e.uniform4uiv(this.addr,t),Ya(n,t)}}function po(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(Ra.compareFunction=515,a=Ra):a=La,n.setTexture2D(t||a,i)}function mo(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Ba,i)}function ho(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||Va,i)}function go(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||za,i)}function _o(e){switch(e){case 5126:return Za;case 35664:return Qa;case 35665:return $a;case 35666:return eo;case 35674:return to;case 35675:return no;case 35676:return ro;case 5124:case 35670:return io;case 35667:case 35671:return ao;case 35668:case 35672:return oo;case 35669:case 35673:return so;case 5125:return co;case 36294:return lo;case 36295:return uo;case 36296:return fo;case 35678:case 36198:case 36298:case 36306:case 35682:return po;case 35679:case 36299:case 36307:return mo;case 35680:case 36300:case 36308:case 36293:return ho;case 36289:case 36303:case 36311:case 36292:return go}}function vo(e,t){e.uniform1fv(this.addr,t)}function yo(e,t){let n=qa(t,this.size,2);e.uniform2fv(this.addr,n)}function bo(e,t){let n=qa(t,this.size,3);e.uniform3fv(this.addr,n)}function xo(e,t){let n=qa(t,this.size,4);e.uniform4fv(this.addr,n)}function So(e,t){let n=qa(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Co(e,t){let n=qa(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function wo(e,t){let n=qa(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function To(e,t){e.uniform1iv(this.addr,t)}function Eo(e,t){e.uniform2iv(this.addr,t)}function Do(e,t){e.uniform3iv(this.addr,t)}function Oo(e,t){e.uniform4iv(this.addr,t)}function ko(e,t){e.uniform1uiv(this.addr,t)}function Ao(e,t){e.uniform2uiv(this.addr,t)}function jo(e,t){e.uniform3uiv(this.addr,t)}function Mo(e,t){e.uniform4uiv(this.addr,t)}function No(e,t,n){let r=this.cache,i=t.length,a=Xa(n,i);Ja(r,a)||(e.uniform1iv(this.addr,a),Ya(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||La,a[e])}function Po(e,t,n){let r=this.cache,i=t.length,a=Xa(n,i);Ja(r,a)||(e.uniform1iv(this.addr,a),Ya(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Ba,a[e])}function Fo(e,t,n){let r=this.cache,i=t.length,a=Xa(n,i);Ja(r,a)||(e.uniform1iv(this.addr,a),Ya(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||Va,a[e])}function Io(e,t,n){let r=this.cache,i=t.length,a=Xa(n,i);Ja(r,a)||(e.uniform1iv(this.addr,a),Ya(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||za,a[e])}function Lo(e){switch(e){case 5126:return vo;case 35664:return yo;case 35665:return bo;case 35666:return xo;case 35674:return So;case 35675:return Co;case 35676:return wo;case 5124:case 35670:return To;case 35667:case 35671:return Eo;case 35668:case 35672:return Do;case 35669:case 35673:return Oo;case 5125:return ko;case 36294:return Ao;case 36295:return jo;case 36296:return Mo;case 35678:case 36198:case 36298:case 36306:case 35682:return No;case 35679:case 36299:case 36307:return Po;case 35680:case 36300:case 36308:case 36293:return Fo;case 36289:case 36303:case 36311:case 36292:return Io}}var Ro=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=_o(t.type)}},zo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Lo(t.type)}},Bo=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Vo=/(\w+)(\])?(\[|\.)?/g;function Ho(e,t){e.seq.push(t),e.map[t.id]=t}function Uo(e,t,n){let r=e.name,i=r.length;for(Vo.lastIndex=0;;){let a=Vo.exec(r),o=Vo.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Ho(n,l===void 0?new Ro(s,e,t):new zo(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Bo(s),Ho(n,e)),n=e}}}var Wo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Uo(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Go(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Ko=37297,qo=0;function Jo(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Yo=new R;function Xo(e){z._getMatrix(Yo,z.workingColorSpace,e);let t=`mat3( ${Yo.elements.map(e=>e.toFixed(4))} )`;switch(z.getTransfer(e)){case gt:return[t,`LinearTransferOETF`];case _t:return[t,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Zo(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=e.getShaderInfoLog(t).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Jo(e.getShaderSource(t),r)}return i}function Qo(e,t){let n=Xo(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}function $o(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`Cineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 7:n=`Neutral`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var es=new B;function ts(){return z.getLuminanceCoefficients(es),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${es.x.toFixed(4)}, ${es.y.toFixed(4)}, ${es.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function ns(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(as).join(`
`)}function rs(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function is(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function as(e){return e!==``}function os(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ss(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cs=/^[ \t]*#include +<([\w\d./]+)>/gm;function ls(e){return e.replace(cs,ds)}var us=new Map;function ds(e,t){let n=W[t];if(n===void 0){let e=us.get(t);if(e!==void 0)n=W[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return ls(n)}var fs=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ps(e){return e.replace(fs,ms)}function ms(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function hs(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}function gs(e){let t=`SHADOWMAP_TYPE_BASIC`;return e.shadowMapType===1?t=`SHADOWMAP_TYPE_PCF`:e.shadowMapType===2?t=`SHADOWMAP_TYPE_PCF_SOFT`:e.shadowMapType===3&&(t=`SHADOWMAP_TYPE_VSM`),t}function _s(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}function vs(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t}function ys(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}function bs(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function xs(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=gs(n),l=_s(n),u=vs(n),d=ys(n),f=bs(n),p=ns(n),m=rs(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(as).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(as).join(`
`),_.length>0&&(_+=`
`)):(g=[hs(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGDEPTHBUF`:``,n.reverseDepthBuffer?`#define USE_REVERSEDEPTHBUF`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(as).join(`
`),_=[hs(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor||n.batchingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGDEPTHBUF`:``,n.reverseDepthBuffer?`#define USE_REVERSEDEPTHBUF`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:W.tonemapping_pars_fragment,n.toneMapping===0?``:$o(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,W.colorspace_pars_fragment,Qo(`linearToOutputTexel`,n.outputColorSpace),ts(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(as).join(`
`)),o=ls(o),o=os(o,n),o=ss(o,n),s=ls(s),s=os(s,n),s=ss(s,n),o=ps(o),s=ps(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=Go(i,i.VERTEX_SHADER,y),S=Go(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.morphTargets===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h).trim(),r=i.getShaderInfoLog(x).trim(),a=i.getShaderInfoLog(S).trim(),o=!0,s=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(o=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=Zo(i,x,`vertex`),r=Zo(i,S,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+n+`
`+e+`
`+r)}}else n===``?(r===``||a===``)&&(s=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,n);s&&(t.diagnostics={runnable:o,programLog:n,vertexShader:{log:r,prefix:g},fragmentShader:{log:a,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new Wo(i,h),T=is(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,Ko)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=qo++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var Ss=0,Cs=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ws(e),t.set(e,n)),n}},ws=class{constructor(e){this.id=Ss++,this.code=e,this.usedTimes=0}};function Ts(e,t,n,r,i,a,o){let s=new dr,c=new Cs,l=new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}function g(a,s,u,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,x=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),S=x&&x.mapping===306?x.image.height:null,C=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision),p!==a.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`));let w=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,T=w===void 0?0:w.length,E=0;y.morphAttributes.position!==void 0&&(E=1),y.morphAttributes.normal!==void 0&&(E=2),y.morphAttributes.color!==void 0&&(E=3);let D,O,k,A;if(C){let e=Qi[C];D=e.vertexShader,O=e.fragmentShader}else D=a.vertexShader,O=a.fragmentShader,c.update(a),k=c.getVertexShaderID(a),A=c.getFragmentShaderID(a);let ee=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=_.isInstancedMesh===!0,ne=_.isBatchedMesh===!0,M=!!a.map,re=!!a.matcap,ie=!!x,ae=!!a.aoMap,oe=!!a.lightMap,se=!!a.bumpMap,ce=!!a.normalMap,le=!!a.displacementMap,ue=!!a.emissiveMap,de=!!a.metalnessMap,fe=!!a.roughnessMap,pe=a.anisotropy>0,me=a.clearcoat>0,he=a.dispersion>0,ge=a.iridescence>0,_e=a.sheen>0,ve=a.transmission>0,N=pe&&!!a.anisotropyMap,ye=me&&!!a.clearcoatMap,be=me&&!!a.clearcoatNormalMap,xe=me&&!!a.clearcoatRoughnessMap,P=ge&&!!a.iridescenceMap,Se=ge&&!!a.iridescenceThicknessMap,F=_e&&!!a.sheenColorMap,I=_e&&!!a.sheenRoughnessMap,Ce=!!a.specularMap,we=!!a.specularColorMap,Te=!!a.specularIntensityMap,Ee=ve&&!!a.transmissionMap,De=ve&&!!a.thicknessMap,Oe=!!a.gradientMap,ke=!!a.alphaMap,Ae=a.alphaTest>0,je=!!a.alphaHash,Me=!!a.extensions,Ne=0;a.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Ne=e.toneMapping);let Pe={shaderID:C,shaderType:a.type,shaderName:a.name,vertexShader:D,fragmentShader:O,defines:a.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,batching:ne,batchingColor:ne&&_._colorsTexture!==null,instancing:j,instancingColor:j&&_.instanceColor!==null,instancingMorph:j&&_.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:ht,alphaToCoverage:!!a.alphaToCoverage,map:M,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapCubeUVHeight:S,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:f&&le,emissiveMap:ue,normalMapObjectSpace:ce&&a.normalMapType===1,normalMapTangentSpace:ce&&a.normalMapType===0,metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:N,clearcoat:me,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,dispersion:he,iridescence:ge,iridescenceMap:P,iridescenceThicknessMap:Se,sheen:_e,sheenColorMap:F,sheenRoughnessMap:I,specularMap:Ce,specularColorMap:we,specularIntensityMap:Te,transmission:ve,transmissionMap:Ee,thicknessMap:De,gradientMap:Oe,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:ke,alphaTest:Ae,alphaHash:je,combine:a.combine,mapUv:M&&h(a.map.channel),aoMapUv:ae&&h(a.aoMap.channel),lightMapUv:oe&&h(a.lightMap.channel),bumpMapUv:se&&h(a.bumpMap.channel),normalMapUv:ce&&h(a.normalMap.channel),displacementMapUv:le&&h(a.displacementMap.channel),emissiveMapUv:ue&&h(a.emissiveMap.channel),metalnessMapUv:de&&h(a.metalnessMap.channel),roughnessMapUv:fe&&h(a.roughnessMap.channel),anisotropyMapUv:N&&h(a.anisotropyMap.channel),clearcoatMapUv:ye&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:be&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:P&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:F&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:I&&h(a.sheenRoughnessMap.channel),specularMapUv:Ce&&h(a.specularMap.channel),specularColorMapUv:we&&h(a.specularColorMap.channel),specularIntensityMapUv:Te&&h(a.specularIntensityMap.channel),transmissionMapUv:Ee&&h(a.transmissionMap.channel),thicknessMapUv:De&&h(a.thicknessMap.channel),alphaMapUv:ke&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(ce||pe),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!y.attributes.uv&&(M||ke),fog:!!v,useFog:a.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:a.flatShading===!0,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:te,skinning:_.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ne,decodeVideoTexture:M&&a.map.isVideoTexture===!0&&z.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&a.emissiveMap.isVideoTexture===!0&&z.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:Me&&a.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Me&&a.extensions.multiDraw===!0||ne)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return Pe.vertexUv1s=l.has(1),Pe.vertexUv2s=l.has(2),Pe.vertexUv3s=l.has(3),l.clear(),Pe}function _(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(v(n,t),y(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function v(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function y(e,t){s.disableAll(),t.supportsVertexTextures&&s.enable(0),t.instancing&&s.enable(1),t.instancingColor&&s.enable(2),t.instancingMorph&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),t.dispersion&&s.enable(20),t.batchingColor&&s.enable(21),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reverseDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),e.push(s.mask)}function b(e){let t=m[e.type],n;if(t){let e=Qi[t];n=Oi.clone(e.uniforms)}else n=e.uniforms;return n}function x(t,n){let r;for(let e=0,t=u.length;e<t;e++){let t=u[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new xs(e,n,t,a),u.push(r)),r}function S(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),e.destroy()}}function C(e){c.remove(e)}function w(){c.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:b,acquireProgram:x,releaseProgram:S,releaseShaderCache:C,programs:u,dispose:w}}function Es(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Ds(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Os(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ks(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}function s(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)}function c(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function l(e,t){n.length>1&&n.sort(e||Ds),r.length>1&&r.sort(t||Os),i.length>1&&i.sort(t||Os)}function u(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:s,unshift:c,finish:u,sort:l}}function As(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new ks,e.set(t,[i])):n>=r.length?(i=new ks,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function js(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new B,color:new H};break;case`SpotLight`:n={position:new B,direction:new B,color:new H,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new H,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new H,groundColor:new H};break;case`RectAreaLight`:n={color:new H,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}function Ms(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new L};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new L,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Ns=0;function Ps(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Fs(e){let t=new js,n=Ms(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new B);let i=new B,a=new V,o=new V;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(Ps);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=G.LTC_FLOAT_1,r.rectAreaLTC2=G.LTC_FLOAT_2):(r.rectAreaLTC1=G.LTC_HALF_1,r.rectAreaLTC2=G.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=Ns++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}}return{setup:s,setupView:c,state:r}}function Is(e){let t=new Fs(e),n=[],r=[];function i(e){l.camera=e,n.length=0,r.length=0}function a(e){n.push(e)}function o(e){r.push(e)}function s(){t.setup(n)}function c(e){t.setupView(n,e)}let l={lightsArray:n,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:s,setupLightsView:c,pushLight:a,pushShadow:o}}function Ls(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Is(e),t.set(n,[a])):r>=i.length?(a=new Is(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Rs=class extends Jr{static get type(){return`MeshDepthMaterial`}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ft,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zs=class extends Jr{static get type(){return`MeshDistanceMaterial`}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Bs=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vs=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Hs(e,t,n){let r=new Ji,i=new L,a=new L,o=new bn,s=new Rs({depthPacking:pt}),c=new zs,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new ji({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new L},radius:{value:4}},vertexShader:Bs,fragmentShader:Vs}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new ci;m.setAttribute(`position`,new Qr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new bi(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==3&&this.type===3,m=_===3&&this.type!==3;for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){console.warn(`THREE.WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let h=d.getFrameExtents();if(i.multiply(h),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/h.x),i.x=a.x*h.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/h.y),i.y=a.y*h.y,d.mapSize.y=a.y)),d.map===null||p===!0||m===!0){let e=this.type===3?{}:{minFilter:M,magFilter:M};d.map!==null&&d.map.dispose(),d.map=new Sn(i.x,i.y,e),d.map.texture.name=l.name+`.shadowMap`,d.camera.updateProjectionMatrix()}e.setRenderTarget(d.map),e.clear();let g=d.getViewportCount();for(let e=0;e<g;e++){let t=d.getViewport(e);o.set(a.x*t.x,a.y*t.y,a.x*t.z,a.y*t.w),f.viewport(o),d.updateMatrices(l,e),r=d.getFrustum(),b(n,s,d.camera,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new Sn(i.x,i.y)),f.uniforms.shadow_pass.value=n.map.texture,f.uniforms.resolution.value=n.mapSize,f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=y(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)b(c[e],i,a,o,s)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}var Us={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function Ws(e,t){function n(){let t=!1,n=new bn,r=null,i=new bn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let e=t.get(`EXT_clip_control`);r?e.clipControlEXT(e.LOWER_LEFT_EXT,e.ZERO_TO_ONE_EXT):e.clipControlEXT(e.LOWER_LEFT_EXT,e.NEGATIVE_ONE_TO_ONE_EXT);let n=o;o=null,this.setClear(n)}r=e},getReversed:function(){return r},setTest:function(t){t?ue(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Us[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(r&&(t=1-t),e.clearDepth(t),o=t)},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ue(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f=new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new H(0,0,0),w=0,T=!1,E=null,D=null,O=null,k=null,A=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,j=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),te=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ne)[1]),te=j>=1);let M=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new bn().fromArray(ie),se=new bn().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ue(e.DEPTH_TEST),o.setFunc(3),N(!1),ye(1),ue(e.CULL_FACE),_e(0);function ue(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function de(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function fe(t,n){return d[t]!==n&&(e.bindFramebuffer(t,n),d[t]=n,t===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=n),!0)}function pe(t,n){let r=p,i=!1;if(t){r=f.get(n),r===void 0&&(r=[],f.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function me(t){return m!==t&&(e.useProgram(t),m=t,!0)}let he={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};he[103]=e.MIN,he[104]=e.MAX;let ge={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function _e(t,n,r,i,a,o,s,c,l,u){if(t===0)h===!0&&(de(e.BLEND),h=!1);else if(h===!1&&(ue(e.BLEND),h=!0),t!==5){if(t!==g||u!==T){if((_!==100||b!==100)&&(e.blendEquation(e.FUNC_ADD),_=100,b=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}v=null,y=null,x=null,S=null,C.set(0,0,0),w=0,g=t,T=u}}else a=a||n,o=o||r,s=s||i,(n!==_||a!==b)&&(e.blendEquationSeparate(he[n],he[a]),_=n,b=a),(r!==v||i!==y||o!==x||s!==S)&&(e.blendFuncSeparate(ge[r],ge[i],ge[o],ge[s]),v=r,y=i,x=o,S=s),(c.equals(C)===!1||l!==w)&&(e.blendColor(c.r,c.g,c.b,l),C.copy(c),w=l),g=t,T=!1}function ve(t,n){t.side===2?de(e.CULL_FACE):ue(e.CULL_FACE);let r=t.side===1;n&&(r=!r),N(r),t.blending===1&&t.transparent===!1?_e(0):_e(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),xe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function N(t){E!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),E=t)}function ye(t){t===0?de(e.CULL_FACE):(ue(e.CULL_FACE),t!==D&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),D=t}function be(t){t!==O&&(te&&e.lineWidth(t),O=t)}function xe(t,n,r){t?(ue(e.POLYGON_OFFSET_FILL),(k!==n||A!==r)&&(e.polygonOffset(n,r),k=n,A=r)):de(e.POLYGON_OFFSET_FILL)}function P(t){t?ue(e.SCISSOR_TEST):de(e.SCISSOR_TEST)}function Se(t){t===void 0&&(t=e.TEXTURE0+ee-1),M!==t&&(e.activeTexture(t),M=t)}function F(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+ee-1:M);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function I(){let t=re[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ce(){try{e.compressedTexImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function we(){try{e.compressedTexImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Te(){try{e.texSubImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ee(){try{e.texSubImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function De(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Oe(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function ke(){try{e.texStorage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ae(){try{e.texStorage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function je(){try{e.texImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Me(){try{e.texImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ne(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function Pe(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function Fe(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Ie(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Le(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),u={},M=null,re={},d={},f=new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new H(0,0,0),w=0,T=!1,E=null,D=null,O=null,k=null,A=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ue,disable:de,bindFramebuffer:fe,drawBuffers:pe,useProgram:me,setBlending:_e,setMaterial:ve,setFlipSided:N,setCullFace:ye,setLineWidth:be,setPolygonOffset:xe,setScissorTest:P,activeTexture:Se,bindTexture:F,unbindTexture:I,compressedTexImage2D:Ce,compressedTexImage3D:we,texImage2D:je,texImage3D:Me,updateUBOMapping:Fe,uniformBlockBinding:Ie,texStorage2D:ke,texStorage3D:Ae,texSubImage2D:Te,texSubImage3D:Ee,compressedTexSubImage2D:De,compressedTexSubImage3D:Oe,scissor:Ne,viewport:Pe,reset:Le}}function Gs(e,t,n,r){let i=Ks(r);switch(n){case ye:case P:return e*t;case Se:return e*t*2;case Ce:case we:return e*t/i.components*i.byteLength;case Te:case Ee:return e*t*2/i.components*i.byteLength;case be:return e*t*3/i.components*i.byteLength;case xe:case De:return e*t*4/i.components*i.byteLength;case Oe:case ke:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ae:case je:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ne:case Fe:return Math.max(e,16)*Math.max(t,8)/4;case Me:case Pe:return Math.max(e,8)*Math.max(t,8)/2;case Ie:case Le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Re:case ze:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Be:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Ve:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case He:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Ue:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case We:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ge:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Ke:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case qe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Je:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ye:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Xe:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ze:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Qe:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case $e:case et:case tt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case it:case at:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Ks(e){switch(e){case ce:case le:return{byteLength:1,components:1};case de:case ue:case he:return{byteLength:2,components:1};case ge:case _e:return{byteLength:2,components:4};case pe:case fe:case me:return{byteLength:4,components:1};case N:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}function qs(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new L,u=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function m(e,t){return p?new OffscreenCanvas(e,t):Qt(`canvas`)}function h(e,t,n){let r=1,i=P(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);d===void 0&&(d=m(n,a));let o=t?m(n,a):d;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function g(e){return e.generateMipmaps}function _(t){e.generateMipmap(t)}function v(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function y(n,r,i,a,o=!1){if(n!==null){if(e[n]!==void 0)return e[n];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let s=r;if(r===e.RED&&(i===e.FLOAT&&(s=e.R32F),i===e.HALF_FLOAT&&(s=e.R16F),i===e.UNSIGNED_BYTE&&(s=e.R8)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.R8UI),i===e.UNSIGNED_SHORT&&(s=e.R16UI),i===e.UNSIGNED_INT&&(s=e.R32UI),i===e.BYTE&&(s=e.R8I),i===e.SHORT&&(s=e.R16I),i===e.INT&&(s=e.R32I)),r===e.RG&&(i===e.FLOAT&&(s=e.RG32F),i===e.HALF_FLOAT&&(s=e.RG16F),i===e.UNSIGNED_BYTE&&(s=e.RG8)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RG8UI),i===e.UNSIGNED_SHORT&&(s=e.RG16UI),i===e.UNSIGNED_INT&&(s=e.RG32UI),i===e.BYTE&&(s=e.RG8I),i===e.SHORT&&(s=e.RG16I),i===e.INT&&(s=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGB8UI),i===e.UNSIGNED_SHORT&&(s=e.RGB16UI),i===e.UNSIGNED_INT&&(s=e.RGB32UI),i===e.BYTE&&(s=e.RGB8I),i===e.SHORT&&(s=e.RGB16I),i===e.INT&&(s=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(s=e.RGBA16UI),i===e.UNSIGNED_INT&&(s=e.RGBA32UI),i===e.BYTE&&(s=e.RGBA8I),i===e.SHORT&&(s=e.RGBA16I),i===e.INT&&(s=e.RGBA32I)),r===e.RGB&&i===e.UNSIGNED_INT_5_9_9_9_REV&&(s=e.RGB9_E5),r===e.RGBA){let t=o?gt:z.getTransfer(a);i===e.FLOAT&&(s=e.RGBA32F),i===e.HALF_FLOAT&&(s=e.RGBA16F),i===e.UNSIGNED_BYTE&&(s=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT_4_4_4_4&&(s=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(s=e.RGB5_A1)}return(s===e.R16F||s===e.R32F||s===e.RG16F||s===e.RG32F||s===e.RGBA16F||s===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),s}function b(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,console.warn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function x(e,t){return g(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function S(e){let t=e.target;t.removeEventListener(`dispose`,S),w(t),t.isVideoTexture&&u.delete(t)}function C(e){let t=e.target;t.removeEventListener(`dispose`,C),E(t)}function w(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=f.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&T(e),Object.keys(i).length===0&&f.delete(n)}r.remove(e)}function T(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=f.get(i);delete a[n.__cacheKey],o.memory.textures--}function E(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(i[t])}r.remove(t)}let D=0;function O(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function k(t,i){let a=r.get(t);if(t.isVideoTexture&&be(t),t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`);else{de(a,t,i);return}}n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}let A={[te]:e.REPEAT,[j]:e.CLAMP_TO_EDGE,[ne]:e.MIRRORED_REPEAT},ee={[M]:e.NEAREST,[re]:e.NEAREST_MIPMAP_NEAREST,[ie]:e.NEAREST_MIPMAP_LINEAR,[ae]:e.LINEAR,[oe]:e.LINEAR_MIPMAP_NEAREST,[se]:e.LINEAR_MIPMAP_LINEAR},ce={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function le(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&console.warn(`THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,A[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,A[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,A[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ee[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ee[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ce[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ue(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,S));let i=n.source,a=f.get(i);a===void 0&&(a={},f.set(i,a));let s=O(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&T(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function de(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ue(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){n.activeTexture(e.TEXTURE0+s);let t=z.getPrimaries(z.workingColorSpace),r=o.colorSpace===``?null:z.getPrimaries(o.colorSpace),f=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=h(o.image,!1,i.maxTextureSize);p=xe(o,p);let m=a.convert(o.format,o.colorSpace),v=a.convert(o.type),S=y(o.internalFormat,m,v,o.colorSpace,o.isVideoTexture);le(c,o);let C,w=o.mipmaps,T=o.isVideoTexture!==!0,E=d.__version===void 0||l===!0,D=u.dataReady,O=x(o,p);if(o.isDepthTexture)S=b(o.format===I,o.type),E&&(T?n.texStorage2D(e.TEXTURE_2D,1,S,p.width,p.height):n.texImage2D(e.TEXTURE_2D,0,S,p.width,p.height,0,m,v,null));else if(o.isDataTexture){if(w.length>0){T&&E&&n.texStorage2D(e.TEXTURE_2D,O,S,w[0].width,w[0].height);for(let t=0,r=w.length;t<r;t++)C=w[t],T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,v,C.data):n.texImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,m,v,C.data);o.generateMipmaps=!1}else T?(E&&n.texStorage2D(e.TEXTURE_2D,O,S,p.width,p.height),D&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p.width,p.height,m,v,p.data)):n.texImage2D(e.TEXTURE_2D,0,S,p.width,p.height,0,m,v,p.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){T&&E&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,S,w[0].width,w[0].height,p.depth);for(let t=0,r=w.length;t<r;t++)if(C=w[t],o.format!==1023){if(m!==null){if(T){if(D){if(o.layerUpdates.size>0){let r=Gs(C.width,C.height,o.format,o.type);for(let i of o.layerUpdates){let a=C.data.subarray(i*r/C.data.BYTES_PER_ELEMENT,(i+1)*r/C.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,C.width,C.height,1,m,a)}o.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,C.width,C.height,p.depth,m,C.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,S,C.width,C.height,p.depth,0,C.data,0,0)}else console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else T?D&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,C.width,C.height,p.depth,m,v,C.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,S,C.width,C.height,p.depth,0,m,v,C.data)}else{T&&E&&n.texStorage2D(e.TEXTURE_2D,O,S,w[0].width,w[0].height);for(let t=0,r=w.length;t<r;t++)C=w[t],o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,v,C.data):n.texImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,m,v,C.data):m===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,C.data):n.compressedTexImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,C.data)}}else if(o.isDataArrayTexture){if(T){if(E&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,S,p.width,p.height,p.depth),D){if(o.layerUpdates.size>0){let t=Gs(p.width,p.height,o.format,o.type);for(let r of o.layerUpdates){let i=p.data.subarray(r*t/p.data.BYTES_PER_ELEMENT,(r+1)*t/p.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,p.width,p.height,1,m,v,i)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,p.width,p.height,p.depth,m,v,p.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,S,p.width,p.height,p.depth,0,m,v,p.data)}else if(o.isData3DTexture)T?(E&&n.texStorage3D(e.TEXTURE_3D,O,S,p.width,p.height,p.depth),D&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,p.width,p.height,p.depth,m,v,p.data)):n.texImage3D(e.TEXTURE_3D,0,S,p.width,p.height,p.depth,0,m,v,p.data);else if(o.isFramebufferTexture){if(E){if(T)n.texStorage2D(e.TEXTURE_2D,O,S,p.width,p.height);else{let t=p.width,r=p.height;for(let i=0;i<O;i++)n.texImage2D(e.TEXTURE_2D,i,S,t,r,0,m,v,null),t>>=1,r>>=1}}}else if(w.length>0){if(T&&E){let t=P(w[0]);n.texStorage2D(e.TEXTURE_2D,O,S,t.width,t.height)}for(let t=0,r=w.length;t<r;t++)C=w[t],T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m,v,C):n.texImage2D(e.TEXTURE_2D,t,S,m,v,C);o.generateMipmaps=!1}else if(T){if(E){let t=P(p);n.texStorage2D(e.TEXTURE_2D,O,S,t.width,t.height)}D&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,m,v,p)}else n.texImage2D(e.TEXTURE_2D,0,S,m,v,p);g(o)&&_(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function fe(t,o,s){if(o.image.length!==6)return;let c=ue(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=z.getPrimaries(z.workingColorSpace),r=o.colorSpace===``?null:z.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=h(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=xe(o,m[e]);let v=m[0],b=a.convert(o.format,o.colorSpace),S=a.convert(o.type),C=y(o.internalFormat,b,S,o.colorSpace),w=o.isVideoTexture!==!0,T=u.__version===void 0||c===!0,E=l.dataReady,D=x(o,v);le(e.TEXTURE_CUBE_MAP,o);let O;if(f){w&&T&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,v.width,v.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];o.format===1023?w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,b,S,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,b,S,i.data):b===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):w?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,b,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,i.data)}}}else{if(O=o.mipmaps,w&&T){O.length>0&&D++;let t=P(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,t.width,t.height)}for(let t=0;t<6;t++)if(p){w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,b,S,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,m[t].width,m[t].height,0,b,S,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,b,S,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,i.width,i.height,0,b,S,i.data)}}else{w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,b,S,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,b,S,m[t]);for(let r=0;r<O.length;r++){let i=O[r];w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,b,S,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,b,S,i.image[t])}}}g(o)&&_(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=y(o.internalFormat,d,f,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,N(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function me(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=b(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=N(n);ye(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,l,o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,l,o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=y(o.internalFormat,c,l,o.colorSpace),d=N(n);r&&ye(n)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,d,u,n.width,n.height):ye(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,d,u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function he(t,i){if(i&&i.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let a=r.get(i.depthTexture);a.__renderTarget=i,a.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),k(i.depthTexture,0);let o=a.__webglTexture,c=N(i);if(i.depthTexture.format===1026)ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0);else if(i.depthTexture.format===1027)ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0);else throw Error(`Unknown depthTexture format`)}function ge(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)throw Error(`target.depthTexture not supported in Cube render targets`);he(i.__webglFramebuffer,t)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),me(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),me(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let _e=[],ve=[];function N(e){return Math.min(i.maxSamples,e.samples)}function ye(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function be(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function xe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(z.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,n)),t}function P(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=D;return e>=i.maxTextures&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+i.maxTextures),D+=1,e},this.resetTextureUnits=function(){D=0},this.setTexture2D=k,this.setTexture2DArray=function(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?de(a,t,i):n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i)},this.setTexture3D=function(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?de(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=function(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)},this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&pe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ge(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,C);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ye(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=y(r.internalFormat,i,o,r.colorSpace,t.isXRRenderTarget===!0),u=N(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),me(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),le(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)pe(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else pe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);g(i)&&_(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a);n.bindTexture(e.TEXTURE_2D,o.__webglTexture),le(e.TEXTURE_2D,a),pe(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,e.TEXTURE_2D,0),g(a)&&_(e.TEXTURE_2D)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),le(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)pe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else pe(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);g(i)&&_(r),n.unbindTexture()}t.depthBuffer&&ge(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(g(a)){let t=v(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),_(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ye(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(_e.length=0,ve.length=0,_e.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.resolveDepthBuffer===!1&&(_e.push(l),ve.push(l),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,ve)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,_e))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ye}function Js(e,t){function n(n,r=``){let i,a=z.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1024)return e.LUMINANCE;if(n===1025)return e.LUMINANCE_ALPHA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36492)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Ys=class extends Ii{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Xs=class extends Dr{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Zs={type:`move`},Qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zs)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Xs;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},$s=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ec=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,tc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new yn,i=e.properties.get(r);i.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ji({vertexShader:$s,fragmentShader:ec,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bi(new Zi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nc=class extends St{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=new tc,h=t.getContextAttributes(),g=null,_=null,v=[],y=[],b=new L,x=null,S=new Ii;S.viewport=new bn;let C=new Ii;C.viewport=new bn;let w=[S,C],T=new Ys,E=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=v[e];return t===void 0&&(t=new Qs,v[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=v[e];return t===void 0&&(t=new Qs,v[e]=t),t.getGripSpace()},this.getHand=function(e){let t=v[e];return t===void 0&&(t=new Qs,v[e]=t),t.getHandSpace()};function O(e){let t=y.indexOf(e.inputSource);if(t===-1)return;let n=v[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function k(){r.removeEventListener(`select`,O),r.removeEventListener(`selectstart`,O),r.removeEventListener(`selectend`,O),r.removeEventListener(`squeeze`,O),r.removeEventListener(`squeezestart`,O),r.removeEventListener(`squeezeend`,O),r.removeEventListener(`end`,k),r.removeEventListener(`inputsourceschange`,A);for(let e=0;e<v.length;e++){let t=y[e];t!==null&&(y[e]=null,v[e].disconnect(t))}E=null,D=null,m.reset(),e.setRenderTarget(g),f=null,d=null,u=null,r=null,_=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(g=e.getRenderTarget(),r.addEventListener(`select`,O),r.addEventListener(`selectstart`,O),r.addEventListener(`selectend`,O),r.addEventListener(`squeeze`,O),r.addEventListener(`squeezestart`,O),r.addEventListener(`squeezeend`,O),r.addEventListener(`end`,k),r.addEventListener(`inputsourceschange`,A),h.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(b),r.renderState.layers===void 0){let n={antialias:h.antialias,alpha:!0,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Sn(f.framebufferWidth,f.framebufferHeight,{format:xe,type:ce,colorSpace:e.outputColorSpace,stencilBuffer:h.stencil})}else{let n=null,a=null,o=null;h.depth&&(o=h.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=h.stencil?I:F,a=h.stencil?ve:pe);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Sn(d.textureWidth,d.textureHeight,{format:xe,type:ce,depthTexture:new Ia(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:h.stencil,colorSpace:e.outputColorSpace,samples:h.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ae.setContext(r),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function A(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=y.indexOf(n);r>=0&&(y[r]=null,v[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=y.indexOf(n);if(r===-1){for(let e=0;e<v.length;e++)if(e>=y.length){y.push(n),r=e;break}else if(y[e]===null){y[e]=n,r=e;break}if(r===-1)break}let i=v[r];i&&i.connect(n)}}let ee=new B,te=new B;function j(e,t,n){ee.setFromMatrixPosition(t.matrixWorld),te.setFromMatrixPosition(n.matrixWorld);let r=ee.distanceTo(te),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function ne(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;m.texture!==null&&(m.depthNear>0&&(t=m.depthNear),m.depthFar>0&&(n=m.depthFar)),T.near=C.near=S.near=t,T.far=C.far=S.far=n,(E!==T.near||D!==T.far)&&(r.updateRenderState({depthNear:T.near,depthFar:T.far}),E=T.near,D=T.far),S.layers.mask=e.layers.mask|2,C.layers.mask=e.layers.mask|4,T.layers.mask=S.layers.mask|C.layers.mask;let i=e.parent,a=T.cameras;ne(T,i);for(let e=0;e<a.length;e++)ne(a[e],i);a.length===2?j(T,S,C):T.projectionMatrix.copy(S.projectionMatrix),M(e,T,i)};function M(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Et*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(T)};let re=null;function ie(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let n=!1;t.length!==T.cameras.length&&(T.cameras.length=0,n=!0);for(let r=0;r<t.length;r++){let i=t[r],a=null;if(f!==null)a=f.getViewport(i);else{let t=u.getViewSubImage(d,i);a=t.viewport,r===0&&(e.setRenderTargetTextures(_,t.colorTexture,d.ignoreDepthValues?void 0:t.depthStencilTexture),e.setRenderTarget(_))}let o=w[r];o===void 0&&(o=new Ii,o.layers.enable(r),o.viewport=new bn,w[r]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),r===0&&(T.matrix.copy(o.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),n===!0&&T.cameras.push(o)}let i=r.enabledFeatures;if(i&&i.includes(`depth-sensing`)){let n=u.getDepthInformation(t[0]);n&&n.isValid&&n.texture&&m.init(e,n,r.renderState)}}for(let e=0;e<v.length;e++){let t=y[e],n=v[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let ae=new Yi;ae.setAnimationLoop(ie),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},rc=new ur,ic=new V;function ac(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Di(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isMeshBasicMaterial||t.isMeshLambertMaterial?a(e,t):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,rc.copy(o),rc.x*=-1,rc.y*=-1,rc.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(rc.y*=-1,rc.z*=-1),e.envMapRotation.value.setFromMatrix4(ic.makeRotationFromEuler(rc)),e.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function oc(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(m(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(p(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=h(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=h(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function g(t){let n=t.target;n.removeEventListener(`dispose`,g);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:_}}var sc=class{constructor(e={}){let{canvas:t=$t(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);f=n.getContextAttributes().alpha}else f=a;let p=new Uint32Array(4),m=new Int32Array(4),h=null,g=null,_=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=mt,this.toneMapping=0,this.toneMappingExposure=1;let y=this,b=!1,x=0,S=0,C=null,w=-1,T=null,E=new bn,D=new bn,O=null,k=new H(0),A=0,ee=t.width,te=t.height,j=1,ne=null,M=null,re=new bn(0,0,ee,te),ie=new bn(0,0,ee,te),ae=!1,oe=new Ji,le=!1,ue=!1,de=new V,fe=new V,pe=new B,me=new bn,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function ve(){return C===null?j:1}let N=n;function ye(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r170`),t.addEventListener(`webglcontextlost`,Ue,!1),t.addEventListener(`webglcontextrestored`,We,!1),t.addEventListener(`webglcontextcreationerror`,Ge,!1),N===null){let t=`webgl2`;if(N=ye(t,e),N===null)throw ye(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}let be,xe,P,Se,F,I,Ce,we,Te,Ee,De,Oe,ke,Ae,je,Me,Ne,Pe,Fe,Ie,Le,Re,ze,Be;function Ve(){be=new Aa(N),be.init(),Re=new Js(N,be),xe=new aa(N,be,e,Re),P=new Ws(N,be),xe.reverseDepthBuffer&&d&&P.buffers.depth.setReversed(!0),Se=new Na(N),F=new Es,I=new qs(N,be,P,F,xe,Re,Se),Ce=new sa(y),we=new ka(y),Te=new Xi(N),ze=new ra(N,Te),Ee=new ja(N,Te,Se,ze),De=new Fa(N,Ee,Te,Se),Fe=new Pa(N,xe,I),Me=new oa(F),Oe=new Ts(y,Ce,we,be,xe,ze,Me),ke=new ac(y,F),Ae=new As,je=new Ls(be),Pe=new na(y,Ce,we,P,De,f,s),Ne=new Hs(y,De,xe),Be=new oc(N,Se,xe,P),Ie=new ia(N,be,Se),Le=new Ma(N,be,Se),Se.programs=Oe.programs,y.capabilities=xe,y.extensions=be,y.properties=F,y.renderLists=Ae,y.shadowMap=Ne,y.state=P,y.info=Se}Ve();let He=new nc(y,N);this.xr=He,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=be.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=be.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(e){e!==void 0&&(j=e,this.setSize(ee,te,!1))},this.getSize=function(e){return e.set(ee,te)},this.setSize=function(e,n,r=!0){He.isPresenting?console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`):(ee=e,te=n,t.width=Math.floor(e*j),t.height=Math.floor(n*j),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ee*j,te*j).floor()},this.setDrawingBufferSize=function(e,n,r){ee=e,te=n,j=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(E)},this.getViewport=function(e){return e.copy(re)},this.setViewport=function(e,t,n,r){e.isVector4?re.set(e.x,e.y,e.z,e.w):re.set(e,t,n,r),P.viewport(E.copy(re).multiplyScalar(j).round())},this.getScissor=function(e){return e.copy(ie)},this.setScissor=function(e,t,n,r){e.isVector4?ie.set(e.x,e.y,e.z,e.w):ie.set(e,t,n,r),P.scissor(D.copy(ie).multiplyScalar(j).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(e){P.setScissorTest(ae=e)},this.setOpaqueSort=function(e){ne=e},this.setTransparentSort=function(e){M=e},this.getClearColor=function(e){return e.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor.apply(Pe,arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha.apply(Pe,arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(C!==null){let t=C.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=C.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=Pe.getClearColor(),r=Pe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(p[0]=i,p[1]=a,p[2]=o,p[3]=r,N.clearBufferuiv(N.COLOR,0,p)):(m[0]=i,m[1]=a,m[2]=o,m[3]=r,N.clearBufferiv(N.COLOR,0,m))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Ue,!1),t.removeEventListener(`webglcontextrestored`,We,!1),t.removeEventListener(`webglcontextcreationerror`,Ge,!1),Ae.dispose(),je.dispose(),F.dispose(),Ce.dispose(),we.dispose(),De.dispose(),ze.dispose(),Be.dispose(),Oe.dispose(),He.dispose(),He.removeEventListener(`sessionstart`,Qe),He.removeEventListener(`sessionend`,$e),et.stop()};function Ue(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),b=!0}function We(){console.log(`THREE.WebGLRenderer: Context Restored.`),b=!1;let e=Se.autoReset,t=Ne.enabled,n=Ne.autoUpdate,r=Ne.needsUpdate,i=Ne.type;Ve(),Se.autoReset=e,Ne.enabled=t,Ne.autoUpdate=n,Ne.needsUpdate=r,Ne.type=i}function Ge(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Ke(e){let t=e.target;t.removeEventListener(`dispose`,Ke),qe(t)}function qe(e){Je(e),F.remove(e)}function Je(e){let t=F.get(e).programs;t!==void 0&&(t.forEach(function(e){Oe.releaseProgram(e)}),e.isShaderMaterial&&Oe.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ge);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=lt(e,t,n,r,i);P.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ee.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ze.setup(i,r,s,n,c);let h,g=Ie;if(c!==null&&(h=Te.get(c),g=Le,g.setIndex(h)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*ve()),g.setMode(N.LINES)):g.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*ve()),i.isLineSegments?g.setMode(N.LINES):i.isLineLoop?g.setMode(N.LINE_LOOP):g.setMode(N.LINE_STRIP)}else i.isPoints?g.setMode(N.POINTS):i.isSprite&&g.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(i._multiDrawInstances!==null)g.renderMultiDrawInstances(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount,i._multiDrawInstances);else if(be.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Te.get(c).bytesPerElement:1,o=F.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Ye(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ot(e,t,n),e.side=0,e.needsUpdate=!0,ot(e,t,n),e.side=2):ot(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),g=je.get(n),g.init(t),v.push(g),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(g.pushLight(e),e.castShadow&&g.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(g.pushLight(e),e.castShadow&&g.pushShadow(e))}),g.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];Ye(a,n,e),r.add(a)}else Ye(t,n,e),r.add(t)}}),v.pop(),g=null,r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){F.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}be.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Xe=null;function Ze(e){Xe&&Xe(e)}function Qe(){et.stop()}function $e(){et.start()}let et=new Yi;et.setAnimationLoop(Ze),typeof self<`u`&&et.setContext(self),this.setAnimationLoop=function(e){Xe=e,He.setAnimationLoop(e),e===null?et.stop():et.start()},He.addEventListener(`sessionstart`,Qe),He.addEventListener(`sessionend`,$e),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(b===!0)return;if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),He.enabled===!0&&He.isPresenting===!0&&(He.cameraAutoUpdate===!0&&He.updateCamera(t),t=He.getCamera()),e.isScene===!0&&e.onBeforeRender(y,e,t,C),g=je.get(e,v.length),g.init(t),v.push(g),fe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),oe.setFromProjectionMatrix(fe),ue=this.localClippingEnabled,le=Me.init(this.clippingPlanes,ue),h=Ae.get(e,_.length),h.init(),_.push(h),He.enabled===!0&&He.isPresenting===!0){let e=y.xr.getDepthSensingMesh();e!==null&&tt(e,t,-1/0,y.sortObjects)}tt(e,t,0,y.sortObjects),h.finish(),y.sortObjects===!0&&h.sort(ne,M),_e=He.enabled===!1||He.isPresenting===!1||He.hasDepthSensing()===!1,_e&&Pe.addToRenderList(h,e),this.info.render.frame++,le===!0&&Me.beginShadows();let n=g.state.shadowsArray;Ne.render(n,e,t),le===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();let r=h.opaque,i=h.transmissive;if(g.setupLights(),t.isArrayCamera){let n=t.cameras;if(i.length>0)for(let t=0,a=n.length;t<a;t++)rt(r,i,e,n[t]);_e&&Pe.render(e);for(let t=0,r=n.length;t<r;t++){let r=n[t];nt(h,e,r,r.viewport)}}else i.length>0&&rt(r,i,e,t),_e&&Pe.render(e),nt(h,e,t);C!==null&&(I.updateMultisampleRenderTarget(C),I.updateRenderTargetMipmap(C)),e.isScene===!0&&e.onAfterRender(y,e,t),ze.resetDefaultState(),w=-1,T=null,v.pop(),v.length>0?(g=v[v.length-1],le===!0&&Me.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,_.pop(),h=_.length>0?_[_.length-1]:null};function tt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)g.pushLight(e),e.castShadow&&g.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||oe.intersectsSprite(e)){r&&me.setFromMatrixPosition(e.matrixWorld).applyMatrix4(fe);let t=De.update(e),i=e.material;i.visible&&h.push(e,t,i,n,me.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||oe.intersectsObject(e))){let t=De.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),me.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),me.copy(e.boundingSphere.center)),me.applyMatrix4(e.matrixWorld).applyMatrix4(fe)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&h.push(e,t,s,n,me.z,o)}}else i.visible&&h.push(e,t,i,n,me.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)tt(i[e],t,n,r)}function nt(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;g.setupLightsView(n),le===!0&&Me.setGlobalState(y.clippingPlanes,n),r&&P.viewport(E.copy(r)),i.length>0&&it(i,t,n),a.length>0&&it(a,t,n),o.length>0&&it(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function rt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[r.id]===void 0&&(g.state.transmissionRenderTarget[r.id]=new Sn(1,1,{generateMipmaps:!0,type:be.has(`EXT_color_buffer_half_float`)||be.has(`EXT_color_buffer_float`)?he:ce,minFilter:se,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:z.workingColorSpace}));let a=g.state.transmissionRenderTarget[r.id],o=r.viewport||E;a.setSize(o.z,o.w);let s=y.getRenderTarget();y.setRenderTarget(a),y.getClearColor(k),A=y.getClearAlpha(),A<1&&y.setClearColor(0xffffff,.5),y.clear(),_e&&Pe.render(n);let c=y.toneMapping;y.toneMapping=0;let l=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),g.setupLightsView(r),le===!0&&Me.setGlobalState(y.clippingPlanes,r),it(e,n,r),I.updateMultisampleRenderTarget(a),I.updateRenderTargetMipmap(a),be.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=a.object,s=a.geometry,c=a.material,l=a.group;if(c.side===2&&o.layers.test(r.layers)){let t=c.side;c.side=1,c.needsUpdate=!0,at(o,n,r,s,c,l),c.side=t,c.needsUpdate=!0,e=!0}}e===!0&&(I.updateMultisampleRenderTarget(a),I.updateRenderTargetMipmap(a))}y.setRenderTarget(s),y.setClearColor(k,A),l!==void 0&&(r.viewport=l),y.toneMapping=c}function it(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=r===null?a.material:r,l=a.group;o.layers.test(n.layers)&&at(o,t,n,s,c,l)}}function at(e,t,n,r,i,a){e.onBeforeRender(y,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(y,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,y.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,y.renderBufferDirect(n,t,r,i,e,a),i.side=2):y.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(y,t,n,r,i,a)}function ot(e,t,n){t.isScene!==!0&&(t=ge);let r=F.get(e),i=g.state.lights,a=g.state.shadowsArray,o=i.state.version,s=Oe.getParameters(e,i.state,a,t,n),c=Oe.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?we:Ce).get(e.envMap||r.environment),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Ke),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return ct(e,s),u}else s.uniforms=Oe.getUniforms(e),e.onBeforeCompile(s,y),u=Oe.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=Me.uniform),ct(e,s),r.needsLights=dt(e),r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function st(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Wo.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ct(e,t){let n=F.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function lt(e,t,n,r,i){t.isScene!==!0&&(t=ge),I.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ht,c=(r.isMeshStandardMaterial?we:Ce).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(m=y.toneMapping);let h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=h===void 0?0:h.length,v=F.get(r),b=g.state.lights;if(le===!0&&(ue===!0||e!==T)){let t=e===T&&r.id===w;Me.setState(r,e,t)}let x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version?x=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?x=!0:v.envMap===c?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Me.numPlanes||v.numIntersection!==Me.numIntersection)?x=!0:v.vertexAlphas===l&&v.vertexTangents===u&&v.morphTargets===d&&v.morphNormals===f&&v.morphColors===p&&v.toneMapping===m?v.morphTargetsCount!==_&&(x=!0):x=!0:x=!0:x=!0:(x=!0,v.__version=r.version);let S=v.currentProgram;x===!0&&(S=ot(r,t,i));let E=!1,D=!1,O=!1,k=S.getUniforms(),A=v.uniforms;if(P.useProgram(S.program)&&(E=!0,D=!0,O=!0),r.id!==w&&(w=r.id,D=!0),E||T!==e){P.buffers.depth.getReversed()?(de.copy(e.projectionMatrix),rn(de),an(de),k.setValue(N,`projectionMatrix`,de)):k.setValue(N,`projectionMatrix`,e.projectionMatrix),k.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(N,pe.setFromMatrixPosition(e.matrixWorld)),xe.logarithmicDepthBuffer&&k.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),T!==e&&(T=e,D=!0,O=!0)}if(i.isSkinnedMesh){k.setOptional(N,i,`bindMatrix`),k.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(N,`boneTexture`,e.boneTexture,I))}i.isBatchedMesh&&(k.setOptional(N,i,`batchingTexture`),k.setValue(N,`batchingTexture`,i._matricesTexture,I),k.setOptional(N,i,`batchingIdTexture`),k.setValue(N,`batchingIdTexture`,i._indirectTexture,I),k.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(N,`batchingColorTexture`,i._colorsTexture,I));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&Fe.update(i,n,S),(D||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,k.setValue(N,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(A.envMap.value=c,A.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1),r.isMeshStandardMaterial&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),D&&(k.setValue(N,`toneMappingExposure`,y.toneMappingExposure),v.needsLights&&ut(A,O),a&&r.fog===!0&&ke.refreshFogUniforms(A,a),ke.refreshMaterialUniforms(A,r,j,te,g.state.transmissionRenderTarget[e.id]),Wo.upload(N,st(v),A,I)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Wo.upload(N,st(v),A,I),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(N,`center`,i.center),k.setValue(N,`modelViewMatrix`,i.modelViewMatrix),k.setValue(N,`normalMatrix`,i.normalMatrix),k.setValue(N,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Be.update(n,S),Be.bind(n,S)}}return S}function ut(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function dt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return x},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(e,t,n){F.get(e.texture).__webglTexture=t,F.get(e.depthTexture).__webglTexture=n;let r=F.get(e);r.__hasExternalTextures=!0,r.__autoAllocateDepthBuffer=n===void 0,r.__autoAllocateDepthBuffer||be.has(`WEBGL_multisampled_render_to_texture`)===!0&&(console.warn(`THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided`),r.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(e,t){let n=F.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){C=e,x=t,S=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=F.get(e);if(s.__useDefaultFramebuffer!==void 0)P.bindFramebuffer(N.FRAMEBUFFER,null),r=!1;else if(s.__webglFramebuffer===void 0)I.setupRenderTarget(e);else if(s.__hasExternalTextures)I.rebindTextures(e,F.get(e.texture).__webglTexture,F.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(s.__boundDepthTexture!==t){if(t!==null&&F.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);I.setupDepthRenderbuffer(e)}}let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=F.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=e.samples>0&&I.useMultisampledRTT(e)===!1?F.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,E.copy(e.viewport),D.copy(e.scissor),O=e.scissorTest}else E.copy(re).multiplyScalar(j).floor(),D.copy(ie).multiplyScalar(j).floor(),O=ae;if(P.bindFramebuffer(N.FRAMEBUFFER,i)&&r&&P.drawBuffers(e,i),P.viewport(E),P.scissor(D),P.setScissorTest(O),a){let r=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o){let r=F.get(e.texture),i=t||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,n||0,i)}w=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o){if(!(e&&e.isWebGLRenderTarget)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let s=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(s=s[o]),s){P.bindFramebuffer(N.FRAMEBUFFER,s);try{let o=e.texture,s=o.format,c=o.type;if(!xe.textureFormatReadable(s)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!xe.textureTypeReadable(c)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,Re.convert(s),Re.convert(c),a)}finally{let e=C===null?null:F.get(C).__webglFramebuffer;P.bindFramebuffer(N.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let s=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(s=s[o]),s){let o=e.texture,c=o.format,l=o.type;if(!xe.textureFormatReadable(c))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!xe.textureTypeReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){P.bindFramebuffer(N.FRAMEBUFFER,s);let e=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,e),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,Re.convert(c),Re.convert(l),0);let o=C===null?null:F.get(C).__webglFramebuffer;P.bindFramebuffer(N.FRAMEBUFFER,o);let u=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await nn(N,u,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,e),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.deleteBuffer(e),N.deleteSync(u),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){e.isTexture!==!0&&(tn(`WebGLRenderer: copyFramebufferToTexture function signature has changed.`),t=arguments[0]||null,e=arguments[1]);let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;I.setTexture2D(e,0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0){e.isTexture!==!0&&(tn(`WebGLRenderer: copyTextureToTexture function signature has changed.`),r=arguments[0]||null,e=arguments[1],t=arguments[2],i=arguments[3]||0,n=null);let a,o,s,c,l,u,d,f,p,m=e.isCompressedTexture?e.mipmaps[i]:e.image;n===null?(a=m.width,o=m.height,s=m.depth||1,c=0,l=0,u=0):(a=n.max.x-n.min.x,o=n.max.y-n.min.y,s=n.isBox3?n.max.z-n.min.z:1,c=n.min.x,l=n.min.y,u=n.isBox3?n.min.z:0),r===null?(d=0,f=0,p=0):(d=r.x,f=r.y,p=r.z);let h=Re.convert(t.format),g=Re.convert(t.type),_;t.isData3DTexture?(I.setTexture3D(t,0),_=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(I.setTexture2DArray(t,0),_=N.TEXTURE_2D_ARRAY):(I.setTexture2D(t,0),_=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let v=N.getParameter(N.UNPACK_ROW_LENGTH),y=N.getParameter(N.UNPACK_IMAGE_HEIGHT),b=N.getParameter(N.UNPACK_SKIP_PIXELS),x=N.getParameter(N.UNPACK_SKIP_ROWS),S=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,m.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,m.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,c),N.pixelStorei(N.UNPACK_SKIP_ROWS,l),N.pixelStorei(N.UNPACK_SKIP_IMAGES,u);let C=e.isDataArrayTexture||e.isData3DTexture,w=t.isDataArrayTexture||t.isData3DTexture;if(e.isRenderTargetTexture||e.isDepthTexture){let n=F.get(e),r=F.get(t),m=F.get(n.__renderTarget),h=F.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,m.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,h.__webglFramebuffer);for(let n=0;n<s;n++)C&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(e).__webglTexture,i,u+n),e.isDepthTexture?(w&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(t).__webglTexture,i,p+n),N.blitFramebuffer(c,l,a,o,d,f,a,o,N.DEPTH_BUFFER_BIT,N.NEAREST)):w?N.copyTexSubImage3D(_,i,d,f,p+n,c,l,a,o):N.copyTexSubImage2D(_,i,d,f,p+n,c,l,a,o);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else w?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(_,i,d,f,p,a,o,s,h,g,m.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(_,i,d,f,p,a,o,s,h,m.data):N.texSubImage3D(_,i,d,f,p,a,o,s,h,g,m):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,i,d,f,a,o,h,g,m.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,i,d,f,m.width,m.height,h,m.data):N.texSubImage2D(N.TEXTURE_2D,i,d,f,a,o,h,g,m);N.pixelStorei(N.UNPACK_ROW_LENGTH,v),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,y),N.pixelStorei(N.UNPACK_SKIP_PIXELS,b),N.pixelStorei(N.UNPACK_SKIP_ROWS,x),N.pixelStorei(N.UNPACK_SKIP_IMAGES,S),i===0&&t.generateMipmaps&&N.generateMipmap(_),P.unbindTexture()},this.copyTextureToTexture3D=function(e,t,n=null,r=null,i=0){return e.isTexture!==!0&&(tn(`WebGLRenderer: copyTextureToTexture3D function signature has changed.`),n=arguments[0]||null,r=arguments[1]||null,e=arguments[2],t=arguments[3],i=arguments[4]||0),tn(`WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.`),this.copyTextureToTexture(e,t,n,r,i)},this.initRenderTarget=function(e){F.get(e).__webglFramebuffer===void 0&&I.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?I.setTextureCube(e,0):e.isData3DTexture?I.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?I.setTexture2DArray(e,0):I.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){x=0,S=0,C=null,P.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return xt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=z._getDrawingBufferColorSpace(e),t.unpackColorSpace=z._getUnpackColorSpace()}},cc=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new H(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},lc=class extends Dr{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ur,this.environmentIntensity=1,this.environmentRotation=new ur,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},uc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=yt,this.updateRanges=[],this.version=0,this.uuid=Dt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},dc=new B,fc=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)dc.fromBufferAttribute(this,t),dc.applyMatrix4(e),this.setXYZ(t,dc.x,dc.y,dc.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dc.fromBufferAttribute(this,t),dc.applyNormalMatrix(e),this.setXYZ(t,dc.x,dc.y,dc.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dc.fromBufferAttribute(this,t),dc.transformDirection(e),this.setXYZ(t,dc.x,dc.y,dc.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=qt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Jt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Jt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Jt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Jt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Jt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=qt(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=qt(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=qt(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=qt(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array),r=Jt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array),r=Jt(r,this.array),i=Jt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){console.log(`THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Qr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log(`THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},pc=class extends Jr{static get type(){return`SpriteMaterial`}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new H(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},mc,hc=new B,gc=new B,_c=new B,vc=new L,yc=new L,bc=new V,xc=new B,Sc=new B,Cc=new B,wc=new L,Tc=new L,Ec=new L,Dc=class extends Dr{constructor(e=new pc){if(super(),this.isSprite=!0,this.type=`Sprite`,mc===void 0){mc=new ci;let e=new uc(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);mc.setIndex([0,1,2,0,2,3]),mc.setAttribute(`position`,new fc(e,3,0,!1)),mc.setAttribute(`uv`,new fc(e,2,3,!1))}this.geometry=mc,this.material=e,this.center=new L(.5,.5)}raycast(e,t){e.camera===null&&console.error(`THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),gc.setFromMatrixScale(this.matrixWorld),bc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),_c.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gc.multiplyScalar(-_c.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Oc(xc.set(-.5,-.5,0),_c,a,gc,r,i),Oc(Sc.set(.5,-.5,0),_c,a,gc,r,i),Oc(Cc.set(.5,.5,0),_c,a,gc,r,i),wc.set(0,0),Tc.set(1,0),Ec.set(1,1);let o=e.ray.intersectTriangle(xc,Sc,Cc,!1,hc);if(o===null&&(Oc(Sc.set(-.5,.5,0),_c,a,gc,r,i),Tc.set(0,1),o=e.ray.intersectTriangle(xc,Cc,Sc,!1,hc),o===null))return;let s=e.ray.origin.distanceTo(hc);s<e.near||s>e.far||t.push({distance:s,point:hc.clone(),uv:Vr.getInterpolation(hc,xc,Sc,Cc,wc,Tc,Ec,new L),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Oc(e,t,n,r,i,a){vc.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?yc.copy(vc):(yc.x=a*vc.x-i*vc.y,yc.y=i*vc.x+a*vc.y),e.copy(t),e.x+=yc.x,e.y+=yc.y,e.applyMatrix4(bc)}var kc=class extends yn{constructor(e=null,t=1,n=1,r,i,a,o,s,c=M,l=M,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ac=class extends Qr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},jc=new V,Mc=new V,Nc=[],Pc=new On,Fc=new V,Ic=new bi,Lc=new Kn,Rc=class extends bi{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ac(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Fc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new On),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,jc),Pc.copy(e.boundingBox).applyMatrix4(jc),this.boundingBox.union(Pc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,jc),Lc.copy(e.boundingSphere).applyMatrix4(jc),this.boundingSphere.union(Lc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ic.geometry=this.geometry,Ic.material=this.material,Ic.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lc.copy(this.boundingSphere),Lc.applyMatrix4(n),e.ray.intersectsSphere(Lc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,jc),Mc.multiplyMatrices(n,jc),Ic.matrixWorld=Mc,Ic.raycast(e,Nc);for(let e=0,n=Nc.length;e<n;e++){let n=Nc[e];n.instanceId=i,n.object=this,t.push(n)}Nc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ac(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new kc(new Float32Array(r*this.count),r,this.count,Ce,me));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;i[s]=o,i.set(n,s+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},zc=class extends Jr{static get type(){return`LineBasicMaterial`}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new H(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Bc=new B,Vc=new B,Hc=new V,Uc=new er,Wc=new Kn,Gc=new B,Kc=new B,qc=class extends Dr{constructor(e=new ci,t=new zc){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Bc.fromBufferAttribute(t,e-1),Vc.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Bc.distanceTo(Vc);e.setAttribute(`lineDistance`,new U(n,1))}else console.warn(`THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wc.copy(n.boundingSphere),Wc.applyMatrix4(r),Wc.radius+=i,e.ray.intersectsSphere(Wc)===!1)return;Hc.copy(r).invert(),Uc.copy(e.ray).applyMatrix4(Hc);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Jc(this,e,Uc,s,n,r);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Jc(this,e,Uc,s,i,a);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Jc(this,e,Uc,s,i,i+1);n&&t.push(n)}if(this.isLineLoop){let i=Jc(this,e,Uc,s,r-1,n);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Jc(e,t,n,r,i,a){let o=e.geometry.attributes.position;if(Bc.fromBufferAttribute(o,i),Vc.fromBufferAttribute(o,a),n.distanceSqToSegment(Bc,Vc,Gc,Kc)>r)return;Gc.applyMatrix4(e.matrixWorld);let s=t.ray.origin.distanceTo(Gc);if(!(s<t.near||s>t.far))return{distance:s,point:Kc.clone().applyMatrix4(e.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:e}}var Yc=new B,Xc=new B,Zc=class extends qc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Yc.fromBufferAttribute(t,e),Xc.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Yc.distanceTo(Xc);e.setAttribute(`lineDistance`,new U(n,1))}else console.warn(`THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Qc=class extends Jr{static get type(){return`PointsMaterial`}constructor(e){super(),this.isPointsMaterial=!0,this.color=new H(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$c=new V,el=new er,tl=new Kn,nl=new B,rl=class extends Dr{constructor(e=new ci,t=new Qc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tl.copy(n.boundingSphere),tl.applyMatrix4(r),tl.radius+=i,e.ray.intersectsSphere(tl)===!1)return;$c.copy(r).invert(),el.copy(e.ray).applyMatrix4($c);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);nl.fromBufferAttribute(l,n),il(nl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)nl.fromBufferAttribute(l,a),il(nl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function il(e,t,n,r,i,a,o){let s=el.distanceSqToPoint(e);if(s<n){let n=new B;el.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var al=class extends yn{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ol=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200}getPoint(){return console.warn(`THREE.Curve: .getPoint() not implemented.`),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new L:new B);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new B,r=[],i=[],a=[],o=new B,s=new V;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new B)}i[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(Ot(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(Ot(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},sl=class extends ol{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new L){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},cl=class extends sl{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function ll(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ul=new B,dl=new ll,fl=new ll,pl=new ll,ml=class extends ol{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new B){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(ul.subVectors(r[0],r[1]).add(r[0]),c=ul);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(ul.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=ul),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),dl.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),fl.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),pl.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(dl.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),fl.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),pl.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(dl.calc(s),fl.calc(s),pl.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function hl(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function gl(e,t){let n=1-e;return n*n*t}function _l(e,t){return 2*(1-e)*e*t}function vl(e,t){return e*e*t}function yl(e,t,n,r){return gl(e,t)+_l(e,n)+vl(e,r)}function bl(e,t){let n=1-e;return n*n*n*t}function xl(e,t){let n=1-e;return 3*n*n*e*t}function Sl(e,t){return 3*(1-e)*e*e*t}function Cl(e,t){return e*e*e*t}function wl(e,t,n,r,i){return bl(e,t)+xl(e,n)+Sl(e,r)+Cl(e,i)}var Tl=class extends ol{constructor(e=new L,t=new L,n=new L,r=new L){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new L){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(wl(e,r.x,i.x,a.x,o.x),wl(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},El=class extends ol{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(wl(e,r.x,i.x,a.x,o.x),wl(e,r.y,i.y,a.y,o.y),wl(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Dl=class extends ol{constructor(e=new L,t=new L){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ol=class extends ol{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kl=class extends ol{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(yl(e,r.x,i.x,a.x),yl(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Al=class extends ol{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(yl(e,r.x,i.x,a.x),yl(e,r.y,i.y,a.y),yl(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jl=class extends ol{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new L){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(hl(o,s.x,c.x,l.x,u.x),hl(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new L().fromArray(n))}return this}},Ml=Object.freeze({__proto__:null,ArcCurve:cl,CatmullRomCurve3:ml,CubicBezierCurve:Tl,CubicBezierCurve3:El,EllipseCurve:sl,LineCurve:Dl,LineCurve3:Ol,QuadraticBezierCurve:kl,QuadraticBezierCurve3:Al,SplineCurve:jl}),Nl=class extends ol{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Ml[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Ml[n.type]().fromJSON(n))}return this}},Pl=class extends Nl{constructor(e){super(),this.type=`Path`,this.currentPoint=new L,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Dl(this.currentPoint.clone(),new L(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new kl(this.currentPoint.clone(),new L(e,t),new L(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Tl(this.currentPoint.clone(),new L(e,t),new L(n,r),new L(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new jl([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new sl(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Fl=class e extends ci{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new B,l=new L;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new U(a,3)),this.setAttribute(`normal`,new U(o,3)),this.setAttribute(`uv`,new U(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Il=class e extends ci{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new U(u,3)),this.setAttribute(`normal`,new U(d,3)),this.setAttribute(`uv`,new U(f,2));function _(){let a=new B,_=new B,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new L,m=new B,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ll=class e extends Il{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Rl=class e extends ci{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new U(i,3)),this.setAttribute(`normal`,new U(i.slice(),3)),this.setAttribute(`uv`,new U(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new B,r=new B,i=new B;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new B;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new B;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new B,t=new B,n=new B,r=new B,o=new L,s=new L,c=new L;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.details)}},zl=class extends Pl{constructor(e){super(e),this.uuid=Dt(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Pl().fromJSON(n))}return this}},Bl={triangulate:function(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Vl(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l,u,d,f,p;if(r&&(a=Jl(e,t,a,n)),e.length>80*n){s=l=e[0],c=u=e[1];for(let t=n;t<i;t+=n)d=e[t],f=e[t+1],d<s&&(s=d),f<c&&(c=f),d>l&&(l=d),f>u&&(u=f);p=Math.max(l-s,u-c),p=p===0?0:32767/p}return Ul(a,o,n,s,c,p,0),o}};function Vl(e,t,n,r,i){let a,o;if(i===_u(e,t,n,r)>0)for(a=t;a<n;a+=r)o=mu(a,e[a],e[a+1],o);else for(a=n-r;a>=t;a-=r)o=mu(a,e[a],e[a+1],o);return o&&ou(o,o.next)&&(hu(o),o=o.next),o}function Hl(e,t){if(!e)return e;t||(t=e);let n=e,r;do if(r=!1,!n.steiner&&(ou(n,n.next)||au(n.prev,n,n.next)===0)){if(hu(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Ul(e,t,n,r,i,a,o){if(!e)return;!o&&a&&$l(e,r,i,a);let s=e,c,l;for(;e.prev!==e.next;)if(c=e.prev,l=e.next,a?Gl(e,r,i,a):Wl(e))t.push(c.i/n|0),t.push(e.i/n|0),t.push(l.i/n|0),hu(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=Kl(Hl(e),t,n),Ul(e,t,n,r,i,a,2)):o===2&&ql(e,t,n,r,i,a):Ul(Hl(e),t,n,r,i,a,1);break}}function Wl(e){let t=e.prev,n=e,r=e.next;if(au(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=i<a?i<o?i:o:a<o?a:o,d=s<c?s<l?s:l:c<l?c:l,f=i>a?i>o?i:o:a>o?a:o,p=s>c?s>l?s:l:c>l?c:l,m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&ru(i,s,a,c,o,l,m.x,m.y)&&au(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Gl(e,t,n,r){let i=e.prev,a=e,o=e.next;if(au(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=s<c?s<l?s:l:c<l?c:l,m=u<d?u<f?u:f:d<f?d:f,h=s>c?s>l?s:l:c>l?c:l,g=u>d?u>f?u:f:d>f?d:f,_=tu(p,m,t,n,r),v=tu(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&ru(s,u,c,d,l,f,y.x,y.y)&&au(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&ru(s,u,c,d,l,f,b.x,b.y)&&au(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&ru(s,u,c,d,l,f,y.x,y.y)&&au(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&ru(s,u,c,d,l,f,b.x,b.y)&&au(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Kl(e,t,n){let r=e;do{let i=r.prev,a=r.next.next;!ou(i,a)&&su(i,r,r.next,a)&&du(i,a)&&du(a,i)&&(t.push(i.i/n|0),t.push(r.i/n|0),t.push(a.i/n|0),hu(r),hu(r.next),r=e=a),r=r.next}while(r!==e);return Hl(r)}function ql(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&iu(o,e)){let s=pu(o,e);o=Hl(o,o.next),s=Hl(s,s.next),Ul(o,t,n,r,i,a,0),Ul(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Jl(e,t,n,r){let i=[],a,o,s,c,l;for(a=0,o=t.length;a<o;a++)s=t[a]*r,c=a<o-1?t[a+1]*r:e.length,l=Vl(e,s,c,r,!1),l===l.next&&(l.steiner=!0),i.push(nu(l));for(i.sort(Yl),a=0;a<i.length;a++)n=Xl(i[a],n);return n}function Yl(e,t){return e.x-t.x}function Xl(e,t){let n=Zl(e,t);if(!n)return t;let r=pu(n,e);return Hl(r,r.next),Hl(n,n.next)}function Zl(e,t){let n=t,r=-1/0,i,a=e.x,o=e.y;do{if(o<=n.y&&o>=n.next.y&&n.next.y!==n.y){let e=n.x+(o-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=a&&e>r&&(r=e,i=n.x<n.next.x?n:n.next,e===a))return i}n=n.next}while(n!==t);if(!i)return null;let s=i,c=i.x,l=i.y,u=1/0,d;n=i;do a>=n.x&&n.x>=c&&a!==n.x&&ru(o<l?a:r,o,c,l,o<l?r:a,o,n.x,n.y)&&(d=Math.abs(o-n.y)/(a-n.x),du(n,e)&&(d<u||d===u&&(n.x>i.x||n.x===i.x&&Ql(i,n)))&&(i=n,u=d)),n=n.next;while(n!==s);return i}function Ql(e,t){return au(e.prev,e,t.prev)<0&&au(t.next,e,e.next)<0}function $l(e,t,n,r){let i=e;do i.z===0&&(i.z=tu(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,eu(i)}function eu(e){let t,n,r,i,a,o,s,c,l=1;do{for(n=e,e=null,a=null,o=0;n;){for(o++,r=n,s=0,t=0;t<l&&(s++,r=r.nextZ,r);t++);for(c=l;s>0||c>0&&r;)s!==0&&(c===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,s--):(i=r,r=r.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;n=r}a.nextZ=null,l*=2}while(o>1);return e}function tu(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function nu(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function ru(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function iu(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!uu(e,t)&&(du(e,t)&&du(t,e)&&fu(e,t)&&(au(e.prev,e,t.prev)||au(e,t.prev,t))||ou(e,t)&&au(e.prev,e,e.next)>0&&au(t.prev,t,t.next)>0)}function au(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function ou(e,t){return e.x===t.x&&e.y===t.y}function su(e,t,n,r){let i=lu(au(e,t,n)),a=lu(au(e,t,r)),o=lu(au(n,r,e)),s=lu(au(n,r,t));return!!(i!==a&&o!==s||i===0&&cu(e,n,t)||a===0&&cu(e,r,t)||o===0&&cu(n,e,r)||s===0&&cu(n,t,r))}function cu(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function lu(e){return e>0?1:e<0?-1:0}function uu(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&su(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function du(e,t){return au(e.prev,e,e.next)<0?au(e,t,e.next)>=0&&au(e,e.prev,t)>=0:au(e,t,e.prev)<0||au(e,e.next,t)<0}function fu(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function pu(e,t){let n=new gu(e.i,e.x,e.y),r=new gu(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function mu(e,t,n,r){let i=new gu(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function hu(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function gu(e,t,n){this.i=e,this.x=t,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function _u(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var vu=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];yu(e),bu(n,e);let a=e.length;t.forEach(yu);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,bu(n,t[e]);let o=Bl.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function yu(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function bu(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var xu=class e extends Rl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Su=class e extends ci{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new B,p=new L;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new U(s,3)),this.setAttribute(`normal`,new U(c,3)),this.setAttribute(`uv`,new U(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Cu=class e extends ci{constructor(e=new zl([new L(0,.5),new L(-.5,-.5),new L(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new U(r,3)),this.setAttribute(`normal`,new U(i,3)),this.setAttribute(`uv`,new U(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;vu.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];vu.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=vu.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return wu(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function wu(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var Tu=class e extends ci{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],s=[],c=[],l=new B,u=new B,d=new B;for(let a=0;a<=n;a++)for(let f=0;f<=r;f++){let p=f/r*i,m=a/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(p),u.y=(e+t*Math.cos(m))*Math.sin(p),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),l.x=e*Math.cos(p),l.y=e*Math.sin(p),d.subVectors(u,l).normalize(),s.push(d.x,d.y,d.z),c.push(f/r),c.push(a/n)}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,o=(r+1)*(e-1)+t,s=(r+1)*e+t;a.push(n,i,s),a.push(i,o,s)}this.setIndex(a),this.setAttribute(`position`,new U(o,3)),this.setAttribute(`normal`,new U(s,3)),this.setAttribute(`uv`,new U(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Eu=class extends Jr{static get type(){return`MeshStandardMaterial`}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:``},this.color=new H(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new H(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new L(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ur,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Du(e,t,n){return!e||!n&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Ou(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var ku=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},Au=class extends ku{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lt,endingEnd:lt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ut:i=e,o=2*t-n;break;case dt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ut:a=e,s=2*n-t;break;case dt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ju=class extends ku{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Mu=class extends ku{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Nu=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Du(t,this.TimeBufferType),this.values=Du(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Du(e.times,Array),values:Du(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Mu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ju(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Au(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ot:t=this.InterpolantFactoryMethodDiscrete;break;case st:t=this.InterpolantFactoryMethodLinear;break;case ct:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return console.warn(`THREE.KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ot;case this.InterpolantFactoryMethodLinear:return st;case this.InterpolantFactoryMethodSmooth:return ct}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error(`THREE.KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(console.error(`THREE.KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){console.error(`THREE.KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){console.error(`THREE.KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ou(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){console.error(`THREE.KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ct,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Nu.prototype.TimeBufferType=Float32Array,Nu.prototype.ValueBufferType=Float32Array,Nu.prototype.DefaultInterpolation=st;var Pu=class extends Nu{constructor(e,t,n){super(e,t,n)}};Pu.prototype.ValueTypeName=`bool`,Pu.prototype.ValueBufferType=Array,Pu.prototype.DefaultInterpolation=ot,Pu.prototype.InterpolantFactoryMethodLinear=void 0,Pu.prototype.InterpolantFactoryMethodSmooth=void 0;var Fu=class extends Nu{};Fu.prototype.ValueTypeName=`color`;var Iu=class extends Nu{};Iu.prototype.ValueTypeName=`number`;var Lu=class extends ku{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Tn.slerpFlat(i,0,a,c-o,a,c,s);return i}},Ru=class extends Nu{InterpolantFactoryMethodLinear(e){return new Lu(this.times,this.values,this.getValueSize(),e)}};Ru.prototype.ValueTypeName=`quaternion`,Ru.prototype.InterpolantFactoryMethodSmooth=void 0;var zu=class extends Nu{constructor(e,t,n){super(e,t,n)}};zu.prototype.ValueTypeName=`string`,zu.prototype.ValueBufferType=Array,zu.prototype.DefaultInterpolation=ot,zu.prototype.InterpolantFactoryMethodLinear=void 0,zu.prototype.InterpolantFactoryMethodSmooth=void 0;var Bu=class extends Nu{};Bu.prototype.ValueTypeName=`vector`;var Vu=class extends Dr{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new H(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Hu=class extends Vu{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Dr.DEFAULT_UP),this.updateMatrix(),this.groundColor=new H(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Uu=new V,Wu=new B,Gu=new B,Ku=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new L(512,512),this.map=null,this.mapPass=null,this.matrix=new V,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ji,this._frameExtents=new L(1,1),this._viewportCount=1,this._viewports=[new bn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Wu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wu),Gu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gu),t.updateMatrixWorld(),Uu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uu),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Uu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},qu=class extends Ku{constructor(){super(new Ii(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Et*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ju=class extends Vu{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(Dr.DEFAULT_UP),this.updateMatrix(),this.target=new Dr,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new qu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Yu=new V,Xu=new B,Zu=new B,Qu=class extends Ku{constructor(){super(new Ii(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new L(4,2),this._viewportCount=6,this._viewports=[new bn(2,1,1,1),new bn(0,1,1,1),new bn(3,1,1,1),new bn(1,1,1,1),new bn(3,0,1,1),new bn(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,i=e.distance||n.far;i!==n.far&&(n.far=i,n.updateProjectionMatrix()),Xu.setFromMatrixPosition(e.matrixWorld),n.position.copy(Xu),Zu.copy(n.position),Zu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Zu),n.updateMatrixWorld(),r.makeTranslation(-Xu.x,-Xu.y,-Xu.z),Yu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yu)}},$u=class extends Vu{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Qu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ed=class extends Ku{constructor(){super(new ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},td=class extends Vu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Dr.DEFAULT_UP),this.updateMatrix(),this.target=new Dr,this.shadow=new ed}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},nd=`\\[\\]\\.:\\/`,rd=RegExp(`[\\[\\]\\.:\\/]`,`g`),id=`[^\\[\\]\\.:\\/]`,ad=`[^`+nd.replace(`\\.`,``)+`]`,od=`((?:WC+[\\/:])*)`.replace(`WC`,id),sd=`(WCOD+)?`.replace(`WCOD`,ad),cd=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,id),ld=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,id),ud=RegExp(`^`+od+sd+cd+ld+`$`),dd=[`material`,`materials`,`bones`,`map`],fd=class{constructor(e,t,n){let r=n||pd.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pd=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(rd,``)}static parseTrackName(e){let t=ud.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);dd.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn(`THREE.PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){console.error(`THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){console.error(`THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){console.error(`THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error(`THREE.PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){console.error(`THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;console.error(`THREE.PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.needsUpdate===void 0?t.matrixWorldNeedsUpdate!==void 0&&(s=this.Versioning.MatrixWorldNeedsUpdate):s=this.Versioning.NeedsUpdate;let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pd.Composite=fd,pd.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},pd.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},pd.prototype.GetterByBindingType=[pd.prototype._getValue_direct,pd.prototype._getValue_array,pd.prototype._getValue_arrayElement,pd.prototype._getValue_toArray],pd.prototype.SetterByBindingTypeAndVersioning=[[pd.prototype._setValue_direct,pd.prototype._setValue_direct_setNeedsUpdate,pd.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pd.prototype._setValue_array,pd.prototype._setValue_array_setNeedsUpdate,pd.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pd.prototype._setValue_arrayElement,pd.prototype._setValue_arrayElement_setNeedsUpdate,pd.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pd.prototype._setValue_fromArray,pd.prototype._setValue_fromArray_setNeedsUpdate,pd.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var md=new V,hd=class{constructor(e,t,n=0,r=1/0){this.ray=new er(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error(`THREE.Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return md.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(md),this}intersectObject(e,t=!0,n=[]){return _d(e,this,n,t),n.sort(gd),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)_d(e[r],this,n,t);return n.sort(gd),n}};function gd(e,t){return e.distance-t.distance}function _d(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)_d(r[e],t,n,!0)}}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`170`}})),typeof window<`u`&&(window.__THREE__?console.warn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`170`);function vd(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new ci,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=yd(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=yd(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}return c}function yd(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Qr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var bd=1200,xd=Object.entries(E).map(([e,t])=>({name:t.name,x:g[e].center[0],y:g[e].center[1]})),Sd={scout:{hp:100,speed:2.6,range:6,damage:5,cd:1.5,color:`#d8864e`},guard:{hp:210,speed:1.55,range:8,damage:9,cd:2,color:`#b45c4c`},boss:{hp:1200,speed:1.25,range:11,damage:16,cd:2.5,color:`#e4a149`}};function Cd(e=1829){return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0,e/4294967296)}var K=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y);function wd(e){return{player:1.78,scout:1.74,guard:1.86,boss:2.04}[e]??1.78}var Td={residential:{wall:9799801,trim:5399639,roof:6380375,glass:3425602,glow:0xfbc77a},medical:{wall:0xb3b6a8,trim:5538939,roof:6519159,glass:3561050,glow:0xb2f2c8},checkpoint:{wall:6780534,trim:3426892,roof:4938070,glass:2374208,glow:0xffbd69},commercial:{wall:7108988,trim:3227723,roof:4674653,glass:1653060,glow:5300180},metro:{wall:7830899,trim:3623493,roof:5529947,glass:2376510,glow:0x9ccfbb},freight:{wall:8483940,trim:5196098,roof:5327685,glass:3292478,glow:0xffa451}};function Ed(e,t){return{south:`checkpoint`,market:`commercial`,homes:`residential`,medical:`medical`,metro:`metro`,freight:`freight`}[D(e,t)]}var Dd=new Map;function q(e,t=.82,n=.03,r=0){let i=[e,t,n,r].join(`/`);return Dd.has(i)||Dd.set(i,new Eu({color:e,roughness:t,metalness:n,emissive:r?e:0,emissiveIntensity:r})),Dd.get(i)}function Od(e=12,t=`asphalt`){let n=document.createElement(`canvas`);n.width=n.height=256;let r=n.getContext(`2d`),i=Cd(e);r.fillStyle=t===`asphalt`?`#777d7c`:`#a1a4a0`,r.fillRect(0,0,256,256);for(let e=0;e<11500;e++){let e=80+Math.floor(i()*100);r.fillStyle=`rgba(`+e+`,`+e+`,`+e+`,`+(.12+i()*.3)+`)`,r.fillRect(i()*256,i()*256,1+i()*2,1+i()*2)}if(t===`asphalt`)for(let e=0;e<18;e++){let e=i()*256,t=i()*256;r.strokeStyle=`#333a3b42`,r.lineWidth=.5+i(),r.beginPath(),r.moveTo(e,t);for(let n=0;n<5;n++)e+=(i()-.5)*23,t+=i()*16,r.lineTo(e,t);r.stroke()}let a=new al(n);return a.colorSpace=mt,a.wrapS=a.wrapT=te,a.anisotropy=4,a}var kd=new Ci(1,1,1),Ad=new Il(1,1,1,10),jd=new xu(1,1),Md=new V,Nd=new Tn,Pd=new B,Fd=new B,Id=new B(0,1,0),J=class{constructor(){this.buckets=new Map}part(e,t,n,r,i,a,o,s,c=0){Pd.set(t,n+a/2,r),Fd.set(i,a,o),Nd.setFromAxisAngle(Id,c),Md.compose(Pd,Nd,Fd);let l=e.index?e.toNonIndexed():e.clone();l.applyMatrix4(Md),this.buckets.has(s)||this.buckets.set(s,[]),this.buckets.get(s).push(l)}box(e,t,n,r,i,a,o,s=0){this.part(kd,e,t,n,r,i,a,o,s)}cylinder(e,t,n,r,i,a){this.part(Ad,e,t,n,r,i,r,a)}sphere(e,t,n,r,i,a,o){this.part(jd,e,t,n,r,i,a,o)}finish(e=!0){let t=new Xs;for(let[n,r]of this.buckets){let i=vd(r,!1);if(r.forEach(e=>e.dispose()),!i)continue;let a=new bi(i,n);a.castShadow=e&&n.emissive.getHex()===0,a.receiveShadow=!0,t.add(a)}return t}};function Ld(e,t=`#c9e5df`,n=256){let r=document.createElement(`canvas`);r.width=n,r.height=64;let i=r.getContext(`2d`);i.fillStyle=`#0c1b22e6`,i.fillRect(0,0,n,64),i.strokeStyle=t,i.lineWidth=2,i.strokeRect(2,2,n-4,60),i.fillStyle=t,i.font=`bold 25px system-ui,sans-serif`,i.textAlign=`center`,i.textBaseline=`middle`,i.fillText(e,n/2,32,n-12);let a=new al(r);a.colorSpace=mt;let o=new Dc(new pc({map:a,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));return o.scale.set(n/100,.64,1),o.renderOrder=15,o}function Rd(e){let t=Td[Ed(e.x,e.y)],n=Cd(91+e.id*87),r=new J,i=q(t.wall),a=q(t.trim),o=q(t.roof),s=q(t.glass,.25,.15),c=q(t.glow,.7,0,1.2),l=e.w,u=e.h,d=e.d;r.box(l/2,0,d/2,l,u,d,i),r.box(l/2,0,d/2,l+.22,.28,d+.22,a),r.box(l/2,u-.14,d/2,l+.25,.28,d+.25,o);for(let e=1.15;e<u-.35;e+=1.35){r.box(l/2,e-.15,d+.035,l,.12,.14,a),r.box(l+.035,e-.15,d/2,.14,.12,d,a);for(let t=.68;t<l-.4;t+=1.15)r.box(t,e,d+.045,.85,.74,.13,a),r.box(t,e+.08,d+.12,.67,.56,.035,n()<.13?c:s),r.box(t,e+.08,d+.15,.045,.56,.06,a);for(let t=.68;t<d-.4;t+=1.15)r.box(l+.045,e,t,.13,.74,.85,a),r.box(l+.12,e+.08,t,.035,.56,.67,n()<.11?c:s)}for(let e=0;e<=l+.01;e+=Math.max(2,l/4))r.box(e,0,d+.09,.16,u,.22,a);for(let e=0;e<=d+.01;e+=Math.max(2,d/4))r.box(l+.09,0,e,.22,u,.16,a);for(let e of[.12,d-.12])r.box(l/2,u,e,l,.38,.18,a);for(let e of[.12,l-.12])r.box(e,u,d/2,.18,.38,d,a);r.box(1.5,u,.9,1.7,.9,1.2,o),r.box(1.5,u+.91,.9,1.82,.1,1.32,a),r.box(l-1.6,u,d-1.4,1.4,.65,1.15,a);for(let e=0;e<4;e++)r.box(l-2.05+e*.3,u+.66,d-1.4,.12,.04,1,i);if(t===Td.commercial)r.box(l/2,.3,d+.22,l-.5,.9,.14,s),r.box(l/2,1.35,d+.6,l+.4,.13,1.3,a),r.box(l/2,1.49,d+1.2,l+.35,.1,.08,c),r.box(l-.6,2,d+.27,.75,2.9,.22,c);else if(t===Td.freight){for(let e=1;e<l;e+=1.05)r.box(e,0,d+.08,.11,u,.12,a);r.box(l*.5,.1,d+.1,l*.55,2.4,.2,a);for(let e=0;e<7;e++)r.box(l*.5,.2+e*.32,d+.24,l*.54,.055,.06,o)}else r.box(l*.5,.02,d+.15,2.1,2.25,.15,s),r.box(l*.5,2.25,d+.55,3.2,.18,1.3,a);let f=r.finish(),p=Ld(e.sign,t===Td.commercial?`#61f2d7`:`#e5c38a`,192);return p.position.set(l*.5,Math.min(u+.25,2.65),d+.7),p.scale.set(1.9,.47,1),p.material.depthTest=!0,f.add(p),f.position.set(e.x,0,e.y),f}function zd(e){let t=new J,n=q(2439228),r=q(6517614,.55,.4),i=q(1516327);if(e.kind===`car`||e.kind===`truck`){let n=e.kind===`truck`,a=n?4.5:2.9,o=n?1.9:1.45,s=q(n?8090465:6847355,.34,.35),c=q(2309192,.2,.3);t.box(0,.26,0,o,.55,a,s),t.box(0,.81,n?-.95:.15,o*.83,.53,n?1.35:1.4,c),t.box(0,1.34,n?-.95:.15,o*.87,.07,n?1.4:1.45,s),n&&t.box(0,.75,.95,o,1.1,2.2,q(8680538));for(let e of[-o*.49,o*.49])for(let n of[-a*.32,a*.32])t.box(e,.05,n,.3,.49,.58,i),t.box(e,.2,n,.33,.18,.2,r);for(let e of[-o*.32,o*.32])t.box(e,.48,a*.51,.34,.19,.06,q(0xffdf9b,.7,0,.65)),t.box(e,.48,-a*.51,.3,.15,.06,q(0xb52d22,.7,0,.35));t.box(0,.2,a*.51,o+.06,.13,.12,r)}else if(e.kind===`lamp`)t.cylinder(0,0,0,.09,3.3,r),t.box(.25,3.22,0,.63,.1,.14,r),t.box(.56,3.15,0,.36,.1,.25,q(0xffc57b,.8,0,2.3));else if(e.kind===`tree`){t.cylinder(0,0,0,.16,2,q(5327164));for(let e=0;e<6;e++){let n=e*1.9;t.sphere(Math.cos(n)*.65,1.7+e%3*.2,Math.sin(n)*.65,.8,.82,.7,q([3493443,4217675,5269069][e%3]))}}else if(e.kind===`container`){let i=q(e.color||8545100);t.box(0,0,0,2.15,1.95,3.7,i);for(let e=-1.7;e<1.8;e+=.27)for(let r of[-1.09,1.09])t.box(r,.12,e,.08,1.72,.075,n);for(let e of[-.99,.99])for(let n of[-1.76,1.76])t.box(e,0,n,.13,2.03,.13,r);t.box(0,1.96,0,2.2,.1,3.75,r)}else if(e.kind===`barrier`){t.box(0,0,0,1.55,.22,.65,q(7830640)),t.box(0,.22,0,1.4,.67,.4,q(0x9b937e));for(let e=-.55;e<.65;e+=.4)t.box(e,.52,.21,.22,.19,.02,q(0xe3b051))}else if(e.kind===`metro`){t.box(0,0,0,3.8,.18,2.8,r);for(let e of[-1.65,1.65])for(let n of[-1.15,1.15])t.box(e,.18,n,.13,2.4,.13,r);t.box(0,2.58,0,3.8,.2,2.75,q(7510420,.4,.25)),t.box(0,2.77,1.39,3.8,.08,.06,q(6679243,.7,0,2));for(let e=0;e<6;e++)t.box(0,.05+e*.035,-.8+e*.31,2.6,.06,.3,n)}else if(e.kind===`gate`){for(let e of[-2.4,2.4])t.box(e,0,0,.32,3.4,.32,r),t.box(e,0,0,.9,.35,.9,n);t.box(0,3.28,0,5.1,.26,.32,r),t.box(0,3.53,0,2.4,.62,.18,q(2840144)),t.box(0,3.75,.12,2.2,.08,.04,q(8906934,.7,0,1.5))}else t.box(0,0,0,.65,.73,.68,q(4283212)),t.box(0,.73,0,.72,.09,.74,r);let a=t.finish();if(a.position.set(e.x,0,e.y),a.rotation.y=(e.rot||0)*Math.PI/2,e.kind===`metro`||e.kind===`gate`){let t=Ld(e.kind===`metro`?`M / 地铁入口`:`07 / QUARANTINE`,`#91efd3`);t.position.set(0,e.kind===`metro`?3.08:4.17,0),a.add(t)}return a}function Bd(){let e=new J,t=q(8414788),n=q(4340784),r=q(0xe8b860,.7,0,.55);e.box(0,.03,0,.95,.49,.72,t);for(let t of[-.34,.34])e.box(t,.02,0,.11,.53,.78,n);e.box(0,.25,.37,.18,.14,.04,r);let i=e.finish(),a=new Xs;a.position.set(0,.52,-.35);let o=new J;return o.box(0,0,.35,1,.1,.74,t),o.box(0,.09,.35,.82,.035,.58,n),a.add(o.finish()),i.add(a),{group:i,lid:a}}var Vd=new Map,Hd=q(6452601,.36,.65),Ud=q(2503221,.86),Wd=q(5465958),Gd={reed:{length:.62,barrel:.26,stock:.25,tint:7703410,mag:.16,flash:1,kick:.9,sound:[112,.08,`sawtooth`]},pulse:{length:.38,barrel:.09,stock:.13,tint:5401974,mag:.23,flash:.75,kick:.55,sound:[193,.055,`square`]},larch:{length:.71,barrel:.35,stock:.28,tint:9924424,mag:.11,scope:!0,flash:1.15,kick:1.1,sound:[84,.14,`triangle`]},kiln:{length:.46,barrel:.18,stock:.24,tint:9988686,mag:.21,twin:!0,flash:1.5,kick:1.55,sound:[65,.2,`sawtooth`]},orbit:{length:.56,barrel:.22,stock:.19,tint:8493210,mag:.2,rail:!0,flash:.85,kick:.8,sound:[221,.095,`triangle`]},zenith:{length:.86,barrel:.49,stock:.32,tint:7897461,mag:.09,scope:!0,flash:1.35,kick:1.4,sound:[77,.22,`square`]}};function Kd(e){let t=new J,n=Gd[e];if(n){let e=q(n.tint,.58,.35),r=n.length+n.barrel;if(t.box(0,0,n.length/2,.14,.14,n.length,e),t.box(0,-.065,-n.stock/2,.14,.13,n.stock,Ud),t.box(0,.03,n.length+n.barrel/2,n.twin?.16:.06,.07,n.barrel,Hd),t.box(0,-.13,.01,.09,.15,.1,Hd),n.scope&&t.box(0,.15,.29,.09,.09,.26,Ud),n.twin&&t.box(.075,.07,r-.07,.065,.06,.23,Hd),n.rail)for(let e=0;e<4;e++)t.box(0,.1,.22+e*.075,.18,.03,.035,Hd)}else if(e===`cap`||e===`visor`)t.sphere(0,1.56,0,.19,.13,.19,q(e===`cap`?7901825:5398112)),e===`visor`&&t.box(0,1.42,.155,.34,.16,.065,q(9484730,.23,.55));else if([`vest`,`plate`,`shell`].includes(e)){let n={vest:.45,plate:.51,shell:.56}[e],r=q({vest:6850169,plate:7700615,shell:9075043}[e]);if(t.box(0,.89,.12,n,.39,.17,r),e!==`vest`)for(let n of[-.28,.28])t.box(n,1.17,0,.2,e===`shell`?.29:.18,.33,r)}else{let n={sack:.73,field:1,haul:1.23}[e];t.box(0,.84,-.23,.44*n,.47*n,.29*n,Wd);for(let e of[-.13,.13])t.box(e,.85,-.39,.1,.31*n,.08,Ud)}let r=t.finish();if(n){let e=new J;e.box(0,-n.mag,.16,.1,n.mag,.13,Ud),n.twin&&e.cylinder(0,-.16,.16,.14,.14,Hd);let t=e.finish();t.name=`magazine`,r.add(t)}return r}function qd(e){return Vd.has(e)||Vd.set(e,Kd(e)),Vd.get(e).clone()}function Jd(e,t={}){e.fitted??(e.fitted={});for(let n of[`weapon`,`helmet`,`armor`,`pack`]){let r=t[n],i=e.fitted[n],a=n===`weapon`&&t.mods||[],o=a.join(`/`);if(((i==null?void 0:i.name)!==r||r&&i.userData.signature!==o)&&(i==null||i.removeFromParent(),delete e.fitted[n],n===`weapon`&&(e.magazine=null),r)){let t=qd(r);t.userData.signature=o;for(let e of a){let[,,n]=k[e],r=k[e][1];if(!Vd.has(e)){let t=new J,i=r===`nose`?.69:r===`grip`?-.05:.27,a=r===`optic`?.16:r===`mag`?-.21:0;t.box(0,a,i,.09+n*.018,.09+(r===`mag`?.16:0),.12+n*.045,Hd),Vd.set(e,t.finish())}t.add(Vd.get(e).clone())}n===`weapon`&&(e.magazine=t.getObjectByName(`magazine`)),t.name=r,(n===`weapon`?e.gun:e.body).add(t),e.fitted[n]=t}}}var Yd=`ember-control-layout-v1`,Xd={stick:[`摇杆`,[`fixed`,`固定`],[`floating`,`浮动`]],aim:[`自动瞄准`,[`on`,`开启`],[`off`,`关闭`]],scale:[`按键大小`,[`1`,`标准`],[`1.12`,`大`],[`1.22`,`特大`]],inset:[`按键位置`,[`0`,`靠边`],[`12`,`内移`],[`24`,`再内移`]],opacity:[`按键透明度`,[`1`,`不透明`],[`0.8`,`80%`],[`0.65`,`65%`]],shake:[`镜头震动`,[`on`,`开启`],[`off`,`关闭`]]};function Zd(){let e={};try{e=JSON.parse(localStorage.getItem(Yd))||{}}catch{}let t={},n=document.querySelector(`#controls-settings`);for(let[i,[a,...o]]of Object.entries(Xd)){t[i]=o.some(([t])=>t===e[i])?e[i]:o[0][0];let s=document.createElement(`label`);s.textContent=a;let c=document.createElement(`select`);c.name=i,o.forEach(([e,t])=>c.add(new Option(t,e))),c.value=t[i],s.append(c),n.append(s),c.onchange=()=>{t[i]=c.value,r();try{localStorage.setItem(Yd,JSON.stringify(t))}catch{}}}function r(){let e=document.documentElement;e.dataset.joystick=t.stick;for(let n of[`scale`,`opacity`,`inset`])e.style.setProperty(`--control-`+n,t[n]+(n===`inset`?`px`:``))}return r(),t}var Qd={reed:{fall:.76,floor:.8,plate:1,bloom:.013},pulse:{fall:.49,floor:.57,plate:.89,bloom:.024},larch:{fall:.83,floor:.91,plate:1.23,bloom:.009},kiln:{fall:.55,floor:.61,plate:1.08,bloom:.026},orbit:{fall:.75,floor:.78,plate:1.03,bloom:.014},zenith:{fall:.9,floor:.96,plate:1.38,bloom:.005}};function $d(e,t){return e>t*.7?1:e>t*.3?2:3}function ef(e,t,n,r,i){let a=Qd[e],o=n/r,s=1-(1-a.floor)*Math.max(0,Math.min(1,(o-a.fall)/(1-a.fall)));if(i.type!==`boss`)return t*s*(i.type===`guard`?a.plate:1);let c=$d(i.hp,i.max),l=c===1?.34:c===2?i.wind>0?.93:.45:i.vent>0?1.45:.56;return t*s*a.plate*l}function tf(e,t,n,r){let i=$d(t.hp,t.max);return t.stage!==i&&(t.stage=i,t.enraged=i>=2,r&&e.notify([``,`守卫架盾 · 移动躲避压制`,`装甲破损 · 蓄力时核心暴露`,`守卫强攻 · 散热时反击`][i])),t.vent>0&&(t.vent=Math.max(0,t.vent-n),!0)}var nf=[`普通`,`优良`,`精良`,`稀有`,`典藏`,`绝密`],rf={reed:[30,.17,30,1.15,17],pulse:[20,.09,36,1.4,13],larch:[48,.34,18,1.65,23],kiln:[68,.65,8,1.85,11],orbit:[38,.14,24,1.25,20],zenith:[92,.85,6,2.1,28]},af={};function of(e,t,n,r={}){for(let[i,a,o,s=0,c=1,l=1,u=1,d]of n)af[i]={type:i,name:a,category:e,icon:t,tier:s,value:o,w:c,h:l,stack:u,use:null,equip:!1,material:!1,secure:!1,description:d||a+`。`+(r.note||`可在避难所商人处出售。`),...r}}of(`武器`,`weapon`,[[`reed`,`芦苇卡宾枪`,420,0,3,1],[`pulse`,`脉冲短铳`,580,1,2,1],[`larch`,`落叶巡防枪`,850,2,3,1],[`kiln`,`窑火重铳`,760,2,2,2],[`orbit`,`环轨步枪`,1350,3,3,2],[`zenith`,`天顶精确枪`,1700,4,4,1]],{equip:`weapon`,note:`主武器；在战备台查看性能。`}),of(`护甲`,`armor`,[[`vest`,`布面护甲`,160,0,2,2],[`plate`,`复合护甲`,450,2,2,2],[`shell`,`重装外壳`,980,3,2,3]],{equip:`armor`}),of(`护甲`,`helmet`,[[`cap`,`巡逻盔`,90,0,2,1],[`visor`,`面罩盔`,270,2,2,1]],{equip:`helmet`}),of(`背包`,`pack`,[[`sack`,`轻便挎包`,110,0,2,2],[`field`,`巡勤背包`,320,1,2,2],[`haul`,`货运背架`,690,3,2,3]],{equip:`pack`}),of(`弹药`,`ammo`,[[`round`,`通用弹`,2,0,1,1,60]],{use:`ammo`}),of(`医疗`,`med`,[[`wrap`,`敷料`,35,0,1,1,5],[`kit`,`急救包`,95,1,1,1,3],[`trauma`,`创伤包`,220,2,1,2,2]],{use:`heal`}),of(`机械`,`parts`,[[`bolt`,`紧固件`,45,0,1,1,8],[`wire`,`铜线`,55,0,1,1,6],[`spring`,`弹簧`,70,1,1,1,5],[`bearing`,`轴承`,115,1,1,1,4],[`gear`,`齿轮组`,190,2,2,1,3],[`motor`,`伺服马达`,380,3,2,2],[`filter`,`滤芯`,100,1,1,2,3],[`alloy`,`合金板`,230,2,2,1,3]],{material:!0,secure:!0,note:`可用于避难所建设或制造。`}),of(`电子`,`chip`,[[`cell`,`干电池`,30,0,1,1,6],[`relay`,`继电器`,95,1,1,1,4],[`board`,`电路板`,140,2,2,1,3],[`chip`,`控制芯片`,310,3,1,1,3],[`lens`,`光学镜片`,220,2,1,1,3],[`radio`,`便携电台`,290,2,2,1],[`drive`,`加密硬盘`,520,3,2,1],[`coil`,`感应线圈`,120,1,1,1,4]],{material:!0,secure:!0,note:`可交付设施或出售。`}),of(`民用`,`supply`,[[`cloth`,`防水布`,40,0,1,1,5],[`soap`,`消毒皂`,60,0,1,1,5],[`water`,`净水罐`,80,1,1,2,3],[`tea`,`旧城茶叶`,155,1,1,1,4],[`film`,`底片盒`,190,2,1,1,3],[`key`,`货站钥匙`,230,2,1,1,3],[`card`,`车站门禁卡`,260,2,1,1,3]],{secure:!0,material:!0}),of(`收藏`,`relic`,[[`watch`,`检疫怀表`,450,2,1,1],[`jade`,`旧城玉佩`,720,3,1,1],[`coin`,`纪念金币`,1050,4,1,1],[`map`,`工程蓝图`,650,3,2,1],[`idol`,`琥珀雕像`,1320,4,1,2],[`core`,`守卫核心`,3500,5,2,2],[`seal`,`应急金印`,2400,5,2,1]],{secure:!0,material:!0});for(let[e,[t,n,r,i]]of Object.entries(k))of(`配件`,`module`,[[e,t,i,r,1,1]],{socket:n,secure:!0,description:`可安装到主武器，在工坊对比属性。`});var sf=new Set([`bolt`,`wire`,`spring`,`bearing`,`gear`,`motor`,`filter`,`alloy`,`cell`,`relay`,`board`,`chip`,`drive`,`coil`,`cloth`,`soap`,`water`,`core`]);for(let e of Object.values(af))e.material=sf.has(e.type),e.material||e.use||e.equip||e.socket||(e.description=e.type===`key`?`开启北部货运港密库，使用后消耗。`:e.type===`card`?`开启地铁站密库，使用后消耗。`:e.name+`。可在商人处兑换资金。`);var Y=af,cf={sack:[3,4],field:[4,5],haul:[5,6]},lf={wrap:25,kit:45,trauma:80};function uf(e,t=1,n={}){if(!Y[e]||!Number.isInteger(t)||t<1||t>Y[e].stack)throw Error(`物品数量无效`);return{id:crypto.randomUUID(),type:e,qty:t,...n}}var df=e=>(e.bound?0:Math.round(Y[e.type].value*e.qty*(e.salvageRate??1)*(.65+.35*A(e))))+Object.values(e.mods||{}).reduce((e,t)=>e+df(t),0)+(e.magazine||[]).reduce((e,t)=>e+(t.bound?0:t.qty*Y.round.value),0),ff=e=>e.reduce((e,t)=>e+df(t),0),pf={standard:1.5,weapon:1.68,round:2,medical:[0,1.5,1.18,1.05]},mf={store:[[150,{bolt:1}],[3200,{alloy:3,gear:2,cloth:3}]],shop:[[1250,{wire:2,spring:2}],[4750,{motor:2,board:3,gear:2}]],med:[[690,{soap:2,cloth:2}],[2850,{filter:3,relay:2,water:2}]],intel:[[890,{cell:3,wire:2}],[3400,{chip:2,drive:1,relay:2}]],security:[[1150,{bolt:3,wire:2}],[4200,{bearing:3,coil:3,alloy:2}]]},hf={south:{fill:.64,regional:.29},homes:{fill:.72,regional:.45},market:{fill:.7,regional:.42},medical:{fill:.8,regional:.52},metro:{fill:.79,regional:.53},freight:{fill:.77,regional:.47}},gf={scout:.27,guard:.49,boss:.62},_f=.36,vf={repairFraction:.58,wearPerShot:35e-5,wearPerDamage:.0014,minCondition:.35},yf=[`bolt`,`wire`,`spring`,`bearing`,`gear`,`motor`,`filter`,`alloy`,`cell`,`relay`,`board`,`chip`,`drive`,`coil`,`cloth`,`soap`,`water`],bf=(e,t,n=!1)=>({w:e,h:t,secure:n,items:[]});function xf(e,t=e.rot){let n=Y[e.type];return t?[n.h,n.w]:[n.w,n.h]}function Sf(e,t,n,r,i=t.rot){let[a,o]=xf(t,i);return e.secure&&!Y[t.type].secure||!Number.isInteger(n)||!Number.isInteger(r)||n<0||r<0||n+a>e.w||r+o>e.h?!1:e.items.every(e=>{let[i,s]=xf(e);return e.id===t.id||n+a<=e.x||e.x+i<=n||r+o<=e.y||e.y+s<=r})}function Cf(e,t,n,r,i=!1){return Sf(e,t,n,r,i)?(Object.assign(t,{x:n,y:r,rot:i}),e.items.includes(t)||e.items.push(t),!0):!1}function wf(e,t){for(let n of[!1,!0])for(let r=0;r<e.h;r++)for(let i=0;i<e.w;i++)if(Sf(e,t,i,r,n))return[i,r,n]}function Tf(e,t){if(e.items.some(e=>e.id===t.id)||e.secure&&!Y[t.type].secure)return!1;let n=Y[t.type].stack,r=e.items.filter(e=>e.type===t.type&&!!e.bound==!!t.bound&&!!e.found==!!t.found&&!!e.locked==!!t.locked&&e.qty<n),i=r.reduce((e,t)=>e+n-t.qty,0),a=i<t.qty?wf(e,t):null;if(i<t.qty&&!a)return!1;for(let e of r){let r=Math.min(t.qty,n-e.qty);if(e.qty+=r,e.fresh||(e.fresh=t.fresh),t.qty-=r,!t.qty)return!0}return Cf(e,t,...a)}function Ef(e,t,n){let r=e.findIndex(e=>e.id===n);return r<0||e===t.items||!Tf(t,e[r])?!1:(e.splice(r,1),!0)}function Df(e,t){if(t.qty<2)return!1;let n=Math.floor(t.qty/2),r=uf(t.type,n,{bound:t.bound,found:t.found,locked:t.locked,fresh:t.fresh}),i=wf(e,r);return i?(t.qty-=n,Cf(e,r,...i)):!1}function Of(e){let t=bf(e.w,e.h,e.secure);for(let n of structuredClone(e.items).sort((e,t)=>Y[t.type].w*Y[t.type].h-Y[e.type].w*Y[e.type].h))if(!Tf(t,n))return!1;return e.items=t.items,!0}function kf(e,t,n){let r=n;for(let n of[...e].filter(e=>e.type===t)){let t=Math.min(r,n.qty);if(n.qty-=t,r-=t,n.qty||e.splice(e.indexOf(n),1),!r)break}return n-r}var Af=[[8,8],[9,12],[12,14]];function jf(e){return{...bf(...Af[e.levels.store-1]),items:e.stock}}function Mf(e,t=`area`){let n=e=>Y[e.type].w*Y[e.type].h,r=(e,r)=>t===`value`?df(r)-df(e):t===`tier`?Y[r.type].tier-Y[e.type].tier:t===`category`?Y[e.type].category.localeCompare(Y[r.type].category,`zh`):n(r)-n(e),i=[...e.stock].sort((e,t)=>r(e,t)||n(t)-n(e)),a=jf(e);a.items=[];for(let t of i){let n=wf(a,t);n?Cf(a,t,...n):e.pending.push(t)}e.stock=a.items}function Nf(e,t,n,r){let i=jf(e),a=i.items.find(e=>e.id===t);if(!a||!Cf(i,a,n%i.w,Math.floor(n/i.w),r??a.rot))throw Error(`此处空间不足，或与其他物品重叠`)}function Pf(e,t){let n=jf(e),r=n.items.find(e=>e.id===t);if(!r||!Df(n,r))throw Error(`拆分需要至少两件物品和一块空位`)}function Ff(e,t,n){let r=e.stock.find(e=>e.id===t),i=e.stock.find(e=>e.id===n);if(!r||!i||r===i||r.type!==i.type||!!r.bound!=!!i.bound||!!r.locked!=!!i.locked)throw Error(`仅可堆叠同类且锁定状态相同的物品`);let a=Math.min(r.qty,Y[r.type].stack-i.qty);if(!a)throw Error(`目标堆叠已满`);r.qty-=a,i.qty+=a,i.fresh||(i.fresh=r.fresh),r.qty||e.stock.splice(e.stock.indexOf(r),1)}function If(e){if(e.version!==5||!Array.isArray(e.stock)||!Array.isArray(e.pending))throw Error(`旧档结构不兼容`);let t=structuredClone(e);return Mf(t),t.version=6,t}var Lf=e=>[0,64,108,168][e.levels.store],Rf=e=>e.stock.reduce((e,t)=>e+Y[t.type].w*Y[t.type].h,0),zf=(e,t)=>Math.ceil(Y[e].value*(Y[e].use===`heal`?pf.medical[t.levels.med]:e===`round`?pf.round:Y[e].equip===`weapon`?pf.weapon:pf.standard)),Bf={larch:2,kiln:2,orbit:3,zenith:3,shell:3,trauma:2};function Vf(e,t){var n,r;return yf.includes(t)?!!((n=e.archive)!=null&&(n=n.samples)!=null&&n[t]):(((r=k[t])==null?void 0:r[2])||Bf[t]||1)<=e.levels[t===`trauma`?`med`:`shop`]}function Hf(e,t){t.fresh||(t.fresh=!!t.found),t.found=!1;for(let e of t.magazine||[])e.found=!1;for(let n of e.stock.filter(e=>e.type===t.type&&!!e.bound==!!t.bound&&!!e.locked==!!t.locked)){let e=Math.min(Y[t.type].stack-n.qty,t.qty);if(n.qty+=e,e&&(n.fresh||(n.fresh=t.fresh)),t.qty-=e,!t.qty)return}let n=jf(e),r=wf(n,t);r?Cf(n,t,...r):e.pending.push(t)}function Uf(e,t,n=1){if(!Y[t]||!Number.isInteger(n)||n<1||!Vf(e,t)||e.cash<zf(t,e)*n)throw Error(`资金不足或设施尚未解锁`);for(e.cash-=zf(t,e)*n;n;){let r=Math.min(Y[t].stack,n);Hf(e,uf(t,r)),n-=r}}function Wf(e,t){let n=e.stock.filter(e=>t.includes(e.id)&&!e.bound&&!e.locked);e.cash+=n.reduce((e,t)=>e+df(t),0),e.stock=e.stock.filter(e=>!n.includes(e))}function Gf(e){for(let t of e.pending.splice(0))Hf(e,t)}var Kf=e=>{var t;return[`armor`,`helmet`,`weapon`].includes((t=Y[e==null?void 0:e.type])==null?void 0:t.equip)};function qf(e){let t=Math.max(0,1-A(e));return{cash:Math.ceil(Y[e.type].value*t*vf.repairFraction),parts:t>0?Math.max(1,Math.ceil(t*3)):0,material:Y[e.type].equip===`weapon`?`bolt`:`cloth`}}function Jf(e,t){let n=e.stock.find(e=>e.id===t);if(!n||!Kf(n))throw Error(`选择仓库中的装备`);let r=qf(n);if(!r.parts)throw Error(`装备状态完好`);if(e.cash<r.cash||e.stock.filter(e=>e.type===r.material).reduce((e,t)=>e+t.qty,0)<r.parts)throw Error(`修理资金或材料不足`);kf(e.stock,r.material,r.parts),e.cash-=r.cash,n.condition=1}function Yf(e,t,n,r){var i,a;let o=e.stock.find(e=>e.id===t);if(!o||!rf[o.type]||e.active)throw Error(`请先选择仓库内的主武器`);let s=r?e.stock.find(e=>e.id===r):null,c=(i=o.mods)==null?void 0:i[n];if(r&&(!s||((a=k[s.type])==null?void 0:a[1])!==n))throw Error(`配件已移动或槽位不符`);if(!s&&!c)throw Error(`槽位为空`);if(s&&k[s.type][2]>e.levels.shop)throw Error(`军械工坊等级不足`);let l={...o.mods};s?l[n]=s:delete l[n];let u=ee(rf[o.type],{...o,mods:l})[2];if((o.loaded||0)>u&&o.magazine&&o.magazine.reduce((e,t)=>e+t.qty,0)!==o.loaded)throw Error(`弹匣记录不一致，装备仍按原状保留`);if(s&&e.stock.splice(e.stock.indexOf(s),1),o.mods=l,c&&Hf(e,c),(o.loaded||0)<=u)return;o.magazine??(o.magazine=[{type:`round`,qty:o.loaded,bound:o.bound,found:o.found}]);let d=o.loaded-u;for(;d>0;){let t=o.magazine.at(-1);if(!t)throw Error(`弹匣记录不完整`);let n=Math.min(t.qty,d);Hf(e,uf(`round`,n,{bound:t.bound,found:t.found})),d-=n,t.qty-=n,t.qty||o.magazine.pop()}o.loaded=u}function Xf(e,t){e&&(e.condition=Math.max(vf.minCondition,A(e)-t))}function Zf(e,t=8,n=1){let r=new Map,i=(e,t)=>e+`,`+t;for(let a of e)for(let e=Math.floor((a.y-n)/t);e<=Math.floor((a.y+a.d+n)/t);e++)for(let o=Math.floor((a.x-n)/t);o<=Math.floor((a.x+a.w+n)/t);o++){let t=i(o,e);r.has(t)||r.set(t,[]),r.get(t).push(a)}let a=[];return(o,s,c)=>c>n?e:r.get(i(Math.floor(o/t),Math.floor(s/t)))||a}var Qf=class{constructor(e,t,n,r=42){this.cells=new Map,this.active=new Map,this.build=t,this.release=n,this.size=r;for(let t of e){let e=Math.floor((t.x+(t.w||0)/2)/r),n=Math.floor((t.y+(t.d||0)/2)/r),i=e+`,`+n;this.cells.has(i)||this.cells.set(i,{left:1/0,top:1/0,right:-1/0,bottom:-1/0,records:[]});let a=this.cells.get(i),o=t.uid?1.5:3;a.left=Math.min(a.left,t.x-o),a.top=Math.min(a.top,t.y-o),a.right=Math.max(a.right,t.x+(t.w||0)+o),a.bottom=Math.max(a.bottom,t.y+(t.d||0)+o),a.records.push(t)}}update(e,t=40){for(let[n,r]of this.cells){let i=Math.max(r.left-e.x,e.x-r.right,0),a=Math.max(r.top-e.y,e.y-r.bottom,0),o=Math.hypot(i,a);o<t&&!this.active.has(n)&&this.active.set(n,this.build(r.records)),o>t+14&&this.active.has(n)&&(this.release(this.active.get(n)),this.active.delete(n))}}},$f=`platform`,X=e=>e.layer||`street`,ep=[{id:`market-steps`,x:89,y:144,name:`夜市地下通道`},{id:`signal-steps`,x:117,y:83,name:`中央信号站出入口`},{id:`depot-steps`,x:166,y:45,name:`货场维修梯`}],tp=[[89,148],[89,100],[117,100],[117,87],[117,45],[173,45]],np=[{x:96,y:70,w:12,d:11},{x:106,y:73,w:12,d:4.5},{x:82,y:139,w:14,d:12},{x:110,y:82,w:14,d:12},{x:161,y:39,w:16,d:12}],rp=[...[81,86,91].map(e=>({x:123.26,y:e-.24,w:.48,d:.48})),...[0,1,2,3].map(e=>({x:98.6+e*1.22-.525,y:71.1,w:1.05,d:.88})),{x:100.275,y:78.66,w:1.45,d:.68}];function ip(e,t,n=.45){return np.some(r=>e>=r.x+n&&t>=r.y+n&&e<=r.x+r.w-n&&t<=r.y+r.d-n)?!0:tp.slice(1).some(([r,i],a)=>{let[o,s]=tp[a],c=r-o,l=i-s,u=Math.max(0,Math.min(1,((e-o)*c+(t-s)*l)/(c*c+l*l)));return Math.hypot(e-o-c*u,t-s-l*u)<=2.8-n})}var ap={block:(e,t)=>[[0,0,e,t]],L:(e,t)=>[[0,0,e,t*.38],[0,t*.38,e*.34,t*.62]],U:(e,t)=>[[0,0,e,t*.3],[0,t*.3,e*.23,t*.7],[e*.77,t*.3,e*.23,t*.7]],H:(e,t)=>[[0,0,e*.24,t],[e*.76,0,e*.24,t],[e*.24,t*.42,e*.52,t*.2]],court:(e,t)=>[[0,0,e,t*.23],[0,t*.23,e*.23,t*.77],[e*.77,t*.23,e*.23,t*.77],[e*.23,t*.76,e*.26,t*.24]],stagger:(e,t)=>[[0,0,e*.46,t*.7],[e*.47,t*.28,e*.53,t*.72]],terrace:(e,t)=>[[0,0,e*.33,t*.62],[e*.33,t*.09,e*.34,t*.73],[e*.67,t*.19,e*.33,t*.81]]},op=(e,t)=>{let n=Math.max(e,t);return n<=5?`XS`:n<=10?`S`:n<=20?`M`:n<=35?`L`:`XL`},sp={south:[[`sentry`,`南岸岗哨`,14,236,4,4,2.3,`barracks`],[`triage`,`检疫帐篷`,24,234,13,7,2.6,`tent`,`block`,`room`],[`decon`,`消杀棚`,44,227,11,7,2.8,`tent`],[`repair`,`车辆维修站`,20,200,17,9,4,`warehouse`,`block`,`room`],[`mess`,`野战炊事班`,15,185,12,7,2.6,`tent`],[`radio`,`电台`,50,204,5,5,3,`barracks`],[`camp-east`,`东侧营地`,46,157,18,15,2.8,`tent`,`stagger`],[`aid`,`急救营房`,16,166,11,8,3,`barracks`,`block`,`room`],[`check-in`,`封控登记所`,3,196,3.4,4.2,2.2,`barracks`],[`depot`,`军需库`,43,243,18,6,3.3,`warehouse`]],market:[[`arcade`,`沿街骑楼`,77,209,28,11,4,`shop`,`terrace`],[`inn`,`夜航旅店`,110,203,22,18,9,`hotel`,`L`],[`silk`,`绸布行`,74,178,24,15,4,`shop`,`stagger`],[`tea`,`茶市`,115,153,25,10,3.4,`market`,`terrace`],[`cinema`,`旧城戏院`,133,165,23,14,6,`market`,`block`,`room`],[`grocer`,`春禾便利店`,98.8,185,12,10,3.6,`shop`,`block`,`room`],[`hotel`,`河景饭店`,150,147,15,16,10,`hotel`,`L`],[`repair-row`,`修配街`,113,231,30,10,4,`shop`,`terrace`],[`night-market`,`七街夜市`,76,233,20,12,3.6,`market`,`U`],[`cafe`,`渡口咖啡`,141,187,10,8,4,`shop`,`block`,`room`],[`bookshop`,`旧书局`,76,144,9,7,4,`shop`],[`kitchen`,`食坊`,124,188,8,6,3,`shop`]],metro:[[`concourse`,`中央候车厅`,97,39,45,28,7.5,`station`,`block`,`hall`],[`substation`,`牵引变电所`,97,8,19,12,4.5,`warehouse`,`block`,`room`],[`dispatch`,`车辆调度室`,126,14,12,18,6,`office`,`L`],[`signal`,`信号楼`,148,65,8,12,5,`station`],[`vault`,`地铁密库`,134,92,13,10,4,`warehouse`,`block`,`vault`],[`ticket`,`售票所`,99,77,5,5,2.7,`shop`],[`switch`,`道岔控制房`,91,29,5,5,3,`warehouse`],[`exchange`,`换乘值班室`,115,92,11,8,3,`office`,`block`,`room`]],medical:[[`inpatient`,`住院部`,20,10,47,30,7,`hospital`,`U`],[`surgery`,`手术楼`,20,45,45,24,5.6,`clinic`,`H`],[`emergency`,`急诊大厅`,22,76,23,17,4.5,`hospital`,`block`,`ward`],[`lab`,`检验科`,49,88,18,12,3.8,`clinic`,`block`,`room`],[`ambulance`,`急救车库`,2,94,16,10,3.5,`warehouse`,`block`,`room`],[`isolation`,`隔离病房`,3,17,10,15,3.2,`clinic`,`block`,`room`],[`oxygen`,`供氧站`,70,30,6,9,3,`warehouse`],[`dispensary`,`中心药房`,70,8,10,8,4,`clinic`]],homes:[[`mulberry`,`桑树里`,181,151,25,23,4.3,`residential`,`court`],[`lane`,`东巷`,212,155,19,13,3,`residential`,`stagger`],[`orchard`,`果园大院`,225,182,19,19,5.2,`residential`,`U`],[`garage`,`地下车库`,191,180,15,9,3.3,`warehouse`,`block`,`room`],[`school`,`街坊学校`,218,235,25,12,6,`residential`,`L`],[`workshop`,`修鞋铺`,158,221,12,8,3.5,`shop`,`block`,`room`],[`court-west`,`西厢里`,176,214,12,13,3.7,`residential`,`L`],[`hearth`,`炉灶巷`,196,212,15,15,3.1,`residential`,`stagger`],[`bakery`,`社区面包房`,213,188,8,7,3.2,`shop`,`block`,`room`],[`stair`,`阶梯公寓`,168,238,15,11,5.6,`residential`],[`bow`,`弓街`,231,137,15,11,3.2,`residential`,`terrace`],[`well`,`水井铺`,220,204,4,4,2.5,`shop`],[`south-yard`,`南苑宿舍`,185,239,20,10,3.4,`residential`,`terrace`],[`pawn`,`典当行`,177,175,7,6,4,`shop`]],freight:[[`bonded`,`北港保税仓`,178,41,49,22,6,`warehouse`,`block`,`shed`],[`cold-store`,`冷链月台`,216,71,31,16,5,`warehouse`,`block`,`room`],[`crane-shop`,`吊装机修厂`,176,7,21,16,5,`warehouse`,`L`],[`harbor-office`,`港务大楼`,237,42,12,18,7,`office`,`block`,`room`],[`vault`,`军用密库`,179,88,10,9,4,`warehouse`,`block`,`vault`],[`weigh`,`地磅值班室`,161,98,5,5,3,`barracks`],[`fuel`,`油料站`,185,27,9,7,3.4,`warehouse`],[`switch-box`,`道岔控制房`,245,9,4,5,3,`office`]]},cp=new Set([`south-triage`,`market-inn`,`metro-concourse`,`medical-emergency`,`homes-mulberry`,`freight-bonded`]),lp=[],up=[],dp=[],fp=[];function pp(e,t,n,r,i,a={}){up.push({id:e,region:t,x:n,y:r,kind:i,table:i,key:null,chance:1,alternates:[],fixed:[],...a})}for(let[e,t]of Object.entries(sp)){let n=E[e];for(let[r,[i,a,o,s,c,l,u,d,f=`block`,p]]of t.entries()){let t=e+`-`+i;for(let[m,[h,g,_,v]]of ap[f](c,l).entries())lp.push({uid:m?t+`-`+m:t,id:lp.length,region:e,site:t,x:o+h,y:s+g,w:_,d:v,h:u*(m?.82:1),scale:op(c,l),grade:cp.has(t)?`S`:p?`A`:`B`,form:f,style:d,interior:i===`inn`&&e===`market`&&!m?`lobby`:[`hall`,`ward`,`shed`].includes(p)?p:null,recess:p===`room`||p===`vault`?Math.min(6.5,v-3):0,sign:a,c:n.color,kind:r%3});let m=[`hall`,`ward`,`shed`].includes(p),h=p===`vault`?`vault`:r===1&&!p?`loose`:n.kinds[r%3];if(pp(t+`-supply`,e,o+c*.5,s+(m?l*.55:p?l-2:l+1.7),h,{room:p?t:null,key:p===`vault`?e===`metro`?`card`:`key`:null,alternates:p?[]:[{x:o+c*.5+1.2,y:s+l+1.7}]}),m)for(let[r,i,a,u]of[[`east`,.8,.75,n.kinds[0]],[`west`,.15,.25,n.kinds[1]]])pp(t+`-`+r,e,o+c*i,s+l*a,u,{room:t});dp.push([o+c+.8,s+l+1.5,`lamp`])}}for(let[e,t]of Object.entries({south:[[14,219],[29,177],[54,193],[12,151]],market:[[106,170],[113,181],[84,169],[143,205],[150,226]],homes:[[204,196],[220,223],[235,171],[181,234],[217,143]],medical:[[32,43],[50,79],[15,55],[61,103]],metro:[[112,79],[119,33],[147,85],[106,96],[143,7]],freight:[[203,28],[229,67],[201,92],[236,32],[164,72]]}))for(let[n,[r,i]]of t.entries())pp(e+`-field-`+n,e,r,i,n===0?`loose`:E[e].kinds[n%3]);pp(`triage-counter`,`south`,6.2,243,`medical`,{fixed:[`wrap`],drawLimit:0}),pp(`mechanics-locker`,`south`,8,240,`tools`,{fixed:[`bolt`,`wire`],drawLimit:0});for(let[e,t,n,r]of[[`platform-signal`,115,86,`terminal`],[`platform-locker`,86,144,`locker`],[`platform-relay`,162.8,47.2,`tools`],[`platform-control`,100,75,`terminal`]])pp(e,`metro`,t,n,r,{layer:`platform`,fixed:r===`terminal`?[`relay`]:[]});for(let[e,t,n,r,i]of[[`market-inn-supply`,`market-inn`,`locker`,.53,.53],[`market-field-4`,`market-grocer`,`locker`,.8,.85],[`homes-field-0`,`homes-garage`,`tools`,.76,.82],[`medical-emergency-west`,`medical-emergency`,`medical`,.15,.35],[`metro-concourse-west`,`metro-concourse`,`terminal`,.15,.14],[`freight-bonded-east`,`freight-bonded`,`military`,.84,.74]]){let a=up.find(t=>t.id===e),o=lp.find(e=>e.uid===t);Object.assign(a,{room:t,kind:n,table:n,x:o.x+o.w*r,y:o.y+o.d*i,alternates:[]})}for(let[e,t]of Object.entries({south:[[30,211],[38,194],[52,172],[28,150]],market:[[79,159],[106,182],[113,196],[120,222],[144,206],[156,172],[134,146],[99,165],[137,226]],medical:[[27,42],[47,71],[15,91],[33.5,83],[65,40],[51,101],[75,73],[62,84],[18,38]],metro:[[94,83],[113,68],[117,92],[140,79],[120,31],[148,53],[110,91],[116.5,72],[139,18]],homes:[[180,180],[214,173],[206,204],[231,217],[208,234],[242,153],[187,230],[213,209],[193,137]],freight:[[186,36],[199,66],[196,103],[232,22],[218,37],[171,69],[203,83],[235,62],[198,10],[211,25],[227,91]]}))for(let[n,[r,i]]of t.entries())fp.push({id:e+`-patrol-`+n,x:r,y:i,region:e,type:n<E[e].scouts?`scout`:`guard`,layer:e===`metro`&&(n===2||n===7)?`platform`:void 0});fp.push({id:`warden`,region:`freight`,type:`boss`,x:225,y:23}),dp.push([8,233,`gate`],[3.2,246,`truck`],[12.7,247,`watchtower`],[5.5,239,`lamp`],[11.5,244,`car`],[239,5,`gate`]);for(let[e,t]of Object.entries({sandbags:[[15,232],[26,225],[31,213],[46,194],[22,178],[225,32]],truck:[[36,216],[27,162],[172,92],[233,34]],watchtower:[[44,220],[55,185]],marketstall:[[98,168],[102,168],[106,167],[111,168],[121,178],[119,180],[97,175]],container:[[200,12],[204,12],[200,18],[205,19],[217,17],[235,25],[232,81],[235,81],[238,81],[168,58],[172,58]],tree:[[16,147],[23,146],[39,145],[56,142],[63,139],[122,140],[130,141],[137,142],[145,145],[217,123],[228,120],[237,119],[186,192],[215,227],[36,35]],car:[[21,160],[25,160],[29,160],[52,75],[58,75],[64,75],[214,182],[230,228],[126,244],[132,244]],crane:[[207,7],[244,63]],barrier:[[17,222],[32,190],[185,99]],bus:[[97,83],[100,89]]}))for(let[n,r]of t)dp.push([n,r,e]);var mp={convoy:{name:`军用运输车队`,areas:[`freight`,`metro`],table:`military`,goods:[`round`,`gear`],signal:`补给车无线电`,detail:`遗留军需与替换零件`},drop:{name:`紧急空投`,areas:[`homes`,`market`],table:`military`,goods:[`kit`,`cell`],signal:`应急信标`,detail:`医疗包与应急电池`},power:{name:`区域电力恢复`,areas:[`medical`,`metro`],table:`terminal`,goods:[`relay`],signal:`电网重新并联`,detail:`恢复路灯，附近补给终端上线`},cache:{name:`秘密物资仓库`,areas:[`market`,`homes`],table:`vault`,goods:[`drive`],signal:`加密短波`,detail:`随身携带货站钥匙开启储藏柜`},elite:{name:`精英巡逻队`,areas:[`freight`,`medical`],table:`military`,goods:[`alloy`],signal:`护卫队联络`,detail:`重装守卫换防，补给箱内有合金`}},hp=()=>crypto.getRandomValues(new Uint32Array(1))[0];function gp(e){let t=Cd((e^0xa19f82d3)>>>0),n=Object.keys(mp),r=[],i=1+Number(t()>.5);for(let a=0;a<i;a++){let i=n.splice(Math.floor(t()*n.length),1)[0],a=mp[i],o=a.areas[Math.floor(t()*a.areas.length)],s=up.filter(e=>e.region===o&&!e.room&&!e.layer&&!e.key&&!r.some(t=>t.site===e.id)),c=s[Math.floor(t()*s.length)].id;r.push({id:e.toString(36)+`-`+i,kind:i,region:o,site:c})}return r}function _p(e,t){return e.operations||(e.operations=gp(t).map(n=>{let r=e.boxes.find(e=>e.id===n.site),i=mp[n.kind];if(Object.assign(r,{eventId:n.id,table:i.table,kind:i.table,fixed:[...i.goods],key:n.kind===`cache`?`key`:r.key}),n.kind===`cache`&&r.fixed.push(t%2?`map`:`idol`),n.kind===`elite`){let t=e.enemies.find(e=>e.type===`guard`&&e.region===n.region);t&&Object.assign(t,{x:r.x,y:r.y,elite:!0})}let a={...n,x:r.x,y:r.y};return n.kind===`convoy`&&(a.parking=bp(e,a),a.parking&&(e.solids.push(...yp(a.parking)),e.solidIndex=Zf(e.solids))),a})),e.operations}function vp(e,t){return gp(e).map(e=>{let n=mp[e.kind],r=up.find(t=>t.id===e.site);return{...e,title:t>1?n.name:n.signal,where:E[e.region].name,note:t>2?n.detail+` · 参考坐标 `+Math.round(r.x)+` / `+Math.round(r.y):t===2?n.detail:`区域内发现异常活动`}})}function yp(e){return[-1,3.7].map(t=>({x:e.x+.36,y:e.y+t-1.95,w:1.98,d:3.9,material:`metal`}))}function bp(e,t){if(t.kind!==`convoy`)return t;let n=[...e.exits,...ep,...e.enemies,...e.boxes].filter(e=>!e.layer);for(let r of[2,4,6,8,10,14,18,22])for(let[i,s]of[[0,1],[1,0],[-1,0],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){let c={x:t.x+i*r,y:t.y+s*r};if(!yp(c).some(t=>{let r=t.x+t.w/2,i=t.y+t.d/2;return r<3||r>249||i<4||i>248||Math.abs(i-o(r))<9||a.some(e=>Math.abs(r-e.x)<e.width/2+3&&Math.abs(i-o(e.x))<15)||[...e.solids,...e.buildings].some(e=>t.x<e.x+e.w+1&&t.x+t.w>e.x-1&&t.y<e.y+e.d+1&&t.y+t.d>e.y-1)||n.some(e=>e.x>t.x-1.6&&e.x<t.x+t.w+1.6&&e.y>t.y-1.6&&e.y<t.y+t.d+1.6)}))return c}return null}var xp=[[`generator`,21,232,2.35,1.25],[`wash`,31,231,1.35,1.5],[`garden`,189,169,3.1,1.55],[`garden`,198,168,2.6,1.35],[`bench`,194,166,2.5,.77],[`forklift`,205,57,1.48,2.7],[`workbench`,215,31,2.15,1.05],[`stone`,28.5,130,1.2,2.1],[`stone`,33.5,139,1.2,2.1]],Sp=[{x:218,y:12,w:.85,d:.85},{x:232,y:12,w:.85,d:.85},{x:218,y:29,w:.85,d:.85},{x:232,y:29,w:.85,d:.85}];function Cp(e){return e.boxes.filter(e=>e.key&&e.room).map(t=>{let n=e.buildings.find(e=>e.uid===t.room);return{box:t,x:n.x,y:n.y+n.d-.28,w:n.w,d:.28,handle:{x:n.x+n.w/2,y:n.y+n.d+.9}}})}function wp(e,t,n,r){var i;return(i=e.gates)==null?void 0:i.some(e=>e.box.key&&t>e.x-r&&t<e.x+e.w+r&&n>e.y-r&&n<e.y+e.d+r)}function Tp(e){return e.recess&&[`homes`,`market`,`medical`].includes(e.region)}function Ep(e){let t=e.y+e.d-e.recess,n=e.recess,r=[{x:e.x,y:t,w:.2,d:n}];return Tp(e)?r.push({x:e.x+e.w-.2,y:t,w:.2,d:1.5},{x:e.x+e.w-.2,y:t+4.2,w:.2,d:n-4.2}):r.push({x:e.x+e.w-.2,y:t,w:.2,d:n}),(e.uid===`market-grocer`||e.uid===`homes-garage`)&&r.push({x:e.x+e.w*.66,y:t,w:.2,d:n*.49}),e.region===`medical`&&r.push({x:e.x+e.w*.35,y:t,w:.18,d:2.7},{x:e.x+e.w*.69,y:t+3.65,w:e.w*.26,d:.18}),r}function Dp(e){let{x:t,y:n,w:r,d:i}=e,a=.35,o=[],s=(e,r,i,a)=>o.push({x:t+e,y:n+r,w:i,d:a});if(s(0,0,r,a),s(0,0,a,i),s(r-a,0,a,i*.42),s(r-a,i*.42+3,a,i*.58-3),s(0,i-a,r*.5-2,a),s(r*.5+2,i-a,r*.5-2,a),e.interior===`lobby`&&(s(r*.35,0,a,i*.46),s(r*.72,0,a,i*.34)),e.interior===`shed`&&(s(r*.27,0,a,4.1),s(0,i*.4,6,a)),e.interior===`hall`&&(s(r*.21,0,a,3.8),s(r*.73,0,a,4.2)),e.interior===`ward`){for(let e of[.31,.66])s(r*e,0,a,i*.34),s(r*e,i*.68,a,i*.32);s(0,i*.43,r*.21,a),s(r*.73,i*.6,r*.27,a)}return o}var Op={car:[1.45,2.9],truck:[1.9,4.5],container:[2.15,3.7],barrier:[1.4,.45],bus:[2.15,6.4],sandbags:[2.1,.75],marketstall:[1.8,1.35],kiosk:[1.4,1.4],watchtower:[1.5,1.5],fountain:[2.5,2.5],rubble:[1.5,1.1],crane:[2.5,2.5]},kp=Object.fromEntries(Object.values(E).map(e=>[e.name,e.risk+`风险 · `+e.hint]));function Ap(e,t,n,r=.45,i,a=!1){var o;return i===`platform`?!ip(t,n,r)||rp.some(e=>t>e.x-r&&t<e.x+e.w+r&&n>e.y-r&&n<e.y+e.d+r):!a&&s(t,n,r)||wp(e,t,n,r)||t<r||n<r||t>252-r||n>252-r||(((o=e.solidIndex)==null?void 0:o.call(e,t,n,r))||e.solids).some(e=>(!a||e.role!==`obstacle`)&&t>e.x-r&&t<e.x+e.w+r&&n>e.y-r&&n<e.y+e.d+r)}function jp(e,t,n=.1){return e.x<t.x+t.w+n&&e.x+e.w+n>t.x&&e.y<t.y+t.d+n&&e.y+e.d+n>t.y}function Mp(e,t,n=()=>!0){if(n(t.x,t.y)&&!Ap(e,t.x,t.y,.45,t.layer))return{...t};for(let r=.5;r<9;r+=.5)for(let i=0;i<24;i++){let a=i*Math.PI/12,o=t.x+Math.cos(a)*r,s=t.y+Math.sin(a)*r;if(n(o,s)&&!Ap(e,o,s,.45,t.layer))return{...t,x:o,y:s}}return null}function Np(e=()=>0){let r=lp.map(e=>({...e})),i=up.map(e=>({...e})),a={buildings:r,props:[],boxes:i,enemies:[],exits:T,covers:[],solids:[...r]};for(let e of r.filter(e=>e.recess)){let t=e.d-e.recess;a.solids=a.solids.filter(t=>t!==e),a.solids.push({...e,d:t},...Ep(e))}for(let e of r.filter(e=>e.interior))a.solids=a.solids.filter(t=>t!==e),a.solids.push(...Dp(e));a.rooms=r.filter(e=>e.recess||e.interior),a.roofIndex=Zf(a.rooms,12),a.fixtures=a.rooms.flatMap(t),a.solids.push(...a.fixtures.filter(e=>e.role!==`decor`)),a.solids.push(...xp.map(([e,t,n,r,i])=>({x:t-r/2,y:n-i/2,w:r,d:i,material:e===`forklift`?`metal`:`wall`}))),a.solids.push(...b,...C,...S),a.solids.push(...Sp.map(e=>({...e,material:`metal`})));let o=[w,...T,...ep];for(let[e,t,n,r=0]of dp){let s=Op[n],c={x:e,y:t,kind:n,rot:r};if(s){let[c,l]=r?[s[1],s[0]]:s,u={x:e-c/2,y:t-l/2,w:c,d:l,material:[`car`,`truck`,`container`,`bus`,`crane`,`kiosk`].includes(n)?`metal`:`wall`};if(a.solids.some(e=>jp(u,e,.2))||o.some(n=>Math.abs(n.x-e)<c/2+1.1&&Math.abs(n.y-t)<l/2+1.1)||i.some(n=>Math.abs(n.x-e)<c/2+.5&&Math.abs(n.y-t)<l/2+.5))continue;a.covers.push(u),a.solids.push(u)}else if(Ap(a,e,t,.05))continue;a.props.push(c)}return a.solidIndex=Zf(a.solids),a.boxes=i.map(t=>{let i=[t,...t.alternates],o=i[Math.floor(e()*i.length)],s=t.room&&r.find(e=>e.uid===t.room),c=Mp(a,{...t,x:o.x,y:o.y},(e,r)=>t.layer===`platform`||D(e,r)===t.region&&(s?n(s,e,r,.5):!a.rooms.some(t=>n(t,e,r))));if(!c)throw Error(`物资点与建筑冲突 `+t.id);return!t.key&&t.region!==`south`&&t.table===`tools`&&e()<.15&&(c.kind=`military`,c.table=`military`),c}),a.enemies=fp.map(t=>t.layer?{...t}:Mp(a,{...t,x:t.x+(e()-.5)*3,y:t.y+(e()-.5)*3})).filter(Boolean),a.gates=Cp(a),a}function Pp(e,t,n,r){Ap(e,t.x+n,t.y,.45,t.layer)||(t.x+=n),Ap(e,t.x,t.y+r,.45,t.layer)||(t.y+=r)}function Fp(e,t,n){if(X(t)!==X(n))return!1;let r=Math.ceil(Math.hypot(t.x-n.x,t.y-n.y)*3);for(let i=1;i<=r;i++)if(Ap(e,t.x+(n.x-t.x)*i/r,t.y+(n.y-t.y)*i/r,.1,t.layer,!0))return!1;return!0}function Ip(e,t,n){let r=Math.round(t.x),i=Math.round(t.y),a=t.layer,o=[{x:r,y:i,parent:-1,steps:0}],s=new Set([r+`,`+i]),c=0,l=Math.hypot(r-n.x,i-n.y),u=[0],d=e=>o[e].steps+Math.hypot(o[e].x-n.x,o[e].y-n.y);for(let t=0;u.length&&t<320;t++){u.sort((e,t)=>d(t)-d(e));let t=u.pop(),r=o[t],i=Math.hypot(r.x-n.x,r.y-n.y);if(i<l&&(c=t,l=i),i<.8)break;for(let[n,i]of[[1,0],[0,1],[-1,0],[0,-1]]){let c=r.x+n,l=r.y+i,d=c+`,`+l;s.has(d)||Ap(e,c,l,.45,a)||Ap(e,c-n*.5,l-i*.5,.45,a)||(s.add(d),o.push({x:c,y:l,parent:t,steps:r.steps+1}),u.push(o.length-1))}}let f=[];for(let e=c;e>0;e=o[e].parent)f.push(o[e]);return f.reverse()}function Lp(e,t,n,r,i){var a;let o={x:n,y:r},s=((a=t.path)==null?void 0:a[0])||o,c=s.x-t.x,l=s.y-t.y,u=Math.hypot(c,l);if(u<.16){var d;(d=t.path)==null||d.shift();return}let f=Math.min(i,u)/u,p=t.x,m=t.y;Pp(e,t,c*f,l*f),Math.hypot(t.x-p,t.y-m)<Math.min(.06,i*.3)?(t.stalled=(t.stalled||0)+i,t.stalled>.65&&(t.path=Ip(e,t,o),t.stalled=0)):t.stalled=0}function Rp(e,t){e.player.hp=Math.max(0,e.player.hp-t*(1-e.protection))}function zp(e,t){let n=e.player,r=e.enemies.filter(t=>t.hp>0&&X(t)===X(n)&&K(t,n)<(t.type===`boss`?22:15)&&Math.hypot(n.x-t.homeX,n.y-t.homeY)<(t.type===`boss`?24:19)&&Fp(e.city,n,t)).sort((e,t)=>K(e,n)-K(t,n)).slice(0,3);for(let a of e.enemies){var i;if(a.hp<=0)continue;let o=t;if(K(a,n)>35||X(n)!==X(a)){if(a.aiDebt=(a.aiDebt||0)+o,a.aiDebt<.65)continue;o=Math.min(.75,a.aiDebt),a.aiDebt=0}else a.aiDebt=0;let s=a.type===`boss`,c=a.type===`guard`;a.flash=Math.max(0,(a.flash||0)-o),a.kick=Math.max(0,(a.kick||0)-o),a.attack-=o;let l=K(a,n),u=r.includes(a);if(!(s&&tf(e,a,o,u))){if(u&&(a.angle=Math.atan2(n.y-a.y,n.x-a.x)),a.reload>0)a.reload=Math.max(0,a.reload-o),a.reload||(a.ammo=s?5:8);else if(a.wind>0){if(a.wind-=o,a.wind>0)continue;if(a.strike){let t=a.strike;a.strike=null,a.stage===3&&(a.vent=3.6,e.notify(`守卫散热 · 核心暴露`)),e.fx.push({layer:a.layer,kind:`ring`,x:t.x,y:t.y,life:.6,max:.6,color:`#ff633f`}),X(a)===X(n)&&K(t,n)<3.2&&Fp(e.city,{...t,layer:a.layer},n)&&(Rp(e,24),e.notify(`重装守卫 · 冲击波命中`))}else u&&l<a.range+2&&(a.kick=.13,a.ammo--,Rp(e,a.damage),e.fx.push({layer:a.layer,kind:`trace`,x:a.x,y:a.y,tx:n.x,ty:n.y,life:.2,max:.2,color:`#ff6650`}),e.notify(`受到敌方攻击`))}else if(!a.ammo)a.reloadDuration=s?2.2:1.7,a.reload=a.reloadDuration;else if(u&&l<(s?20:a.range)&&a.attack<=0)s&&a.enraged?(a.strike={x:n.x,y:n.y},a.wind=1.5,a.attack=3.1,e.notify(`重装守卫 · 离开红色预警区`)):s?(a.strike={x:n.x,y:n.y},a.wind=1.22,a.attack=3.8,e.notify(`压制落点已锁定`)):(a.wind=c?.8:.35,a.attack=a.cd);else if(u&&((!a.lastContact||K(a.lastContact,n)>2.5)&&(a.path=null),a.lastContact={x:n.x,y:n.y,until:e.elapsed+2.4}),!u&&((i=a.lastContact)==null?void 0:i.until)>e.elapsed&&X(a)===X(n)&&K(n,a)<18)Lp(e.city,a,a.lastContact.x,a.lastContact.y,a.speed*o);else if(!u){let t=a.phase+e.elapsed*.36,n=s?2:c?2.6:4.4,r=a.homeX+Math.cos(t)*n,i=a.homeY+Math.sin(t)*n;a.angle=Math.atan2(i-a.y,r-a.x),Lp(e.city,a,r,i,a.speed*.45*o)}else if(l>a.range*.78)Lp(e.city,a,n.x,n.y,a.speed*o);else if(l<a.range*.43&&l>.1&&!s)Lp(e.city,a,a.x+(a.x-n.x),a.y+(a.y-n.y),a.speed*.65*o);else if(c&&a.attack>.85){let t=Math.sin(a.phase+e.elapsed*.75)>0?1:-1;Pp(e.city,a,-Math.sin(a.angle)*t*o*.55,Math.cos(a.angle)*t*o*.55)}}}}function Bp(e,t,n){var r;let i=(((r=e.solidIndex)==null?void 0:r.call(e,t,n,.08))||e.solids).find(e=>t>=e.x-.08&&t<=e.x+e.w+.08&&n>=e.y-.08&&n<=e.y+e.d+.08);return(i==null?void 0:i.material)||(i?`wall`:`ground`)}var Vp={wall:{color:0xc6bfaa,height:.76,speed:1.5,count:5},metal:{color:0xffd178,height:.72,speed:3.2,count:7},ground:{color:9554123,height:.09,speed:1.25,count:4},actor:{color:0xd78b67,height:.92,speed:1.9,count:5}};function Hp(e){let t=new Float32Array(192),n=new Float32Array(192),r=new Float32Array(192),i=new Float32Array(64),a=new ci,o=new H;for(let e=0;e<64;e++)t[3*e+1]=-100;a.setAttribute(`position`,new Qr(t,3).setUsage(bt)),a.setAttribute(`color`,new Qr(n,3).setUsage(bt));let s=new rl(a,new Qc({size:.105,vertexColors:!0,transparent:!0,opacity:.88,depthWrite:!1}));s.frustumCulled=!1,e.add(s);let c=0,l=0,u,d;return(e,f,p,m)=>{if(p!==u||m!==d){i.fill(0);for(let e=0;e<64;e++)t[e*3+1]=-100;l=0,u=p,d=m}if(e&&(e.layer||`street`)!==p&&(e=null),e&&e.serial!==l){l=e.serial;let s=Vp[e.surface];o.setHex(s.color);for(let a=0;a<s.count;a++){let u=c++%64,d=u*3,f=(a+l)*2.39996;t.set([e.x,s.height,e.y],d),o.toArray(n,d),r.set([Math.sin(f)*s.speed,1.2+.38*a,Math.cos(f)*s.speed],d),i[u]=.18+a*.026}a.attributes.color.needsUpdate=!0}s.visible=!1;for(let e=0;e<64;e++)if(i[e]>0){let n=e*3;i[e]-=f,r[n+1]-=9*f;for(let e=0;e<3;e++)t[n+e]+=r[n+e]*f;i[e]<=0?t[n+1]=-100:s.visible=!0}a.attributes.position.needsUpdate=!0}}var Up={military:[`军用物资箱`,.7,3,[`round`,`vest`,`wrap`,`reed`,`spring`]],medical:[`医疗柜`,.55,3,[`wrap`,`kit`,`soap`,`trauma`,`filter`]],tools:[`工具箱`,.55,4,[`bolt`,`wire`,`bearing`,`spring`,`gear`,`alloy`]],terminal:[`电子设备`,.8,3,[`cell`,`relay`,`board`,`chip`,`drive`,`coil`]],locker:[`民用储物柜`,.5,3,[`cloth`,`tea`,`water`,`watch`,`key`,`card`]],body:[`敌人战利品`,.4,3,[`round`,`kit`,`wrap`,`wire`,`cloth`]],vault:[`加密保险柜`,1.1,3,[`coin`,`jade`,`chip`,`orbit`,`seal`,`lens`]],loose:[`散落物资`,0,1,[`wire`,`bolt`,`cloth`]]};function Wp(e,t,n,r=[],i=[],a){let[,o,s,c]=Up[t],l=[...r],u=t===`loose`?1:a?s:Math.floor(n()*(s+1));for(let e=0;e<u;e++){if(a&&t!==`loose`&&n()>a.fill)continue;let e=i.length&&n()<((a==null?void 0:a.regional)??.35)?i:c;l.push(e[Math.floor(n()*e.length)])}if(a&&e.drawLimit==null&&[`military`,`tools`,`terminal`,`vault`].includes(t)&&n()<.18){let e=t===`vault`?[`drumCell`,`duskSight`,`quickGrip`,`frostTip`]:t===`terminal`?[`pinSight`,`prismSight`]:[`emberTip`,`slimCell`,`weaveGrip`,`braceGrip`,`kilnTip`,`fieldCell`];l.push(e[Math.floor(n()*e.length)])}return e.drawLimit!=null&&(l.length=Math.min(l.length,r.length+e.drawLimit)),Object.assign(e,{kind:t,delay:o,contents:l.map(e=>uf(e,e===`round`?12:1,{found:!0})),revealed:0,progress:0,opened:!1})}function Gp(e,t){e.progress+=t,e.progress>=e.delay&&(e.progress=0,e.revealed=Math.min(e.contents.length,e.revealed+1),e.revealed===e.contents.length&&(e.opened=!0))}var Kp=e=>!e.opened||e.contents.length>0,qp=class{constructor(e){this.game=e,this.bag=bf(3,4),this.safe=bf(1,1,!0),this.search=null,this.panel=!1,this.revision=0,this.spent=[],this.finds=[],Tf(this.bag,uf(`round`,60)),Tf(this.bag,uf(`round`,60)),Tf(this.bag,uf(`kit`,2)),e.city.boxes.forEach(t=>{Wp(t,t.table,e.random,t.fixed,E[t.region].pool,hf[t.region])})}get loot(){return[...this.bag.items,...this.safe.items,...Object.values(this.game.equipment).filter(Boolean)].flatMap(e=>e.found?[{...e,magazine:(e.magazine||[]).filter(e=>e.found)}]:(e.magazine||[]).filter(e=>e.found))}sync(){let e=this.game.player;e.reserve=this.bag.items.filter(e=>e.type===`round`).reduce((e,t)=>e+t.qty,0),e.med=this.bag.items.filter(e=>lf[e.type]).reduce((e,t)=>e+t.qty,0),this.revision++}recordSpent(e,t){let n=this.spent.find(t=>t.type===e);n?n.qty+=t:this.spent.push({type:e,qty:t})}loadAmmo(e){let t=this.game.equipment.weapon;t.magazine??(t.magazine=[]);for(let n of[...this.bag.items].filter(e=>e.type===`round`)){let r=Math.min(e,n.qty);if(!r)break;t.magazine.push({type:`round`,qty:r,bound:n.bound,found:n.found}),e-=r,n.qty-=r,n.qty||this.bag.items.splice(this.bag.items.indexOf(n),1)}this.sync()}use(e,t){let n=kf(this.bag.items,e,t);return n&&this.recordSpent(e,n),this.sync(),n}discover(e){var t;if(this.discoveryIn=(this.discoveryIn||0)-e,this.discoveryIn>0)return;this.discoveryIn=.3;let n=this.game,r=n.player,i=X(r)===`street`&&((t=n.city.operations)==null?void 0:t.some(e=>e.kind===`power`&&K(e,r)<15));for(let e of n.city.boxes)!e.discovered&&X(r)===X(e)&&K(r,e)<5+n.intel*2+(i?5:0)&&Fp(n.city,r,e)&&(e.discovered=!0)}nearest(){let e=this.game.player;return this.game.city.boxes.filter(t=>X(t)===X(e)&&Kp(t)&&K(t,e)<2.6&&Fp(this.game.city,e,t)).sort((t,n)=>K(t,e)-K(n,e))[0]}unlock(e){if(!e.key)return!0;let t=[this.bag,this.safe].find(t=>t.items.some(t=>t.type===e.key));return t?(kf(t.items,e.key,1),this.recordSpent(e.key,1),e.key=null,this.sync(),!0):(this.game.notify(`需要`+Y[e.key].name),!1)}open(e){if(this.unlock(e)&&(this.search=e,this.panel=!0,this.revision++,e.kind===`loose`)){var t;e.revealed=e.contents.length,e.opened=!0,this.take((t=e.contents[0])==null?void 0:t.id),this.close()}}close(){this.panel&&(this.search=null,this.panel=!1,this.revision++)}tick(e,t,n){if(this.panel){if(n||t.fire||Math.hypot(t.x,t.y)>.02||this.search&&K(this.search,this.game.player)>=2.6)this.close();else if(this.search&&!this.search.opened){let t=this.search,n=t.revealed;Gp(t,e),(t.opened||n!==t.revealed)&&this.revision++}}}take(e){let t=this.search;if(!t||!t.contents.slice(0,t.revealed).some(t=>t.id===e))return!1;let n={...t.contents.find(t=>t.id===e)};return Ef(t.contents,this.bag,e)?(this.recordFind(n),t.revealed--,this.sync(),!0):(this.game.notify(`背包空间不足`),!1)}recordFind(e){e.found&&!this.finds.some(t=>t.id===e.id)&&this.finds.push(structuredClone(e))}drop(e,t){e.items.splice(e.items.indexOf(t),1),this.ground(t),this.sync()}ground(e){let t=Wp({x:this.game.player.x,y:this.game.player.y,layer:this.game.player.layer},`loose`,this.game.random);t.discarded=!0,t.contents=[e],t.opened=!0,t.revealed=1,this.game.city.boxes.push(t)}corpse(e){let t=Wp({x:e.x,y:e.y,layer:e.layer},`body`,this.game.random,e.type===`boss`?[`core`,e.outfit.weapon,e.outfit.armor,`drive`]:[e.outfit.weapon,e.outfit.armor,e.outfit.helmet,`round`]),n=t.contents.find(t=>t.type===e.outfit.weapon);for(let n of t.contents)Y[n.type].equip&&(n.salvageRate=gf[e.type],n.condition=e.type===`boss`?.85:e.type===`guard`?.75:.64);(t.boss||e.type===`boss`)&&(t.contents.find(e=>e.type===`core`).salvageRate=_f),n.loaded=e.ammo??6,n.magazine=n.loaded?[{type:`round`,qty:n.loaded,found:!0}]:[],t.boss=e.type===`boss`,this.game.city.boxes.push(t)}},Jp={weapon:`主武器`,helmet:`头盔`,armor:`护甲`,pack:`背包`},Yp={cap:.03,visor:.08,vest:.12,plate:.26,shell:.4},Xp=[2,2];function Zp(e){let{weapon:t,armor:n,helmet:r,pack:i}=e.equipment;e.stats=t?ee(rf[t.type],t):[0,.25,0,0,0],e.protection=(Yp[n==null?void 0:n.type]||0)*A(n)+(Yp[r==null?void 0:r.type]||0)*A(r),e.speed=5.6*(1-e.protection*.32),e.player.reloadDuration=e.stats[3],e.player.ammo=(t==null?void 0:t.loaded)||0,e.player.outfit={weapon:t==null?void 0:t.type,armor:n==null?void 0:n.type,helmet:r==null?void 0:r.type,pack:i==null?void 0:i.type,mods:Object.values((t==null?void 0:t.mods)||{}).map(e=>e.type)},e.pack.sync()}function Qp(e,t,n){let r=bf(...t),i=e.items.filter(e=>e.id!==n).map(e=>({...e}));if(t[0]===e.w&&t[1]===e.h)return r.items=i,r;let a=e=>Y[e.type].w*Y[e.type].h;for(let e of i.sort((e,t)=>a(t)-a(e))){let t=wf(r,e);if(!t)return null;Cf(r,e,...t)}return r}function $p(e,{id:t,remove:n,route:r=`bag`}){var i,a;let o=e.pack,s=o.search;if(e.mode!==`playing`||!o.panel)return{text:`请重新打开背包`};if(s&&Math.hypot(s.x-e.player.x,s.y-e.player.y)>=2.6)return o.close(),{text:`已离开容器`};let c=s==null?void 0:s.contents.slice(0,s.revealed).find(e=>e.id===t),l=c||o.bag.items.find(e=>e.id===t),u=n||((i=Y[l==null?void 0:l.type])==null?void 0:i.equip);if(!Object.hasOwn(Jp,u)||!n&&!l)return{text:`装备已移动，请重新选择`};let d=e.equipment[u];if(n&&!d)return{text:`这个槽位是空的`};let f=u===`pack`?cf[l==null?void 0:l.type]||Xp:[o.bag.w,o.bag.h],p=Qp(o.bag,f,l==null?void 0:l.id);if(!p)return{text:`目标背包容量不足，请先转移随身物品`};if(d){let e=wf(p,d);if(e)Cf(p,{...d},...e);else if(r===`bag`)return{text:`旧装备放不进背包，请选择去向`,decision:!0,container:!!s};else if(r!==`ground`&&!(r===`container`&&s))return{text:`来源容器已关闭`};else r===`ground`?o.ground(d):(s.contents.unshift(d),s.revealed++)}return c&&(s.contents.splice(s.contents.indexOf(c),1),s.revealed--,o.recordFind(c)),o.bag=p,e.equipment[u]=l||null,u===`weapon`&&(e.player.reload=0),Zp(e),(a=e.onEquipmentChanged)==null||a.call(e),{ok:!0,text:l?`已装备 · `+Y[l.type].name:`已卸下 · `+Y[d.type].name}}var em={scout:{weapon:`pulse`,armor:`vest`,helmet:`cap`,pack:`sack`},guard:{weapon:`larch`,armor:`plate`,helmet:`visor`,pack:`field`},boss:{weapon:`kiln`,armor:`shell`,helmet:`visor`,pack:`haul`}},tm=class{constructor(e=()=>{}){this.notify=e,this.reset()}reset(e,t={}){this.impact=null,this.visited=new Set,this.defeats={},this.shots=0,this.seed=e??crypto.getRandomValues(new Uint32Array(1))[0],this.random=Cd(this.seed),this.city=Np(this.random),_p(this.city,this.seed),this.intel=1,this.player={...w,hp:100,ammo:30,reserve:120,med:2,angle:0,reload:0,shot:0};let n={};this.enemies=this.city.enemies.filter(e=>{var r;return n[e.type]=(n[e.type]||0)+1,n[e.type]<=(((r=t.count)==null?void 0:r[e.type])??1/0)}).map(e=>{var n,r;return{...e,outfit:em[e.type],ammo:e.type===`boss`?5:8,homeX:e.x,homeY:e.y,...Sd[e.type],hp:((n=t.hp)==null?void 0:n[e.type])??Sd[e.type].hp,max:((r=t.hp)==null?void 0:r[e.type])??Sd[e.type].hp,attack:(e.y>=63&&e.x<16?10:1)+this.random(),phase:this.random()*6,wind:0}}),this.equipment={weapon:uf(`reed`,1,{loaded:30,magazine:[{type:`round`,qty:30}]}),armor:null,pack:null,helmet:null},this.stats=rf.reed,this.protection=0,this.speed=5.6,this.pack=new qp(this),this.pack.sync(),this.kills=0,this.left=bd,this.mode=`ready`,this.fx=[],this.extract=0,this.bossDead=!1,this.elapsed=0}get loot(){return this.pack.loot}get value(){return ff(this.loot)}start(e,t,n){if(this.reset(e??(t==null?void 0:t.seed),n),t){this.intel=t.intel||1,this.equipment=t.equipment,this.pack.bag=t.bag,this.pack.safe=t.safe,Zp(this);let e=this.equipment.weapon;this.player.ammo=e.loaded||0;let n=Math.max(0,Math.min(this.stats[2]-this.player.ammo,this.player.reserve));this.pack.loadAmmo(n),this.player.ammo+=n,e.loaded=this.player.ammo}Zp(this),this.mode=`playing`,this.notify(`行动开始 · 搜索附近物资箱`)}near(){var e;let t=this.player,n=this.pack.nearest(),r=ep.find(e=>K(e,t)<2.25&&Fp(this.city,t,{...e,layer:t.layer})),i=X(t)===`street`&&this.city.exits.find(e=>K(e,t)<3.1),a=X(t)===`street`&&this.city.gates.find(e=>e.box.key&&K(t,e.handle)<2.5&&Fp(this.city,t,e.handle));return{box:n,stair:r,exit:i,gate:a,action:i&&(this.value||!n)?`exit`:r&&K(t,r)<1.2?`stairs`:(e=[[a==null?void 0:a.handle,`gate`],[n,`box`],[r,`stairs`]].filter(([e])=>e).sort(([e],[n])=>K(e,t)-K(n,t))[0])==null?void 0:e[1]}}interact(){if(this.mode!==`playing`)return;let{box:e,exit:t,gate:n,stair:r,action:i}=this.near();if(i===`gate`)this.pack.unlock(n.box)&&this.notify(`门禁已解锁`);else if(i===`stairs`){let e=X(this.player)===`platform`?`street`:$f,t=[this.player,r].find(t=>!Ap(this.city,t.x,t.y,.45,e));if(!t){this.notify(`出入口被阻挡`);return}Object.assign(this.player,{x:t.x,y:t.y,layer:e}),this.fx=[],this.impact=null,this.pack.close(),this.extract=0,this.notify(this.player.layer===`platform`?`已进入地下维修线`:`已返回地面`)}else if(i===`box`)this.pack.open(e);else if(t){if(this.extract>0)return;if(!this.value){this.notify(`背包为空 · 至少带出一件物资`);return}this.extract=3,this.notify(`撤离启动 · 留在区域内 3 秒`)}else this.notify(`靠近物资箱或撤离点后再交互`)}reload(){let e=this.player;this.equipment.weapon&&this.mode===`playing`&&e.ammo<this.stats[2]&&e.reserve>0&&!e.reload&&(this.stats=ee(rf[this.equipment.weapon.type],this.equipment.weapon),e.reloadDuration=this.stats[3],e.reload=this.stats[3],this.notify(`正在换弹`))}heal(){let e=this.player;if(this.mode===`playing`){if(e.med>0&&e.hp<100){let t=this.pack.bag.items.find(e=>e.type===this.pack.medType)||this.pack.bag.items.find(e=>lf[e.type]);this.pack.use(t.type,1),e.hp=Math.min(100,e.hp+lf[t.type]),this.notify(`已使用医疗品`)}else this.notify(e.hp===100?`生命已满`:`医疗包不足`)}}target(){let e=this.player;return this.enemies.filter(t=>t.hp>0&&X(t)===X(e)&&K(t,e)<this.stats[4]&&Fp(this.city,e,t)).sort((t,n)=>K(t,e)-K(n,e))[0]}shoot(e,t=!1){let n=this.player;if(!this.equipment.weapon||this.mode!==`playing`||n.shot>0||n.reload)return;if(!n.ammo){this.reload();return}let r=t?this.target():null,i=(r?Math.atan2(r.y-n.y,r.x-n.x):e?Math.atan2(e.y-n.y,e.x-n.x):n.angle)+Math.sin((this.shots+1)*2.39996)*Qd[this.equipment.weapon.type].bloom*(n.moving?1:.35);n.angle=i,n.ammo--;let a=this.equipment.weapon.magazine;a!=null&&a.length&&!--a[0].qty&&a.shift(),this.equipment.weapon.loaded=n.ammo,this.pack.recordSpent(`round`,1),n.shot=this.stats[1];let o=this.stats[4],s=null,c=`ground`,l=Math.cos(i),u=Math.sin(i);for(let e=.5;e<o;e+=.35){let t={x:n.x+l*e,y:n.y+u*e,layer:n.layer};if(!Fp(this.city,n,t)){o=e,c=n.layer===`platform`?`wall`:Bp(this.city,t.x,t.y);break}let r=this.enemies.find(e=>e.hp>0&&X(e)===X(n)&&K(e,t)<(e.type===`boss`?1.15:.62));if(r){s=r,o=e;break}}return Xf(this.equipment.weapon,vf.wearPerShot),n.kick=.13,this.shots++,this.impact={serial:this.shots,layer:n.layer,x:n.x+l*o,y:n.y+u*o,surface:s?`actor`:c},this.fx.push({layer:n.layer,kind:`trace`,x:n.x,y:n.y,tx:n.x+l*o,ty:n.y+u*o,life:.11,max:.11,color:`#ffe0a0`}),s&&(s.hp-=ef(this.equipment.weapon.type,this.stats[0],K(s,n),this.stats[4],s),s.flash=.12,this.fx.push({layer:n.layer,kind:`ring`,x:s.x,y:s.y,life:.25,max:.25,color:`#ffbc73`}),s.hp<=0&&(this.kills++,this.defeats[s.type]=(this.defeats[s.type]||0)+1,this.pack.corpse(s),s.type===`boss`&&(this.bossDead=!0),this.notify(`敌人倒下 · 可搜索战利品`))),!0}elapse(e){this.elapsed+=e,this.left=Math.max(0,this.left-e),this.left===0&&(this.mode=`lose`)}step(e,t,n=!0){if(this.mode!==`playing`)return;let r=this.player;this.visited.add(r.layer===`platform`?$f:D(r.x,r.y));let i=r.hp;if(n&&(this.elapse(e),this.mode!==`playing`))return;if(r.kick=Math.max(0,(r.kick||0)-e),r.flash=Math.max(0,(r.flash||0)-e),r.shot=Math.max(0,r.shot-e),r.reload&&(r.reload=Math.max(0,r.reload-e),!r.reload)){let e=Math.min(this.stats[2]-r.ammo,r.reserve);r.ammo+=e,this.pack.loadAmmo(e),this.equipment.weapon.loaded=r.ammo}let a=Math.hypot(t.x,t.y);if(r.moving=a>.02,a>.02){let n=t.x/Math.max(1,a),i=t.y/Math.max(1,a),o=(n+i)*.7071,s=(i-n)*.7071;Pp(this.city,r,o*this.speed*e,s*this.speed*e),t.fire||(r.angle=Math.atan2(s,o))}t.fire&&this.shoot(t.aim,t.auto),zp(this,e),r.hp<i&&(r.flash=.22,Xf(this.equipment.armor,(i-r.hp)*vf.wearPerDamage),Xf(this.equipment.helmet,(i-r.hp)*vf.wearPerDamage*.3),Zp(this)),this.pack.discover(e),this.pack.tick(e,t,r.hp<i),this.extract>0&&(this.near().exit?(this.extract-=e,this.extract<=0&&(this.mode=`win`,this.extract=0)):(this.extract=0,this.notify(`撤离已取消 · 离开了撤离区`))),this.fx=this.fx.filter(t=>(t.life-=e)>0),(r.hp<=0||this.left<=0)&&(this.mode=`lose`)}};function nm(){let e=[],t=[],n=[];for(let[r,[a,o]]of i.entries()){for(let n of[-1,1])e.push(a,.071,o+n*4.96),t.push(a/252,(n+1)/2);let i=r*2;r&&n.push(i-2,i-1,i,i,i-1,i+1)}let r=new ci;r.setAttribute(`position`,new U(e,3)),r.setAttribute(`uv`,new U(t,2)),r.setIndex(n);let s=new ji({side:2,transparent:!0,depthWrite:!1,uniforms:{time:{value:0},heads:{value:a.flatMap(e=>[-1,1].map(t=>new L(e.x+t*e.width/2,o(e.x)+8)))}},vertexShader:`varying vec2 worldXZ; varying float bank;void main(){worldXZ=position.xz;bank=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 worldXZ;varying float bank;uniform float time;uniform vec2 heads[6];
 void main(){vec2 p=worldXZ;float w=sin(p.y*5.+p.x*.44+time*1.15)+.45*sin(p.y*8.1-p.x*1.3-time);
 float edge=smoothstep(0.,.16,min(bank,1.-bank));vec3 color=mix(vec3(.035,.07,.078),vec3(.041,.113,.133),edge);
 color+=vec3(.035,.055,.062)*smoothstep(.62,1.22,w);
 for(int j=0;j<6;j++){vec2 q=p-heads[j];float streak=exp(-abs(q.x+.32*w)*1.75-abs(q.y)*.20);color+=vec3(.46,.28,.105)*streak*(.3+.7*smoothstep(-.5,1.,w));}
 gl_FragColor=vec4(color,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});s.fragmentShader=s.fragmentShader.replace(`vec2 p=worldXZ;`,`vec2 p=worldXZ;`+a.map(e=>`if(abs(p.x-`+e.x.toFixed(1)+`)<`+(e.width/2).toFixed(2)+`)discard;`).join(``));let c=new bi(r,s);return c.renderOrder=1,c}var rm={asphalt:[`#465054`,.4,.12],concrete:[`#8d9189`,.86,.02],brick:[`#977563`,.89,.02],tile:[`#9ab5a9`,.36,.07],glass:[`#57959a`,.19,.52],steel:[`#8d755e`,.58,.44],canvas:[`#95916d`,.96,.01],plastic:[`#677a75`,.39,.08],floor:[`#718480`,.53,.14]},im=new Map;function am(e){if(im.has(e))return im.get(e);let[t,n,r]=rm[e],i=document.createElement(`canvas`);i.width=i.height=128;let a=i.getContext(`2d`),o=Cd(801+Object.keys(rm).indexOf(e));a.fillStyle=t,a.fillRect(0,0,128,128);for(let e=0;e<2100;e++)a.fillStyle=e%3?`#16222216`:`#e4ddbb21`,a.fillRect(o()*128,o()*128,1+o()*2,1);if(e===`brick`||e===`tile`){let t=e===`tile`?32:16;a.strokeStyle=`#34454292`;for(let n=-t;n<128;n+=t)for(let r=-32;r<128;r+=32)a.strokeRect(r+(e===`brick`&&n%(t*2)?16:0),n,32,t)}else if(e===`canvas`)for(let e=0;e<128;e+=4)a.fillStyle=`#ddd4a42a`,a.fillRect(e,0,1,128),a.fillRect(0,e,128,1);else if(e===`steel`||e===`concrete`||e===`asphalt`||e===`floor`)for(let t=0;t<18;t++)a.fillStyle=e===`steel`?`#7d401f52`:`#182c2b32`,a.fillRect(o()*128,o()*128,1+o()*5,4+o()*18);else e===`glass`&&(a.fillStyle=`#bbd5cf38`,a.beginPath(),a.moveTo(10,128),a.lineTo(77,0),a.lineTo(105,0),a.lineTo(34,128),a.fill());let s=new al(i);s.colorSpace=mt,s.anisotropy=4;let c=new Eu({map:s,roughness:n,metalness:r});return im.set(e,c),c}var om=q(0xffc478,.35,.1,1.65),sm=q(9166030,.38,.08,1.35),cm=q(3228491),lm=q(0xc59654),um=q(0xb66354);function dm(e,t,n,r,i,a=3.3){let o=Ld(t,`#e8d3a4`);o.position.set(n,r,i),o.scale.set(a,.56,1),o.material.depthTest=!0,e.add(o)}function fm(e){let t=new J,n=Math.abs(Math.round(e.x+e.y))%3,r=1.82,i=1.38,a=[q(0xad7453),q(5736839),q(0xad965b)][n];t.box(0,.08,0,r*.91,.72,i*.74,am(`brick`)),t.box(0,.8,0,r,.12,i,am(`steel`));for(let e of[-.77,.77])t.cylinder(e,.1,-.42,.055,2.13,cm);for(let e=0;e<7;e++){let n=(e-3)*.29;t.box(n,2.15,0,.3,.13,1.73,e%3?a:am(`canvas`)),t.box(n,1.95,.81,.3,.23,.08,e%3?a:am(`canvas`))}for(let e=0;e<10;e++){let r=e%5*.29-.59,i=Math.floor(e/5)*.4-.2;n===0&&t.sphere(r,.92,i,.26,.23,.23,e%2?lm:um),n===1&&t.cylinder(r,.92,i,.09,.3+e%3*.08,am(`glass`)),n===2&&t.box(r,.92,i,.21,.13,.29,e%2?am(`plastic`):lm)}let o=t.finish();return o.position.set(e.x,0,e.y),o}function pm(e){let t=new J,{w:n,d:r,h:i}=e,a=``,o=n*.5,s=2.4,c=r-.48;if(e.uid===`medical-emergency`){for(let e=1.5;e<n-1;e+=2.1)t.box(e,1.22,.32,2.08,.87,.12,am(`tile`)),t.box(e,2.17,.32,2.08,.07,.14,sm);t.box(n*.5,1.8,.4,1.24,.25,.18,om),t.box(n*.5,1.33,.4,.26,1.2,.18,om),a=`急诊留观 / 护士台`,c=1,s=2.9}else if(e.uid===`metro-concourse`){for(let e=1;e<n-1;e+=4)t.box(e,i*.61,.48,3.65,i*.35,.13,am(`glass`)),t.box(e,i*.61,.56,.12,i*.38,.14,cm),t.box(e,2.3,.59,2.4,.1,.21,om);for(let e of[.28,.7]){let i=n*e,a=r*.65;t.box(i,3.05,a,4.4,.82,.22,cm),t.box(i,3.02,a,4.42,.09,.25,lm);for(let e of[-1,1])t.box(i+e*1.73,3.87,a,.055,2.35,.055,cm);for(let e=0;e<3;e++)for(let n=0;n<12;n++)(e+n)%3&&t.box(i-1.8+n*.29,3.25+e*.14,a+.13,.17,.055,.03,e===0?om:sm)}a=`中央站   02  /  换乘`,c=2}else if(e.uid===`freight-bonded`){for(let e=1;e<n-1;e+=4)t.box(e,1.8,.43,3.92,1.3,.12,am(`steel`)),t.box(e,3.3,.48,2.4,.12,.18,om);a=`保税库   B—03`,c=1.1}else if(e.uid===`market-inn`||e.uid===`market-cinema`){let i=e.uid.endsWith(`cinema`);t.box(n-.9,2.1,r-.22,1.15,3.1,.23,am(`steel`));for(let e=0;e<5;e++)t.box(n-.9,2.3+e*.6,r-.02,.73,.1,.12,i?om:sm);a=i?`旧城戏院 · 停映`:`夜航旅店 · 接待`,o=n*.55}else if(e.region===`homes`){for(let e=1.4;e<n-1;e+=4.6)t.box(e,1.56,r+.1,.84,.51,.34,am(`concrete`)),t.box(e,1.66,r+.29,.58,.23,.03,cm);t.cylinder(.33,.07,r+.09,.075,i*.91,am(`steel`))}else if(e.style===`tent`)for(let e=.2;e<r;e+=2)t.box(n/2,.64,e,n+.08,.13,.12,am(`canvas`));let l=t.finish();return a&&dm(l,a,o,s,c),l.traverse(e=>{e.userData.keepVisible=!0}),l}function mm(){let e=new J;for(let[t,n,r,i,a]of xp)if(t===`garden`){e.box(n,0,r,i,.36,a,am(`brick`)),e.box(n,.36,r,i-.23,.08,a-.2,cm);for(let t=0;t<8;t++)e.sphere(n+(t%4-1.5)*i*.18,.44,r+(t<4?-.22:.22),.54,.51+t%3*.11,.51,q(t%2?7373648:5401433))}else if(t===`generator`||t===`workbench`){e.box(n,.08,r,i,1.03,a,am(`steel`)),e.box(n,1.11,r,i+.05,.1,a+.04,lm);for(let t=0;t<8;t++)e.box(n+(t-3.5)*.18,.35,r+a/2,.09,.45,.07,cm);e.cylinder(n-i*.34,1.21,r,.1,.54,cm)}else if(t===`forklift`){e.box(n,.23,r,i,.74,a,lm);for(let t of[-.58,.58])e.box(n+t,.86,r+.85,.12,2.5,.14,cm),e.box(n+t,.18,r+1.16,.16,.1,.36,cm),e.box(n+t,1,r-.74,.1,1.23,.1,cm);e.box(n,2.23,r-.3,i,.13,1.62,lm),e.box(n,1,r-.25,.67,.26,.7,cm)}else if(t===`wash`){for(let t of[-.31,.31])e.cylinder(n+t,0,r,.32,1.52,am(`plastic`));e.box(n,1.54,r,i,.13,.3,sm)}else e.box(n,0,r,i,t===`bench`?.55:1.11,a,am(`concrete`)),e.box(n,t===`bench`?.55:1.11,r,i,.1,a,t===`bench`?lm:am(`brick`));for(let[t,n]of a.entries()){let r=o(n.x);for(let i of[-1,1])for(let a of[-8,8]){let o=n.x+i*n.width/2,s=r+a,c=[1.9,3.8,5][t];if(e.box(o,.06,s,.37,c,.35,am(t===0?`brick`:`steel`)),e.box(o,c,s,.5,.25,.51,t===2?um:om),t===2){e.box(n.x,c-.35,s,n.width,.35,.32,lm);for(let t=0;t<4;t++)e.box(o,1+t*.7,s,.4,.15,.39,lm)}}}let t=e.finish();return dm(t,`西湾  /  救护渡口`,31,2.25,144),dm(t,`中央站  ↑`,105,3.2,127),dm(t,`北港起重线  03`,194,4.65,o(194)+8),t}var hm=q(4742498,.48,.4),gm=q(0xc79a5c),_m=q(7963004),vm=q(0xffbd71,.45,.04,2.4);function ym(e,t,n,r,i,a,o){let[s,c]=t,[l,u]=n;e.box((s+l)/2,r,(c+u)/2,i,a,Math.hypot(l-s,u-c),o,Math.atan2(l-s,u-c))}function bm(){let e=new J,t=q(8614237),n=q(5535587);for(let t of b){e.box(t.x+t.w/2,0,t.y+t.d/2,t.w,1.5,t.d,_m);for(let n=.3;n<Math.max(t.w,t.d);n+=1.9){let r=t.x+(t.w>t.d?n:t.w/2),i=t.y+(t.d>t.w?n:t.d/2);e.box(r,1.5,i,.1,.45,.1,hm),e.box(r,1.86,i,t.w>t.d?1.8:.04,.06,t.d>t.w?1.8:.04,gm)}}for(let t of C)e.box(t.x+t.w/2,0,t.y+t.d/2,t.w,3.8,t.d,_m);for(let n=1;n<x.length;n++){let r=x[n-1],i=x[n],a=Math.hypot(i[0]-r[0],i[1]-r[1]),o=(i[1]-r[1])/a,s=(r[0]-i[0])/a;for(let t of[-1,1]){let n=1.1*t;ym(e,[r[0]+o*n,r[1]+s*n],[i[0]+o*n,i[1]+s*n],3.9,.2,.48,hm)}for(let n=0;n<a;n+=2.4){let c=r[0]+(i[0]-r[0])*n/a,l=r[1]+(i[1]-r[1])*n/a;ym(e,[c-o*1.65,l-s*1.65],[c+o*1.65,l+s*1.65],4.38,.3,.14,t)}}for(let t of a)for(let n of[-1,1]){let r=t.x+n*t.width/2,i=o(t.x);e.box(r-.07,.1,i,.16,.13,19,_m),e.box(r,1.02,i,.09,.1,19,hm);for(let t=-9;t<=9;t+=3)e.box(r,.1,i+t,.16,.98,.16,hm),Math.abs(t)===9&&e.box(r,1.1,i+t,.23,.23,.23,vm)}for(let[n,r]of[[19,148],[43,145],[61,141],[131,142],[225,122],[207,198]]){e.box(n,.42,r,2,.14,.58,t),e.box(n,.62,r-.23,2,.41,.09,t);for(let t of[-.7,.7])e.box(n+t,.05,r,.13,.4,.48,hm)}for(let[t,r]of[[188,186],[217,220],[198,236]]){for(let n of[0,4])e.cylinder(t+n,0,r,.045,2.2,hm);e.box(t+2,2.14,r,4,.035,.035,hm);for(let i=0;i<4;i++)e.box(t+.5+i*.87,1.35+i%2*.16,r,.58,.78-i%2*.16,.025,i%2?n:gm)}for(let t of[212,215])e.box(t,0,223,.13,2.65,.13,gm);e.box(213.5,2.65,223,3.2,.13,.13,gm);for(let t of[213.1,213.9])e.box(t,.65,223,.025,2,.025,hm);e.box(213.5,.58,223,1,.1,.42,t);for(let[n,r]of[[167,251],[188,250]]){let i=n===167?66:68.5;for(let a=n;a<r;a+=1.4)e.box(a,.025,i,.23,.075,2.15,t);for(let t of[-.72,.72])e.box((n+r)/2,.1,i+t,r-n,.09,.09,hm)}let r=e.finish();for(let[e,n]of[[206,193],[207,194],[227,168]]){let i=new Xs;for(let e of[-.58,.58]){let t=new bi(new Tu(.37,.047,5,12),hm);t.position.set(e,.39,0),i.add(t)}let a=new J;a.box(0,.64,0,1.15,.09,.09,gm),a.box(.45,.45,0,.07,.62,.07,hm),a.box(-.22,.89,0,.35,.08,.18,t),i.add(a.finish()),i.position.set(e,0,n),r.add(i)}return r}function xm(e){let t=new J,n=am(`canvas`),r=e.w,i=e.d;t.box(r/2,0,i/2,r,e.h*.68,i,n);for(let a=0;a<10;a++){let o=r/10,s=e.h*(.7+.3*(1-Math.abs((a+.5)/5-1)));t.box((a+.5)*o,0,i/2,o+.018,s,i+.14,n)}for(let n=.4;n<i;n+=2.8)t.box(r/2,e.h-.12,n,.16,.18,.13,hm),t.box(r-.06,.12,n,.09,e.h*.64,.09,gm);t.box(r/2,.05,i+.09,2.2,1.7,.1,q(3688258)),t.box(r/2,1.78,i+.15,2.3,.08,.15,vm);let a=t.finish();return a.position.set(e.x,0,e.y),a}function Sm(e){let t=new J,n=new J,r=new J,i=new J,{w:a,d:o,h:s}=e,c=e.interior===`ward`,l=e.interior===`hall`,u=q(c?0xa7c0b6:l?5404542:8681056);i.box(a/2,.04,o/2,a,.06,o,am(c?`tile`:`floor`));let d=[];for(let[i,l]of Dp(e).entries()){let f=l.x-e.x+l.w/2,p=l.y-e.y+l.d/2,m=l.y===e.y?Math.min(s,3.4):c?1.65:2.45;l.y===e.y&&s>m&&n.box(f,m,p,l.w,s-m,l.d,u);let h=i>=5,g=l.y>e.y+o-.5||l.x>e.x+a-.5?t:h?new J:r;if(g.box(f,.1,p,l.w,m,l.d,u),g.box(f,m,p,l.w,.14,l.d,hm),g!==t&&g!==r){let e=g.finish();e.userData.independentWall=!0,d.push(e)}}for(let e=1;e<a;e+=l?4:6){for(let n of[.65,o-.75])t.box(e,.1,n,.24,s-.1,.26,hm);if(n.box(e,s,o/2,.16,.18,o,hm),l){for(let t=0;t<9;t++){let r=(t+.5)*o/9,i=1.5*Math.sin(Math.PI*r/o);n.box(e,s+i,r,.22,.2,o/9+.03,_m)}for(let t of[1.3,3,4.7])n.box(e,s+.2,t,3.8,.12,1.55,q(6785938,.27,.45))}else n.box(e,s-.55,o*.17,3.8,.12,o*.34,u)}let f=i.finish();f.add(r.finish()),f.traverse(e=>{e.userData.keepVisible=!0});let p=t.finish();p.add(f,...d);let m=n.finish();if(l){let e=[],t=[];for(let n=0;n<=16;n++){let r=o*n/16,i=s+1.5*Math.sin(Math.PI*n/16)+.22;if(e.push(.4,i,r,a-.4,i,r),n){let e=n*2;t.push(e-2,e-1,e,e,e-1,e+1)}}let n=new ci;n.setAttribute(`position`,new U(e,3)),n.setIndex(t),n.computeVertexNormals();let r=new bi(n,new Eu({color:9157051,metalness:.35,roughness:.2,transparent:!0,opacity:.35,side:2,depthWrite:!1}));r.userData.ownsMaterial=!0,m.add(r)}m.name=`cutawayRoof`,p.add(m);let h=Ld(c?`急诊 · 隔离病房`:l?`中央站 · 候车大厅`:e.interior===`lobby`?`夜航旅店 · 接待处`:`北港 · 保税仓`,`#e2c48c`);return h.position.set(a*.5,2.6,o-.2),h.scale.set(3.7,.62,1),p.add(h),p.position.set(e.x,0,e.y),p}function Cm(){let e=new J,t=q(4610402,.48,.48),n=q(0xb7834e,.56,.28),r=q(0xd7ac65),i=q(0xf2c17e,.5,.15,1.3);for(let n of Sp){e.box(n.x+.425,.03,n.y+.425,n.w,5.5,n.d,t);for(let t=.3;t<2;t+=.5)e.box(n.x+.425,t,n.y+.425,.88,.18,.88,r)}for(let r of[218.42,232.42]){e.box(r,5.45,20.9,.7,.72,18.8,n);for(let n=13;n<30;n+=2)e.box(r+.38,5.55,n,.08,.24,1.2,t)}e.box(225.42,5.84,14.45,15,.67,.85,n),e.box(226,5.25,14.45,1.55,.65,1.3,t),e.cylinder(226,3.42,14.45,.045,1.85,t),e.box(226,3.31,14.45,.49,.25,.3,n);for(let t=219;t<233;t+=1.1)e.box(t,.07,30.1,.7,.025,.16,r);for(let t of[218.4,232.4])e.box(t,4.9,12.85,.44,.24,.18,i);let a=e.finish(),o=Ld(`北港吊装场 · 03`,`#ecc597`);return o.position.set(225,6.8,14),o.scale.set(4,.7,1),a.add(o),a}function wm(e){let t=e,n=q(5733240,.56,.24),r=q(3161416),i=q(2506318,.3,.3),a=q(0xa38160),o=q(0xffa166,.5,.1,1.65);for(let e of[81,89]){t.box(125.8,.38,e,2.25,2.15,7.7,n),t.box(125.8,2.54,e,2.35,.23,7.8,r);for(let n=-3;n<=3;n++)t.box(124.66,1.45,e+n,.09,.68,.78,i),t.box(126.95,1.45,e+n,.09,.68,.78,i);for(let n of[-2.5,2.5])t.box(125.8,.06,e+n,2,.37,.8,r)}for(let e of[81,86,91])t.box(123.5,.1,e,.48,2.85,.48,n),t.box(123.5,2.85,e,.64,.22,.64,a),t.box(123.2,2.2,e,.15,.27,.3,o);for(let e=52;e<98;e+=3)t.box(114.23,1.55,e,.07,.08,2.98,r);for(let e=0;e<4;e++)t.box(98.6+e*1.22,.06,71.5,1.05,1.45,.8,n),t.box(98.6+e*1.22,.82,71.98,.78,.5,.12,i),t.box(98.6+e*1.22,1.16,72.06,.42,.06,.05,o);t.box(105,.08,76,2.4,.055,1.17,q(4944504,.16,.5)),t.box(101,.1,79,1.45,.8,.68,a)}var Tm=q(4544348,.55,.4),Em=q(0xad9978),Dm=q(0xffb46e,.4,.1,1.6),Om=q(0x98d9b5,.4,.1,1.85);function km(e){let t=new Xs,n=new J,r=1.35;if(e.kind===`convoy`&&!e.parking)n.cylinder(0,0,0,.08,1.8,Tm),n.box(0,1.8,0,.24,.22,.24,Dm);else if(e.kind===`convoy`)for(let e of[-1,3.7]){n.box(r,.49,e,1.7,.48,3.7,Tm),n.box(r,1,e-1.1,1.65,1.05,1.3,Em),n.box(r,1,e+.6,1.62,1.2,1.95,q(8225382));for(let t of[-1,1])for(let i of[-1.15,1.05])n.sphere(r+t*.76,.01,e+i,.46,.73,.72,Tm);for(let t of[-.6,.6])n.box(r+t,.88,e-1.78,.25,.14,.08,Dm)}else if(e.kind===`drop`){for(let e of[-1,1])n.box(e*.48,.77,0,.11,.1,1.55,Em),n.box(e*.48,0,.72,.11,.82,.09,Em),n.box(e*.68,.1,-.9,.14,1.2,.14,Dm);n.box(0,.04,0,1.4,.72,1.4,q(9920325)),n.sphere(1.15,.02,.6,1.7,.14,2,q(0xd2b599))}else if(e.kind===`power`){n.box(r,0,0,1.5,1.85,.9,Tm);for(let e=0;e<4;e++)n.box(.8900000000000001+e*.3,1.35,.48,.16,.18,.08,Om);let e=new $u(0x99e6bd,40,11,2);e.position.set(0,2,0),t.add(e)}else if(e.kind===`cache`){for(let e of[-1.1,1.1])n.box(e,0,-.9,.17,2.5,.16,Tm);n.box(0,2.33,-.9,2.35,.18,.18,Em);for(let e=0;e<5;e++)n.box(-.88+e*.42,.18,-.88,.09,2.12,.09,Tm)}else{for(let e of[-.9,.9])for(let t=0;t<3;t++)n.box(r+t*.55,0,e,.53,.42,.6,Em);n.cylinder(r,.05,0,.06,2.8,Tm),n.box(1.71,2.05,0,.72,.68,.06,q(0xb86950))}t.add(n.finish());let i=Ld(mp[e.kind].name,`#ffce92`);return i.position.set(0,3.15,0),t.add(i),t.position.set(e.x,0,e.y),t}var Am=q(2634295),jm=q(5465961),Mm=q(0xa6ab93),Nm=q(0xe0d4ad),Pm=q(4285794),Fm=q(0xa07955),Im=q(0xf4bb64,.4,0,1.8);function Lm(e){let n=new J;for(let r of t(e)){let t=r.x+r.w/2-e.x,i=r.y+r.d/2-e.y,{w:a,d:o,h:s}=r,c=(e,r,a,o,s,c,l)=>n.box(t+e,a,i+r,o,s,c,l);switch(r.kind){case`bed`:c(0,0,.24,a,.27,o,jm),c(0,0,.51,a,.18,o,Nm),c(0,-.74,.69,.83,.14,.48,Mm),c(0,.31,.695,a,.06,1.1,Pm),c(a*.46,.11,-.94,.045,1.83,.045,Mm),c(a*.37,1.94,-.94,.25,.05,.05,Mm),c(a*.31,1.56,-.94,.18,.34,.12,Nm);for(let e of[-.43,.43])for(let t of[-.78,.78])c(e,.04,t,.14,.21,.19,Am);for(let e of[-1,1])c(e*.48,0,.7,.055,.15,o*.69,Mm);break;case`screen`:c(0,0,.14,a,.08,o,jm),c(0,0,.25,a,s-.25,o*.5,Pm);break;case`bench`:case`sofa`:c(0,0,.13,a*.88,.37,o*.84,jm),c(0,0,.5,a,.16,o,Fm),c(0,-o*.41,.66,a,s-.66,.12,Pm);break;case`rack`:for(let e of[-1,1])for(let t of[-1,1])c(e*(a/2-.06),t*(o/2-.06),0,.12,s,.12,Mm);for(let e of[.16,.92,1.72])if(c(0,0,e,a,.08,o,jm),e<1.5)for(let t of[-.8,0,.8])c(t,0,e+.08,.71,.56,o*.73,Fm);break;case`turnstile`:c(0,0,0,a,s-.12,o,jm),c(0,-.58,s-.12,a,.12,.53,Im),c(0,.62,s-.12,a,.12,.41,Mm);break;case`counter`:case`locker`:c(0,0,0,a,s-.12,o,jm),c(0,0,s-.12,a,.12,o,Mm),c(0,o*.51,s*.55,a*.45,.08,.06,Im);break;case`strip`:c(0,0,.115,a,.012,o,Im)}}let r=n.finish();return r.traverse(e=>{e.userData.keepVisible=!0}),r}var Rm=q(0xb5b5a1),zm=q(4675932,.48,.44),Bm=q(4486521,.3,.32),Vm=q(5664864),Hm=q(0xa68e6d),Um=q(9678759),Wm=q(8805958),Gm=q(9887933,.5,.05,1.5);function Km(e){let t=new J,{w:n,d:r,h:i}=e,a=e.style===`clinic`;t.box(n/2,0,r/2,n,i,r,a?Um:Rm);for(let e=.95;e<i-.1;e+=1.65){t.box(n/2,e,r+.05,n-.8,.85,.12,Bm);for(let i=1;i<n;i+=1.45)t.box(i,e,r+.15,.11,.87,.1,Rm);t.box(n/2,e-.18,r+.16,n,.15,.3,zm)}t.box(n/2,2.25,r+1.1,n*.64,.2,2.3,Um);for(let e of[n*.21,n*.79])t.cylinder(e,0,r+2,.085,2.25,zm);t.box(n*.83,2.8,r+.21,1.2,.28,.12,Gm),t.box(n*.83,2.36,r+.23,.28,1.16,.12,Gm);for(let e=0;e<3;e++)t.box(1.3+e*1.55,i,r*.45,1.1,.75,1.65,zm);let o=t.finish();o.position.set(e.x,0,e.y);let s=Ld(e.sign,`#b7efd4`);return s.position.set(n/2,2.7,r+.4),s.scale.set(4,.7,1),o.add(s),o}function qm(e){return[`hospital`,`clinic`].includes(e.style)?Km(e):null}function Jm(e,t){let n=new J,{w:r,d:i,h:a,region:o}=t;if(o===`homes`)for(let e=1.8;e<a;e+=2.3)for(let t=2;t<r-1;t+=4.7){n.box(t,e,i+.45,2.8,.16,.94,Rm),n.box(t,e+.72,i+.9,2.65,.06,.05,zm);for(let r=-1;r<=1;r+=.5)n.box(t+r,e+.14,i+.9,.04,.6,.04,zm);n.box(t-.4,e+.12,i+.94,.62,.59,.035,Hm)}else if(o===`freight`)for(let e=2;e<r-1;e+=4.5){n.box(e,.1,i+.1,3.1,2.35,.18,zm);for(let t=.35;t<2.4;t+=.32)n.box(e,t,i+.23,2.9,.05,.08,Wm);n.box(e,.03,i+.7,3.4,.22,1.6,Rm)}else if(o===`market`){let e=q(0x9b566e);for(let t=1.3;t<r-.5;t+=2.8)n.box(t,2.1,i+.7,2.65,.12,1.5,e),n.box(t,1.87,i+1.4,2.65,.25,.08,Hm),n.sphere(t,1.46,i+1.22,.25,.35,.25,q(0xf2a66b,.6,0,.9))}else if(o===`metro`){n.box(r/2,.04,i+.6,r,.06,.45,q(0xb99e57));for(let e=.5;e<r;e+=1.25)n.box(e,.102,i+.59,.14,.02,.42,zm)}e.add(n.finish())}function Ym(e,t){let n=new J,r=t.d-t.recess;t.w*.22,r+2.1;let i=q(0xbdb99b),a=t.d-.1;for(let e=1;e<t.w-1;e+=1.3)n.box(e,.098,a,.8,.018,.12,i);if(t.region===`medical`){let i=q(4426105),a=q(0xe3e3c5);for(let e=0;e<3;e++){n.box(t.w*.12,.45+e*.49,r+.46,t.w*.17,.1,.64,Rm);for(let i=0;i<6;i++)n.box(t.w*.055+i*.34,.56+e*.49,r+.48,.22,.22+i%2*.12,.19,i%2?Um:Vm)}n.box(t.w*.78,.12,r+2.8,.7,.85,.7,zm),n.box(t.w*.78,1.02,r+2.8,.82,.64,.18,Rm),n.box(t.w*.78,1.13,r+2.92,.62,.36,.06,Bm),n.box(t.w*.78,1.24,r+2.96,.35,.055,.04,Gm);for(let[n,i]of[[.14,`药房`],[.5,`诊疗`],[.82,`病房`]]){let a=Ld(i,`#c0e9d1`);a.position.set(t.w*n,2.25,r+.48),a.scale.set(1.4,.45,1),e.add(a)}n.box(t.w*.5,.097,r+t.recess*.5,.28,.025,t.recess,i);for(let e of[t.w*.18,t.w*.82])n.box(e,.3,r+.25,2.25,1.8,.2,i),n.box(e,1.12,r+.38,1.15,.24,.07,a),n.box(e,.73,r+.39,.24,1.02,.07,a)}else if(t.region===`market`){let e=q(4735800),r=q(0xf4ae66,.3,.1,1.9);for(let e of[1,t.w-1])n.cylinder(e,.1,a-.45,.065,2.9,zm);n.box(t.w/2,2.94,a-.45,t.w-1.9,.05,.05,e);for(let i=1.65;i<t.w-1;i+=1.15)n.cylinder(i,2.7,a-.45,.025,.24,e),n.sphere(i,2.48,a-.45,.16,.24,.16,r)}let o=q(E[t.region].color,.45,.1,1.3);n.box(t.w/2,2.55,r+.23,t.w*.48,.085,.23,o),e.add(n.finish())}function Xm(e){if(![`station`,`hotel`,`warehouse`,`barracks`,`market`,`office`].includes(e.style))return null;let t=new J,n=Cd(31+e.id*179),r=e.w,i=e.d,a=e.h,o=q(8029313),s=q(3161666),c=q(5794672,.48,.35),l=q(2507339,.24,.28),u=q(0xffc779,.65,0,.9),d=q(6544845,.62,0,1.15),f=[];function p(e,t,n,r,i=`#b7e4d6`,a=2.5){let o=Ld(e,i,256);o.position.set(t,n,r),o.scale.set(a,.52,1),o.material.depthTest=!0,f.push(o)}function m(e){for(let a=.8;a<r-.4;a+=1.15)t.box(a,e,i+.025,.92,.76,.13,s),t.box(a,e+.09,i+.105,.76,.58,.055,n()<.2?u:l);for(let a=.8;a<i-.4;a+=1.15)t.box(r+.025,e,a,.13,.76,.92,s),t.box(r+.105,e+.09,a,.055,.58,.76,n()<.12?u:l)}if(e.style===`station`){t.box(r/2,0,i/2,r,a*.52,i,o),t.box(r/2,a*.52,i/2,r*.72,a*.32,i*.72,l),t.box(r/2,a*.84,i/2,r*.81,.28,i*.83,c);for(let e=1;e<r;e+=2.1)t.box(e,0,i+.07,.36,a*.55,.42,c),t.box(e,a*.52,i/2,.09,a*.31,i*.75,s);t.box(r/2,.25,i+.045,r*.55,2.35,.15,l),t.box(r/2,2.6,i+.45,r+.3,.35,.95,c),t.box(r/2,2.95,i+.89,r*.8,.12,.08,d);for(let e=1;e<i;e+=1.2)t.box(r/2,a*.84,e,r*.62,.045,.11,d);p(`CENTRAL / 中央站`,r/2,3.6,i+.55,`#99f5df`,3.9)}else if(e.style===`hotel`){t.box(r/2,0,i/2,r,a*.32,i,o),t.box(r/2,a*.32,i/2,r-.72,a*.68,i-.6,q(7630197));for(let e=1.25;e<a*.32;e+=1.3)m(e);for(let e=a*.32+.65;e<a-.4;e+=1.35){for(let a=1;a<r-.5;a+=1.05)t.box(a,e,i-.29,.74,.79,.12,s),t.box(a,e+.1,i-.2,.55,.56,.035,n()<.22?u:l);for(let n=1;n<i-.5;n+=1.1)t.box(r-.31,e,n,.1,.75,.68,l)}t.box(r/2,a,i/2,r-.45,.22,i-.35,c),t.box(r-.65,2.15,i+.18,.62,a*.62,.26,q(0xd166a1,.6,0,1.25)),t.box(r/2,2.25,i+.3,r+.2,.18,.62,c),t.box(r/2,2.45,i+.62,r*.95,.09,.06,d),t.cylinder(r/2,a+.1,i/2,.6,1.2,c),p(`夜航 HOTEL`,r/2,3.02,i+.7,`#f3b8d8`,2.9)}else if(e.style===`warehouse`){let n=q(7955796),o=q(5069660,.8,.15);t.box(r/2,0,i/2,r,a*.72,i,n),t.box(r/2,a*.72,i/2,r+.16,.16,i+.16,o);for(let e=0;e<3;e++){let n=(e+.5)*i/3;for(let e=0;e<5;e++)t.box(r/2,a*.88-e*.1,n-i/6+(e+.5)*i/15,r+.12,.12,i/15+.03,o);t.box(r/2,a*.74,n-i/6+.03,r,.65,.09,l)}for(let e=.3;e<r;e+=.95)t.box(e,.18,i+.04,.12,a*.65,.13,s);for(let e of[r*.28,r*.73]){t.box(e,0,i+.1,r*.36,a*.52,.22,s);for(let n=.25;n<a*.49;n+=.32)t.box(e,n,i+.24,r*.34,.06,.07,c);t.box(e,a*.54,i+.18,.55,.16,.1,u)}p(e.sign,r/2,a*.78,i+.25,`#e9bd81`,2.3)}else if(e.style===`market`){t.box(r/2,0,i/2,r,a*.5,i,s),t.box(r/2,a*.5,i/2,r+.2,.18,i+.2,q(4811362));for(let e=1;e<r;e+=2.2)t.box(e,.05,i+.05,1.65,1.35,.14,l),t.box(e,1.5,i+.25,1.9,.1,.6,q(0x9b7661)),t.box(e,1.62,i+.51,1.7,.07,.08,d);p(`旧城夜市`,r/2,a*.63,i+.22,`#a2f2d5`,3.2)}else if(e.style===`barracks`){t.box(r/2,0,i/2,r,a*.73,i,q(8750713)),t.box(r/2,a*.73,i/2,r+.22,.2,i+.22,q(5203292));for(let e=1;e<r-.5;e+=1.55)t.box(e,1.25,i+.06,1.05,.72,.13,l);t.box(r/2,0,i+.08,1.7,2.2,.16,c),t.box(r/2,2.18,i+.3,2.2,.16,.65,c),t.box(r/2,2.32,i+.61,.52,.16,.08,u);for(let e=1;e<r;e+=2.5)t.box(e,a*.75,i/2,1.2,.2,i*.8,q(4085072));p(e.sign,r/2,2.85,i+.45,`#d9e9c5`,2.8)}else{t.box(r/2,0,i/2,r,a,i,s),t.box(r/2,0,i/2,r+.25,.4,i+.25,o);for(let e=1.2;e<a-.3;e+=1.25){t.box(r/2,e,i+.025,r-.25,.85,.12,l),t.box(r+.025,e,i/2,.12,.85,i-.25,l);for(let n=.8;n<r;n+=1.2)t.box(n,e,i+.1,.09,.85,.12,c);for(let n=.8;n<i;n+=1.2)t.box(r+.1,e,n,.12,.85,.09,c)}for(let e=1;e<r;e+=2.2)t.box(e,0,i+.2,.22,a,.24,o);t.box(r/2,a,i/2,r+.16,.25,i+.16,o),p(e.sign,r/2,2.8,i+.38,`#bfdedc`,2.9)}let h=t.finish();for(let e of f)h.add(e);return h.position.set(e.x,0,e.y),h}function Zm(e){if(![`marketstall`,`kiosk`,`bus`,`sandbags`,`watchtower`,`fountain`,`crane`,`rubble`].includes(e.kind))return null;let t=new J,n=q(6584186,.5,.4),r=q(2438974),i=q(0xffbf6d,.7,0,1.1),a=q(6675659,.7,0,1),o=q(2639956,.25,.2),s=q(7962486);if(e.kind===`marketstall`){for(let e of[-.78,.78])for(let r of[-.55,.55])t.box(e,0,r,.08,2.1,.08,n);t.box(0,.1,0,1.6,.87,.92,q(7626829)),t.box(0,1,0,1.8,.1,1.1,n);for(let e=0;e<6;e++)t.box(-.8+e*.32,2.1,0,.32,.1,1.4,q(e%2?0x9e765e:4616044));t.box(0,1.96,.7,1.65,.08,.06,i);for(let e=0;e<3;e++)t.box(-.5+e*.5,1.1,.1,.32,.24,.4,q(0x9c825a))}else if(e.kind===`kiosk`)t.box(0,0,0,1.35,1.8,1.35,n),t.box(0,.32,.7,.92,1.1,.08,o),t.box(0,1.8,0,1.52,.15,1.52,r),t.box(0,1.66,.77,1.08,.09,.06,a);else if(e.kind===`bus`){t.box(0,.35,0,2.12,1.55,6.35,q(6980219,.45,.25)),t.box(0,1.9,0,2.1,.15,6.38,s),t.box(0,.9,3.2,1.87,.75,.08,o);for(let e of[-1.07,1.07])for(let n=-2.5;n<2.6;n+=1.06)t.box(e,1.07,n,.06,.68,.84,o);for(let e of[-1,1])for(let n of[-2,2])t.box(e,.05,n,.28,.65,.7,r);t.box(0,.55,3.24,1.8,.13,.08,i)}else if(e.kind===`sandbags`)for(let e=0;e<3;e++)for(let n=0;n<4;n++)t.sphere(-.77+n*.51+e%2*.04,e*.24,0,.29,.16,.36,q(e%2?0x9a9171:8159332));else if(e.kind===`watchtower`){for(let e of[-.62,.62])for(let r of[-.62,.62])t.box(e,0,r,.11,4.1,.11,n);for(let e=.7;e<3.5;e+=1)t.box(0,e,-.62,1.35,.09,.09,n),t.box(.62,e,0,.09,.09,1.35,n);t.box(0,3.6,0,1.6,.2,1.6,r);for(let e of[-.78,.78])t.box(e,3.8,0,.1,.6,1.6,n);t.box(0,4.65,0,1.8,.15,1.8,n),t.box(0,4.33,.75,.6,.3,.25,i)}else if(e.kind===`fountain`)t.cylinder(0,0,0,1.25,.27,s),t.cylinder(0,.27,0,1.08,.025,q(3234656,.2,.5)),t.cylinder(0,.29,0,.16,.82,n),t.sphere(0,1.1,0,.33,.13,.33,q(6002320,.3,.3));else if(e.kind===`crane`){let e=q(0xb08a4f,.7,.25);t.box(0,0,0,2.45,.35,2.45,r);for(let n of[-.35,.35])for(let r of[-.35,.35])t.box(n,.35,r,.11,6,.11,e);for(let n=.65;n<6.1;n+=.5){for(let r of[-.35,.35])t.box(r,n,0,.08,.07,.77,e);for(let r of[-.35,.35])t.box(0,n,r,.77,.07,.08,e)}t.box(2.1,6.35,0,6.8,.18,.25,e),t.box(3,6.55,0,5,.1,.18,e),t.box(5.1,3.2,0,.055,3.25,.055,r),t.box(5.1,3,0,.3,.22,.25,n),t.box(-.5,6.5,0,1.4,.7,.7,n),t.box(0,6.95,0,.17,.13,.17,i)}else{let e=Cd(123);for(let n=0;n<12;n++)t.box((e()-.5)*1.2,e()*.19,(e()-.5)*.85,.2+e()*.35,.1+e()*.25,.2+e()*.3,s,e()*3)}let c=t.finish();return c.position.set(e.x,0,e.y),c.rotation.y=(e.rot||0)*Math.PI/2,c}function Qm(e,t){let n=new J,r=t.d-t.recess,i=q(4545376),a=q(8757904),o=q(7440770,.44);n.box(t.w/2,.015,r+t.recess/2,t.w,.07,t.recess,o);for(let e of Ep(t))n.box(e.x-t.x+e.w/2,.08,e.y-t.y+e.d/2,e.w,2.55,e.d,i);n.box(t.w/2,2.63,r+.34,t.w,.16,.75,a);for(let e of[.75,t.w-.75]){n.box(e,.1,r+.5,.65,.85,.7,i);for(let t=0;t<3;t++)n.box(e-.22+t*.22,1,r+.48,.14,.22,.2,q(0xd7a972))}n.box(t.w/2,2.48,r+.22,t.w*.6,.06,.12,q(0xffcb87,.5,0,2)),e.add(n.finish())}var $m=new hd,eh=[],th=[.25,.95,1.68];function nh(e){e.updateWorldMatrix(!0,!0);let t=new On().setFromObject(e),n=[],r=[],i=e.children.filter(e=>e.userData.independentWall).map(e=>nh(e)),a=e.getObjectByName(`cutawayRoof`);return e.traverse(t=>{var i;t.userData.keepVisible||(i=t.parent)!=null&&i.userData.independentWall&&t.parent!==e||(t.isMesh&&n.push(t),(t.isMesh||t.isSprite)&&r.push({node:t,original:t.material}))}),{obj:e,roof:a,parts:i,bounds:t,meshes:n,withoutRoof:n.filter(e=>e.parent!==a),surfaces:r,opacity:1,variants:null}}function rh(e,t,n,r){var i;let{bounds:a,meshes:o,surfaces:s,obj:c}=e;for(let i of e.parts)rh(i,t,n,r);let l=!1;if(c.visible){$m.ray.direction.copy(n);for(let n of th)if($m.ray.origin.set(t.x,n,t.y),$m.ray.intersectsBox(a)&&(eh.length=0,$m.intersectObjects(e.roof&&!e.roof.visible?e.withoutRoof:o,!1,eh),eh.length)){l=!0;break}}let u=c.userData.independentWall?.48:(i=e.b)!=null&&i.interior?.42:.18,d=l?u:1;if(e.opacity===d)return;let f=r*5;if(e.opacity+=Yt.clamp(d-e.opacity,-f,f),Math.abs(d-e.opacity)<.001&&(e.opacity=d),!e.variants){e.variants=new Map;for(let{original:t}of s){if(e.variants.has(t))continue;let n=t.clone();n.transparent=!0,n.depthWrite=!1,e.variants.set(t,n)}}for(let[t,n]of e.variants)n.opacity=t.opacity*e.opacity;for(let{node:t,original:n}of s)t.material=e.opacity===1?n:e.variants.get(n)}function ih(e,t){e.beginPath();for(let[n,[r,i]]of t.entries())n?e.lineTo(r,i):e.moveTo(r,i)}function ah(e,t,n,r){ih(e,t),e.strokeStyle=r,e.lineWidth=n,e.stroke()}var oh={park:`#43594d`,parking:`#485358`,plaza:`#758180`,yard:`#605c50`,works:`#78694e`,court:`#68685a`,market:`#68605c`,camp:`#5d6557`};function sh(e,t=!1){e.save(),e.lineJoin=`round`,e.lineCap=`butt`;for(let[n,r,i,a,o]of y){if(e.fillStyle=oh[n],e.fillRect(r,i,a,o),t){e.save(),e.beginPath(),e.rect(r,i,a,o),e.clip();let t=n===`plaza`?2.3:n===`yard`?5.1:3.2;for(let n=i;n<i+o;n+=t){ah(e,[[r,n],[r+a,n]],.055,`#34494966`);for(let o=r+Math.round((n-i)/t)%2*t;o<r+a;o+=t*2)ah(e,[[o,n],[o,n+t]],.055,`#34494966`)}e.restore()}if(t&&n===`parking`)for(let t=r+1;t<r+a-2;t+=2.6)ah(e,[[t,i+1],[t,i+5],[t+2.5,i+5]],.1,`#abb1a2`);else t&&n===`park`&&ah(e,[[r,i+o*.75],[r+a*.45,i+o*.45],[r+a,i+o*.55]],1.4,`#868477`)}for(let[n,r]of v)ah(e,r,n+.8,`#77807d`),ah(e,r,n,`#38474e`),t&&n>=5&&(e.setLineDash([1.8,2]),ah(e,r,.12,`#acaa8e`),e.setLineDash([]));let n=e=>i.map(([t,n])=>[t,n+e]),r=(t,r,i)=>{ih(e,[...n(t),...n(r).reverse()]),e.closePath(),e.fillStyle=i,e.fill()};if(r(-7,7,`#64746f`),r(-5,5,`#264e5b`),t)for(let t=.3;t<252;t+=.51){let n=o(t),r=Math.sin(t*29.4);for(let r=-3;r<=3;r++){let i=Math.sin(t*.39+r*3.2),a=n+r*1.25+i*.28,o=.22+.48*(1+Math.cos(t*1.6+r*1.9));ah(e,[[t,a],[t+o,a+.07*i]],.065,r%2?`#3b6770`:`#345c69`)}ah(e,[[t,n+r*3],[t+.3+Math.abs(r)*.7,n+r*3-.04]],.12,`#53818a`),Math.round(t*2)%5==0&&(ah(e,[[t,n-6.7],[t,n-5.1]],.08,`#434f51`),ah(e,[[t,n+5.1],[t,n+6.7]],.08,`#434f51`))}for(let n of a){let r=o(n.x);if(e.fillStyle=`#9d9781`,e.fillRect(n.x-n.width/2,r-10,n.width,20),e.fillStyle=`#535e60`,e.fillRect(n.x-n.width/2+.27,r-10,n.width-.54,20),t){for(let t of[-9.4,-8.9,8.9,9.4])ah(e,[[n.x-n.width/2+.3,r+t],[n.x+n.width/2-.3,r+t]],.15,`#323e44`);for(let t=-8;t<9;t+=3.6)ah(e,[[n.x,r+t],[n.x,r+t+1.4]],.12,`#c4af80`);for(let t of[-1,1]){let i=n.x+t*(n.width/2-.55);ah(e,[[i,r-10],[i,r+10]],.18,`#b5a385`)}}}if(!t){ah(e,x,2,`#a49b78`),e.fillStyle=`#c39467`;for(let t of b)e.fillRect(t.x,t.y,t.w,t.d)}e.restore()}function ch(e,t){for(let[n,r]of Object.entries(g))ih(e,r.outline),e.closePath(),e.fillStyle=t(n),e.fill()}var lh=q(3556427,.5,.3),uh=q(0xc4b58b),dh=q(0xffaa48,.45,0,3),fh=q(0xb76a33,.62,.14),ph=q(0xffe2ac,.45,0,4);function mh(e,t,n){let r=document.createElement(`canvas`);r.width=512,r.height=128;let i=r.getContext(`2d`);i.fillStyle=`#263235`,i.fillRect(0,0,512,128),i.strokeStyle=`#d2af76`,i.lineWidth=5,i.strokeRect(6,6,500,116),i.font=`bold 85px sans-serif`,i.fillStyle=`#ffe5ab`,i.textAlign=`center`,i.fillText(e,256,97,470);let a=new al(r);a.colorSpace=mt;let o=new bi(new Zi(t,n),new Yr({map:a}));return o.userData.ownsSignMaterial=!0,o}function hh(){let e=new J;for(let t of[-2.65,2.65]){e.box(t,0,0,.95,.42,.98,lh),e.box(t,.42,0,.48,3.65,.62,fh);for(let n=0;n<4;n++)e.box(t,.55+n*.29,.32,.5,.13,.07,uh);e.box(t,3.5,0,.83,.28,1.02,lh),e.box(t,3.82,0,.23,.22,.25,dh)}e.box(0,3.52,0,5.8,.68,.6,lh),e.box(0,4.2,0,5.96,.1,.86,fh);for(let t=-2.3;t<2.6;t+=.61)e.box(t,3.57,-.32,.12,.55,.08,uh);for(let t of[-1.9,1.9])e.box(t,3.47,.39,.76,.12,.34,ph);let t=e.finish(),n=mh(`QUARANTINE   /   07`,4.5,.66);return n.position.set(0,3.88,.325),t.add(n),t}function gh(e,t){let n=new J,r=t.h*.73+.21;for(let e=1;e<t.w-1;e+=2.5)n.box(e,1.7,t.d+.14,.8,.26,.09,dh),n.box(e,1.98,t.d+.19,1.18,.09,.32,lh);for(let e of[2.1,t.w-2.2]){n.box(e,r+.12,t.d*.46,1.75,.67,1.15,uh);for(let i=0;i<6;i++)n.box(e-.61+i*.24,r+.8,t.d*.46,.09,.04,.88,lh)}for(let e=.4;e<t.d;e+=.64)n.box(t.w*.5,r+.08,e,t.w-.6,.035,.045,lh);n.cylinder(.8,r,.8,.055,2,lh),n.box(.8,r+1.5,.8,1.1,.07,.08,uh);let i=mh(`MED  /  07`,2.3,.74);i.position.set(t.w+.04,1.55,t.d*.52),i.rotation.y=Math.PI/2,e.add(n.finish(),i)}function _h(e){let t=new J,n=q(8745807,.89),r=q(2369580);for(let e=.06;e<2.1;e+=.4){t.box(0,1.84,e,1.98,.12,.09,n);for(let n of[-.94,.94])t.box(n,.9,e,.075,.96,.08,lh)}for(let e of[-1,1]){t.box(e,.44,-1,.26,.12,1.35,lh),t.box(e,1.21,-1.42,.18,.23,.15,r);for(let n of[-1.43,1.43])t.sphere(e,.26,n,.19,.32,.33,r)}for(let e=-.6;e<.7;e+=.2)t.box(e,.35,-2.27,.09,.36,.06,lh);t.box(0,1.45,-1.15,.65,.1,.36,lh),e.add(t.finish())}function vh(e){let t=new J;for(let e=.38;e<3.7;e+=.33)t.box(.87,e,0,.09,.055,.54,uh);for(let e of[-.31,.31])t.box(.87,0,e,.075,3.84,.075,lh);t.box(0,3.92,0,1.44,.82,1.38,lh);for(let e of[-.47,0,.47])t.box(e,4.05,.71,.37,.43,.045,dh);t.box(-.61,4.82,0,.65,.42,.6,fh),t.box(-.61,4.88,.31,.46,.26,.06,ph),e.add(t.finish())}function yh(e){let t=document.createElement(`canvas`);t.width=t.height=3072;let n=t.getContext(`2d`),r=t.width/252,i=Cd(243);n.scale(r,r),sh(n,!0);for(let t of e.buildings)for(let e=0;e<8;e++){let r=t.x+t.w*i(),a=t.y+t.d+i()*1.25;n.fillStyle=e%2?`rgba(27,34,31,.22)`:`rgba(166,158,117,.16)`,n.fillRect(r,a,.13+i()*.45,.04+i()*.16)}for(let t of[...e.buildings,...e.covers])for(let e=8;e>0;e--){let r=e*.087;n.fillStyle=`rgba(8,12,17,.055)`,n.fillRect(t.x-r,t.y-r,t.w+r*2,t.d+r*2)}for(let e=0;e<8500;e++){let t=i()*15,r=231+i()*21;n.fillStyle=e%4?`rgba(19,27,33,.18)`:`rgba(215,210,184,.2)`,n.fillRect(t,r,.023+i()*.16,.022+i()*.055)}n.fillStyle=`rgba(200,167,104,.7)`,n.save(),n.translate(0,168);for(let e=64;e<84;e+=1.5)for(let t of[4.3,11.8])n.fillRect(t,e,.11,.96);for(let e=4.4;e<11.5;e+=.75)n.fillRect(e,67.6,.34,.84);n.save(),n.translate(5.2,80),n.fillStyle=`rgba(223,206,152,.72)`,n.font=`bold 1.1px sans-serif`,n.fillText(`SOUTH  /  07`,0,0),n.restore();for(let e=0;e<480;e++){let t=i()*15,r=63+i()*21;n.fillStyle=e%3?`rgba(18,22,25,.32)`:`rgba(201,170,127,.48)`,n.fillRect(t,r,.025+i()*.12,.025+i()*.09)}for(let e=64;e<83;e+=.19)for(let t of[3,4.38])n.fillStyle=`rgba(20,27,29,.4)`,n.fillRect(t,e,.22,.08);for(let e of[65.3,74,80.4])for(let t=0;t<8;t++)n.fillStyle=`#35434a`,n.fillRect(12.8+t*.12,e,.07,.44);n.restore();let a=new al(t);a.colorSpace=mt;let o=new bi(new Zi(252,252),new Yr({map:a,transparent:!0,depthWrite:!1}));return o.rotation.x=-Math.PI/2,o.position.set(126,.063,126),o}function bh(){let e=new B(12.09,4.99,79.31),t=new B(8,.09,75.5),n=t.clone().sub(e),r=new Ju(0xffbb79,98,12,.36,.65,1.6);r.position.copy(e),r.target.position.copy(t);let i=new bi(new Ll(2.12,n.length(),36,1,!0),new ji({transparent:!0,depthWrite:!1,side:2,blending:2,vertexShader:`varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 q;void main(){gl_FragColor=vec4(.98,.60,.25,.06*pow(q.y,.7)*(1.-smoothstep(.88,1.,q.y)));}`}));i.position.copy(e).addScaledVector(n,.5),i.quaternion.setFromUnitVectors(new B(0,-1,0),n.normalize());let a=new Xs;return a.position.z=168,a.add(r,r.target,i),a}function xh(e){e.removeFromParent(),e.traverse(e=>{if(e.isSprite){var t;(t=e.material.map)==null||t.dispose(),e.material.dispose()}else if(e.isInstancedMesh)e.dispose();else{var n;(n=e.geometry)==null||n.dispose(),e.userData.ownsMaterial&&e.material.dispose(),e.userData.ownsSignMaterial&&(e.material.map.dispose(),e.material.dispose())}})}function Sh(e){if(e.interior){let t=Sm(e);return t.add(Lm(e),pm(e)),{...nh(t),b:e}}let t=e.recess?{...e,d:e.d-e.recess}:e,n=e.style===`tent`?xm(t):qm(t)||Xm(t)||Rd(t);return e.style!==`tent`&&Jm(n,t),e.recess&&(Qm(n,e),Ym(n,e),n.add(Lm(e))),e.style===`barracks`&&gh(n,e),n.add(pm(t)),{...nh(n),b:e}}function Ch(e){if(e.kind===`marketstall`)return fm(e);let t=e.kind===`gate`?hh():Zm(e)||zd(e);return e.kind===`gate`&&t.position.set(e.x,0,e.y),e.kind===`watchtower`&&vh(t),e.kind===`truck`&&_h(t),t}function wh(e,t){let n=zd({kind:`lamp`,x:0,y:0}),r=new V;return new Qf([...t.buildings,...t.props],t=>{let i=new Xs,a=[],o=[];for(let e of t)if(e.uid){let t=Sh(e);i.add(t.obj),a.push(t)}else e.kind===`lamp`?o.push(e):i.add(Ch(e));return o.length&&n.traverse(e=>{if(!e.isMesh)return;let t=new Rc(e.geometry,e.material,o.length);o.forEach((e,n)=>t.setMatrixAt(n,r.makeTranslation(e.x,0,e.y))),t.computeBoundingSphere(),i.add(t)}),e.add(i),{group:i,buildings:a}},({group:e,buildings:t})=>{for(let e of t)for(let t of[e,...e.parts]){var n;for(let{node:e,original:n}of t.surfaces)e.material=n;(n=t.variants)==null||n.forEach(e=>e.dispose())}xh(e)})}var Th=q(6779255),Eh=q(4806236,.45,.55),Dh=q(7897986),Oh=q(0xffc174,.5,.1,1.6);function kh(){let e=new J;e.box(126,-.64,98,200,.34,200,am(`concrete`));for(let t=38;t<=152;t+=3)for(let n=77;n<=181;n+=3)!ip(n,t,0)&&[[3,0],[-3,0],[0,3],[0,-3]].some(([e,r])=>ip(n+e,t+r,0))&&(e.box(n,-.26,t,2.78,.48,2.78,am(`concrete`)),(ip(n+3,t,0)||ip(n,t+3,0))&&(e.box(n,.22,t,1.05,1.65,1.05,am(`steel`)),e.box(n,1.87,t,1.32,.18,1.32,Th),e.box(n,.98,t+.56,.59,.12,.1,Oh)));for(let[t,[n,r]]of tp.slice(1).entries()){let[i,a]=tp[t],o=n!==i,s=(n+i)/2,c=(r+a)/2,l=Math.hypot(i-n,a-r);e.box(s,-.05,c,o?l+5.6:5.6,.09,o?5.6:l+5.6,Dh);for(let t of[-1,1])e.box(s+(o?0:t),.05,c+(o?t:0),o?l:.09,.1,o?.09:l,Eh);for(let t=2;t<l;t+=4){let s=i+(n-i)*t/l,c=a+(r-a)*t/l;e.box(s,.03,c,o?.33:2.9,.06,o?2.9:.33,Th);let u=s-(o?0:2.76),d=c-(o?2.76:0);ip(u-(o?0:.85),d-(o?.85:0),0)||(e.box(u,0,d,o?3.5:.26,2.45,o?.26:3.5,Th),e.box(u,1.9,d+.16,o?1.5:.16,.14,o?.14:1.5,Oh))}}for(let t of np){e.box(t.x+t.w/2,-.04,t.y+t.d/2,t.w,.1,t.d,Dh);for(let n=1;n<t.w;n+=3)e.box(t.x+n,.06,t.y+.4,.9,.04,.35,Oh)}wm(e);let t=e.finish();for(let e of ep){let n=Ld(e.name+` ↑`,`#c7dccd`);n.position.set(e.x,2.6,e.y),n.scale.set(3.4,.64,1),t.add(n)}return t}function Ah(e){let t=new J;for(let e=0;e<6;e++)t.box(0,.04,e*.35-1,2.3,.12+e*.055,.36,Th);for(let e of[-1.38,1.38])t.box(e,.1,0,.12,.88,2.6,Eh),t.box(e,.99,0,.13,.09,2.8,Oh);let n=t.finish();n.position.set(e.x,0,e.y);let r=Ld(`地铁入口 ↓`,`#9fd2c5`);return r.position.set(0,2.1,0),r.scale.set(2.6,.55,1),n.add(r),n}var jh={south:`补给 / 紧固件`,market:`民用 / 收藏`,homes:`钥匙 / 日用品`,medical:`药品 / 滤芯`,metro:`芯片 / 门禁卡`,freight:`军备 / 合金`};function Mh(e,t,n,r,i){let a=e.getContext(`2d`),o=e.width/252;if(a.setTransform(o,0,0,o,0,0),a.fillStyle=`#122326`,a.fillRect(0,0,252,252),n===`platform`){a.strokeStyle=`#718b86`,a.lineWidth=5.6,a.beginPath(),tp.forEach(([e,t],n)=>n?a.lineTo(e,t):a.moveTo(e,t)),a.stroke(),a.fillStyle=`#758b86`;for(let e of np)a.fillRect(e.x,e.y,e.w,e.d);a.fillStyle=`#394b50`;for(let e of rp)a.fillRect(e.x,e.y,e.w,e.d)}else{ch(a,e=>E[e].color+`25`),sh(a);for(let e of t.buildings)if(a.fillStyle=e.recess||e.interior?`#8b9c85`:`#6a7776`,a.fillRect(e.x,e.y,e.w,e.d),e.recess&&(a.fillStyle=`#697875`,a.fillRect(e.x,e.y,e.w,e.d-e.recess)),e.interior||e.recess){a.fillStyle=`#d3cbb4`;for(let t of e.interior?Dp(e):Ep(e))a.fillRect(t.x,t.y,Math.max(.58,t.w),Math.max(.58,t.d))}}if(n===`street`){a.fillStyle=`#706f61`;for(let e of t.covers)a.fillRect(e.x,e.y,e.w,e.d);for(let[,e,t,n,r]of xp)a.fillRect(e-n/2,t-r/2,n,r);a.fillStyle=`#576d69`;for(let e of t.fixtures)e.role!==`decor`&&a.fillRect(e.x,e.y,e.w,e.d)}if(r){a.textAlign=`center`;for(let[e,t]of Object.entries(E)){if(n===`platform`&&e!==`metro`)continue;let[r,o]=g[e].center;a.fillStyle=`#122023e0`,a.fillRect(r-32,o-10,64,i>1?17:11),a.fillStyle=t.color,a.font=`bold 6px sans-serif`,a.fillText(n===`platform`?`地下维修线`:t.name,r,o-2),i>1&&(a.font=`4px sans-serif`,a.fillStyle=`#d5ddd4`,a.fillText(jh[e],r,o+5))}}if(n!==`platform`)for(let e of t.rooms)a.fillStyle=`#97e5ce`,a.fillRect(e.x+e.w/2-1,e.y+e.d-1.2,2,1.6),e.interior?a.fillRect(e.x+e.w-1,e.y+e.d*.42+.6,1.6,1.8):Tp(e)&&a.fillRect(e.x+e.w-1,e.y+e.d-e.recess+1.9,1.6,1.8);for(let e of ep)a.fillStyle=`#75b8d9`,a.fillRect(e.x-1.7,e.y-1.7,3.4,3.4);if(n!==`platform`)for(let e of t.exits)a.strokeStyle=`#98f2b7`,a.lineWidth=1.5,a.beginPath(),a.arc(e.x,e.y,3,0,Math.PI*2),a.stroke(),r&&(a.textAlign=e.x>210?`right`:`left`,a.font=`bold 4.5px sans-serif`,a.fillStyle=`#c4f6cd`,a.fillText(e.name,e.x,e.y+8))}function Nh(e,t){var n;let r=e.mc,i=r.canvas,a=t.player,o=X(a),s=(n=i.closest(`.mapbox`))==null?void 0:n.classList.contains(`expanded`),c=s?600:180;i.width!==c&&(i.width=c,i.height=c);let l=[o,c,t.intel].join(`/`);if(e.mapCity!==t.city||e.mapKey!==l){let n=document.createElement(`canvas`);n.width=n.height=s?c:756,Mh(n,t.city,o,s,t.intel),e.mapCity=t.city,e.mapKey=l,e.mapBase=n}r.setTransform(1,0,0,1,0,0);let u=s?252:55,d=c/u,f=Math.min(252-u,Math.max(0,a.x-u/2)),p=Math.min(252-u,Math.max(0,a.y-u/2)),m=e.mapBase.width/252;if(r.drawImage(e.mapBase,f*m,p*m,u*m,u*m,0,0,c,c),r.setTransform(d,0,0,d,-f*d,-p*d),o===`street`)for(let e of t.city.gates)r.fillStyle=e.box.key?`#ed9b5a`:`#81cfb2`,r.fillRect(e.handle.x-.8,e.handle.y-.8,1.6,1.6);for(let e of t.city.boxes)X(e)===o&&e.discovered&&(!e.opened||e.contents.length)&&(r.fillStyle=`#f3c06d`,r.fillRect(e.x-1,e.y-1,2,2));for(let e of t.enemies)X(e)===o&&e.hp>0&&Math.hypot(e.x-a.x,e.y-a.y)<18&&(r.fillStyle=`#df806b`,r.fillRect(e.x-1.5,e.y-1.5,3,3));r.save(),r.translate(a.x,a.y),r.rotate(a.angle),r.fillStyle=`#d3ffee`,r.beginPath(),r.moveTo(4.5,0),r.lineTo(-2.7,-2.6),r.lineTo(-2.7,2.6),r.closePath(),r.fill(),r.restore(),r.setTransform(1,0,0,1,0,0)}var Ph=Math.PI,Fh=class{constructor(e,t){this.canvas=e,this.ctx=e.getContext(`2d`),this.map=t,this.mc=t.getContext(`2d`),this.cam={...w},this.t=0;let n=Cd(9);this.rain=Array.from({length:95},()=>[n(),n(),.4+n()]),this.resize(),window.addEventListener(`resize`,()=>this.resize())}resize(){this.w=this.canvas.clientWidth,this.h=this.canvas.clientHeight;let e=Math.min(devicePixelRatio||1,1.6);this.canvas.width=Math.round(this.w*e),this.canvas.height=Math.round(this.h*e),this.ctx.setTransform(e,0,0,e,0,0),this.scale=this.w<620?17:23}project(e,t,n=0){return[(e-t-this.cam.x+this.cam.y)*this.scale+this.w/2,(e+t-this.cam.x-this.cam.y)*this.scale*.5+this.h*.51-n*this.scale*.84]}unproject(e,t){let n=(e-this.w/2)/this.scale,r=(t-this.h*.51)/(this.scale*.5);return{x:this.cam.x+(n+r)/2,y:this.cam.y+(r-n)/2}}poly(e,t,n){let r=this.ctx;r.beginPath(),e.forEach((e,t)=>t?r.lineTo(...e):r.moveTo(...e)),r.closePath(),r.fillStyle=t,r.fill(),n&&(r.strokeStyle=n,r.lineWidth=.65,r.stroke())}ground(e,t,n,r,i){this.poly([this.project(e,t),this.project(e+n,t),this.project(e+n,t+r),this.project(e,t+r)],i)}box(e,t,n,r,i,a,o,s,c=0){this.project(e,t,c);let l=this.project(e+n,t,c),u=this.project(e+n,t+r,c),d=this.project(e,t+r,c),f=this.project(e,t,c+i),p=this.project(e+n,t,c+i),m=this.project(e+n,t+r,c+i),h=this.project(e,t+r,c+i);this.poly([l,u,m,p],s,`#182329`),this.poly([u,d,h,m],o,`#182329`),this.poly([f,p,m,h],a,`#59636655`)}line(e,t,n,r=1){let i=this.ctx;i.beginPath(),i.moveTo(...e),i.lineTo(...t),i.strokeStyle=n,i.lineWidth=r,i.stroke()}glow(e,t,n,r){let i=this.ctx,a=i.createRadialGradient(e,t,0,e,t,n);a.addColorStop(0,r),a.addColorStop(1,`transparent`),i.fillStyle=a,i.fillRect(e-n,t-n,n*2,n*2)}circle(e,t,n,r){let i=this.ctx;i.fillStyle=r,i.beginPath(),i.arc(e,t,n,0,Ph*2),i.fill()}ring(e,t,n,r){let i=this.ctx,a=this.project(e,t);i.beginPath(),i.ellipse(a[0],a[1],n*this.scale*1.42,n*this.scale*.71,0,0,Ph*2),i.strokeStyle=r,i.lineWidth=2,i.stroke()}label(e,t,n,r,i=`#d9eee8`){let a=this.ctx,o=this.project(e,t,n);a.font=`bold 10px system-ui`,a.textAlign=`center`;let s=a.measureText(r).width;a.fillStyle=`#0a1118cc`,a.fillRect(o[0]-s/2-5,o[1]-11,s+10,15),a.fillStyle=i,a.fillText(r,o[0],o[1])}building(e,t){let n=this.ctx,r=Math.max(0,e.x-t.x,e.y-t.y),i=r<=Math.min(e.x+e.w-t.x,e.y+e.d-t.y)&&r<.84*(e.h-.25);n.save(),i&&(n.globalAlpha=.36),this.ground(e.x+.4,e.y+.4,e.w+.6,e.d+.6,`#101b22`),this.box(e.x,e.y,e.w,e.d,e.h,e.c,`#29343a`,`#202b33`);for(let t=1.25;t<e.h-.45;t+=1.35){for(let n=0;n<e.w-1;n+=1.4){let r=e.x+n+.35,i=e.y+e.d+.012,a=(Math.floor(n*7+t*3)+e.id)%7==0;this.poly([this.project(r,i,t),this.project(r+.83,i,t),this.project(r+.83,i,t+.62),this.project(r,i,t+.62)],a?`#bb9c62`:`#14242e`),a&&this.line(this.project(r+.41,i,t),this.project(r+.41,i,t+.62),`#503f2a`)}for(let n=0;n<e.d-1;n+=1.5){let r=e.x+e.w+.012,i=e.y+n+.35;this.poly([this.project(r,i,t),this.project(r,i+.87,t),this.project(r,i+.87,t+.65),this.project(r,i,t+.65)],(Math.floor(n+t)+e.id)%8==0?`#647f79`:`#101c26`)}}if(this.box(e.x+.3,e.y+.3,e.w-.6,.22,.33,`#687578`,`#35444a`,`#303e42`,e.h),this.box(e.x+.3,e.y+e.d-.5,e.w-.6,.22,.33,`#687578`,`#35444a`,`#303e42`,e.h),this.box(e.x+e.w-.5,e.y+.3,.22,e.d-.6,.33,`#687578`,`#35444a`,`#303e42`,e.h),this.box(e.x+1,e.y+1,2.2,2,1,`#71817e`,`#455451`,`#3c4849`,e.h),this.box(e.x+e.w-3,e.y+e.d-3,1.7,1.5,.55,`#596563`,`#303e43`,`#28383d`,e.h),e.kind===1||e.style===`station`||e.style===`hotel`){let t=this.project(e.x+e.w*.5,e.y+e.d+.05,1.1);this.glow(...t,30,`#42b8bc44`),this.label(e.x+e.w*.5,e.y+e.d+.05,1.1,e.sign,`#8ce2d3`)}n.restore()}prop(e){let{x:t,y:n,kind:r}=e;if([`car`,`truck`,`bus`].includes(r)){let i=r===`car`?1.45:r===`truck`?1.9:2.15,a=r===`car`?2.9:r===`truck`?4.5:6.4,o=!!e.rot,s=o?a:i,c=o?i:a;this.box(t-s/2,n-c/2,s,c,.55,`#6b7777`,`#3c4b50`,`#283b45`),this.box(t-s*.4,n-c*.23,s*.8,c*.48,.48,`#45616a`,`#263c48`,`#263c48`,.55)}else if(r===`lamp`){this.box(t-.07,n-.07,.14,.14,3.2,`#8e9e9b`,`#455454`,`#39484a`);let e=this.project(t,n,3.2);this.glow(...e,45,`#e5bf6a39`),this.circle(...e,2.7,`#ffe7b0`),this.glow(...this.project(t,n),55,`#e2aa4b1e`)}else if(r===`tree`){this.box(t-.12,n-.12,.24,.24,1.7,`#76644f`,`#544b3b`,`#443a30`);let e=this.project(t,n,2.1);this.circle(...e,17,`#233c39`),this.circle(e[0]-7,e[1]-5,11,`#3d5144`),this.circle(e[0]+7,e[1]-2,11,`#30473e`)}else if(r===`container`){let r=e.rot?3.7:2.15,i=e.rot?2.15:3.7;this.box(t-r/2,n-i/2,r,i,1.95,`#79614b`,`#51453b`,`#3f3938`);for(let e=.2;e<i;e+=.35)this.line(this.project(t+r/2+.01,n-i/2+e,.1),this.project(t+r/2+.01,n-i/2+e,1.7),`#90745b`)}else if(r===`gate`){for(let e of[-2.4,2.4])this.box(t+e-.16,n-.16,.32,.32,3.4,`#8e9e9b`,`#455454`,`#39484a`);this.box(t-2.55,n-.16,5.1,.32,.26,`#789d92`,`#455454`,`#39484a`,3.28)}else if(r===`metro`){this.box(t-1.9,n-1.4,3.8,2.8,.18,`#657e78`,`#354b4a`,`#34434a`);for(let e of[-1.65,1.65])for(let r of[-1.15,1.15])this.box(t+e-.07,n+r-.07,.14,.14,2.5,`#8e9e9b`,`#455454`,`#39484a`);this.box(t-1.9,n-1.4,3.8,2.8,.2,`#6bada2`,`#466963`,`#3e615b`,2.6)}else if(r===`barrier`||r===`sandbags`)this.box(t-.7,n-.2,1.4,.4,.6,`#92917a`,`#5c5d50`,`#494d47`);else{let[e,i,a]={marketstall:[1.8,1.35,1.8],kiosk:[1.4,1.4,1.8],watchtower:[1.5,1.5,4],fountain:[2.5,2.5,.5],rubble:[1.5,1.1,.4],crane:[2.5,2.5,6]}[r]||[.6,.6,.7];this.box(t-e/2,n-i/2,e,i,a,`#536761`,`#263e39`,`#24312d`)}}actor(e,t=!1){var n,r;let i=this.ctx,a=e.type===`boss`,o=wd(t?`player`:e.type)/1.4;if(e.hp<=0){this.ground(e.x-.4,e.y-.25,.8,.5,`#382b2a`);return}let s=this.project(e.x,e.y);i.fillStyle=`#080f15a0`,i.beginPath(),i.ellipse(...s,11*o,5*o,0,0,Ph*2),i.fill(),e.wind>0&&this.ring(((n=e.strike)==null?void 0:n.x)??e.x,((r=e.strike)==null?void 0:r.y)??e.y,e.strike?3.2:a?2.5:1.05,`#ff765b`);let c=t?`#83c8bb`:e.flash?`#fbe9c6`:e.color,l=Math.sin(this.t*10+(e.phase||0))*.08;this.box(e.x-.27*o,e.y-.23*o,.23*o,.4*o,.42*o,`#40575c`,`#24343c`,`#213038`),this.box(e.x+.04*o,e.y-.23*o+l,.23*o,.4*o,.42*o,`#40575c`,`#24343c`,`#213038`),this.box(e.x-.34*o,e.y-.25*o,.68*o,.5*o,.62*o,c,`#415458`,`#304349`,.4*o),this.box(e.x-.21*o,e.y-.18*o,.42*o,.36*o,.38*o,t?`#c0d6ca`:`#8f8170`,`#56615c`,`#424b49`,1.02*o);let u=e.angle||0,d=this.project(e.x,e.y,.85*o),f=this.project(e.x+Math.cos(u)*.8*o,e.y+Math.sin(u)*.8*o,.85*o);if(this.line(d,f,`#20282a`,5*o),this.line(d,f,`#82928e`,1.2*o),t)this.ring(e.x,e.y,.65,`#9cf3c6`);else if(e.hp<e.max||a){let t=this.project(e.x,e.y,1.8*o);i.fillStyle=`#141a20`,i.fillRect(t[0]-15*o,t[1]-8,30*o,4),i.fillStyle=a?`#e9ac56`:`#d56a59`,i.fillRect(t[0]-15*o,t[1]-8,30*o*e.hp/e.max,4),a&&this.label(e.x,e.y,2.3*o,`重装守卫`,`#f3ba69`)}}draw(e,t){var n;this.t+=t;let i=this.ctx,a=e.player;this.cam.x+=(a.x-this.cam.x)*Math.min(1,t*7),this.cam.y+=(a.y-this.cam.y)*Math.min(1,t*7),i.clearRect(0,0,this.w,this.h),i.fillStyle=`#101b25`,i.fillRect(0,0,this.w,this.h);let o=this.w/this.scale+12,s=Math.max(0,Math.floor(this.cam.x-o)),c=Math.min(252,Math.ceil(this.cam.x+o)),l=Math.max(0,Math.floor(this.cam.y-o)),u=Math.min(252,Math.ceil(this.cam.y+o));if(X(a)===`platform`){for(let[e,[t,n]]of tp.slice(1).entries()){let[r,i]=tp[e];this.ground(Math.min(r,t)-2.8,Math.min(i,n)-2.8,Math.abs(r-t)+5.6,Math.abs(i-n)+5.6,`#536966`)}for(let e of np)this.ground(e.x,e.y,e.w,e.d,`#748681`);for(let e of ep)this.label(e.x,e.y,1,e.name+` ↑`);for(let t of e.city.boxes.filter(e=>e.layer===`platform`))this.box(t.x-.4,t.y-.3,.8,.6,.5,`#b19463`,`#705e4b`,`#594e40`);for(let t of e.enemies.filter(e=>e.layer===`platform`))this.actor(t);this.actor(a,!0);return}let d=Math.floor((a.x-o)/4)*4,f=Math.floor((a.y-o)/4)*4;for(let e=d;e<a.x+o;e+=4)for(let t=f;t<a.y+o;t+=4)e>=0&&e<249&&t>=0&&t<249||(this.ground(e,t,4.03,4.03,`#293540`),Math.abs(e)%12<4&&Math.abs(t)%12<4&&(e<-4||e>256||t<-4||t>256)&&this.box(e,t,3,3.3,1.7,`#445664`,`#263746`,`#25313d`));if(!this.streetPlan){let e=document.createElement(`canvas`);e.width=e.height=1008;let t=e.getContext(`2d`);t.scale(4,4),t.fillStyle=`#414b4b`,t.fillRect(0,0,252,252),sh(t,!0),this.streetPlan=e}let[p,m]=this.project(0,0);i.save(),i.transform(this.scale,this.scale*.5,-this.scale,this.scale*.5,p,m),i.drawImage(this.streetPlan,0,0,252,252),i.restore();for(let t of e.city.exits)this.ring(t.x,t.y,2.6,`#79e8ba`),this.ring(t.x,t.y,2.9+Math.sin(this.t*2)*.12,`#4bb58f80`),this.glow(...this.project(t.x,t.y),75,`#42e8ae2d`),this.label(t.x,t.y,0,t.name,`#a9f5ce`);for(let e of xd)K(e,a)<23&&this.label(e.x,e.y,0,e.name,`#9baeb0`);let h=[],g=e=>Math.abs(e.x-a.x)<o+7&&Math.abs(e.y-a.y)<o+7;for(let t of e.city.gates)t.box.key&&g(t)&&h.push({sort:t.x+t.y+t.w,draw:()=>{this.box(t.x,t.y,t.w,.2,2,`#546264`,`#455555`,`#718484`),this.label(t.handle.x,t.handle.y,1.1,`门禁`)}});for(let t of e.city.buildings){if(t.x>c||t.x+t.w<s||t.y>u||t.y+t.d<l)continue;t.interior||h.push({sort:t.x+t.y+t.w+t.d,draw:()=>this.building(t.recess?{...t,d:t.d-t.recess}:t,a)});let e=t.interior?Dp(t):t.recess?Ep(t):[];for(let n of e)h.push({sort:n.x+n.y+n.w+n.d,draw:()=>this.box(n.x,n.y,n.w,n.d,1.7,t.c,`#465754`,`#394b4b`)})}for(let t of e.city.fixtures)t.role!==`decor`&&g(t)&&h.push({sort:t.x+t.y+t.w+t.d,draw:()=>this.box(t.x,t.y,t.w,t.d,t.h,`#8d9990`,`#506165`,`#445354`)});for(let[e,t,n,r,i]of xp)g({x:t,y:n})&&h.push({sort:t+n,draw:()=>this.box(t-r/2,n-i/2,r,i,1.05,e===`garden`?`#6d835e`:`#9a8f75`,`#495558`,`#57534d`)});for(let e of[...b,...C])g(e)&&h.push({sort:e.x+e.y,draw:()=>this.box(e.x,e.y,e.w,e.d,1.6,`#828578`,`#4b5355`,`#39484a`)});for(let t of e.city.props)g(t)&&h.push({sort:t.x+t.y,draw:()=>this.prop(t)});for(let t of e.city.boxes)X(t)===X(a)&&g(t)&&(t.kind!==`loose`||(n=t.contents)!=null&&n.length)&&h.push({sort:t.x+t.y,draw:()=>{var e;this.box(t.x-.45,t.y-.35,.9,.7,.55,t.opened?`#46524e`:`#c9a45b`,`#66563a`,`#4a4838`),(!t.opened||(e=t.contents)!=null&&e.length)&&(this.glow(...this.project(t.x,t.y,.65),20,`#f1c46c48`),K(t,a)<8&&this.label(t.x,t.y,1.05,`◆ 物资`,`#f1cb7d`))}});for(let t of e.enemies)X(t)===X(a)&&g(t)&&h.push({sort:t.x+t.y,draw:()=>this.actor(t)});h.push({sort:a.x+a.y,draw:()=>this.actor(a,!0)}),h.sort((e,t)=>e.sort-t.sort),h.forEach(e=>e.draw());for(let t of e.fx)X(t)===X(a)&&(i.save(),i.globalAlpha=t.life/t.max,t.kind===`trace`?(this.line(this.project(t.x,t.y,.85),this.project(t.tx,t.ty,.85),t.color,2),this.glow(...this.project(t.x,t.y,.85),20,`#ffc17066`)):this.ring(t.x,t.y,(1-t.life/t.max)*1.6+.3,t.color),i.restore());if(i.strokeStyle=`#aec5d21e`,i.lineWidth=.7,i.beginPath(),!r(e.city,a))for(let[e,t,n]of this.rain){let r=(e*this.w+this.t*38*n)%this.w,a=(t*this.h+this.t*210*n)%this.h;i.moveTo(r,a),i.lineTo(r-7,a+19*n)}i.stroke();let _=i.createRadialGradient(this.w/2,this.h*.5,this.h*.18,this.w/2,this.h*.5,Math.max(this.w,this.h)*.67);_.addColorStop(0,`transparent`),_.addColorStop(1,`#060c16b0`),i.fillStyle=_,i.fillRect(0,0,this.w,this.h)}minimap(e){Nh(this,e)}},Ih={medical:[.85,1.25,.55,0xc4bca8],tools:[1.15,.45,.62,0xc47e43],terminal:[.65,1.3,.52,4355959],locker:[.73,1.6,.62,7636859],body:[.85,.32,1.3,6840398],vault:[1.1,1,.92,4475223],loose:[.4,.23,.34,0xb2a883]};function Lh(e){if(!Ih[e])return Bd();let[t,n,r,i]=Ih[e],a=new J,o=q(3160899,.5,.3),s=q(e===`medical`?0xe38974:0xe0ae62,.6,0,.7);if(a.box(0,0,0,t,n,r,q(i)),a.box(0,n*.07,r/2,t*.8,n*.83,.045,o),e===`medical`)a.box(0,n*.4,r/2+.04,t*.47,.09,.04,s),a.box(0,n*.29,r/2+.04,.09,.37,.04,s);else if(e===`terminal`)a.box(0,n*.55,r/2+.04,t*.7,.34,.05,q(6411964,.5,0,1));else for(let e=0;e<3;e++)a.box(-t*.28+e*t*.28,n*.42,r/2+.04,.055,n*.34,.035,s);let c=a.finish(),l=new Xs;return c.add(l),{group:c,lid:l}}function Rh(){let e=new J,t=Cd(407),n=q(3818061,.48,.12),r=q(3688789),i=q(5858155),a=q(1847360,.36,.16),o=q(0xcf9c69,.55,0,.6),s=q(0x9f9582),c=q(6189942,.42,.3);e.box(126,-.23,126,452,.16,452,n);let l=new Xs,u=new Map;for(let e=-5;e<=22;e++)for(let l=-5;l<=22;l++){let d=e*14+7,f=l*14+7;if(d>0&&d<252&&f>0&&f<252)continue;let p=Math.max(0,-d,d-252),m=Math.max(0,-f,f-252),h=Math.max(p,m),g=Math.floor(e/2)+`,`+Math.floor(l/2);u.has(g)||u.set(g,new J);let _=u.get(g);if(h<14){p>0&&_.box(d,.006,f,.09,.015,3.8,s),m>0&&_.box(d,.006,f,3.8,.015,.09,s);let e=d+(p?Math.sign(d-126)*1.2:0),n=f+(m?Math.sign(f-126)*1.2:0),l=p?4.9:9,u=m?4.9:8,h=1.8+t()*2.1;_.box(e,-.1,n,l,h,u,r),_.box(e,h-.1,n,l+.22,.16,u+.22,i),_.box(e-.5,h+.06,n,l*.38,.53,u*.28,c);for(let t of[-1,1])for(let r=-1;r<=1;r++){let i=r===0?o:a;_.box(e+r*1.2,1.1,n+t*(u/2+.035),.82,.52,.06,i),_.box(e+t*(l/2+.035),1.1,n+r*1.2,.06,.52,.82,i)}for(let e=-5;e<6;e+=2)p&&_.box(d-Math.sign(d-126)*3.7,.01,f+e,.08,.012,1.2,s),m&&_.box(d+e,.01,f-Math.sign(f-126)*3.7,1.2,.012,.08,s);continue}let v=7+t()*3,y=7+t()*3,b=h<30?2+t()*2:5+t()*12;_.box(d,-.05,f,v,b,y,r),_.box(d,b-.05,f,v+.28,.18,y+.28,i),_.box(d+1,b+.13,f-.8,v*.33,.6,y*.3,n);for(let e=1;e<b-.6;e+=2.3)for(let n=-2;n<=2;n++)_.box(d+n*1.3,e,f+y/2+.025,.75,.62,.05,t()<.23?o:a),_.box(d+v/2+.025,e,f+n*1.3,.05,.62,.75,t()<.16?o:a)}for(let t=1;t<252;t+=3.5)for(let n of[-.65,252.65])for(let i of[!0,!1]){let a=i?n:t,o=i?t:n;e.box(a,0,o,i?.32:3.42,.46,i?3.42:.32,r),e.box(a,.46,o,.09,.55,.09,c),e.box(a,.89,o,i?.065:3.5,.08,i?3.5:.065,c)}l.add(e.finish(!1));for(let e of u.values())l.add(e.finish(!1));return l}function zh(e,t){let n=new Vi(96,{type:he}),r=new zi(.2,45,n);r.position.set(8,.5,240),r.update(e,t);let i=Cd(510),a=[];for(let[e,t,n,r]of[[6.5,74.4,1.25,2.8],[9.2,69,1.35,2],[13.5,72,.7,2.2],[4,80,1.1,1.8],[11,65,.7,1.4]]){let o=new zl;for(let a=0;a<32;a++){let s=a*Math.PI/16,c=.81+i()*.19,l=e+Math.cos(s)*n*c,u=168+t+Math.sin(s)*r*c;a===0?o.moveTo(l,-u):o.lineTo(l,-u)}let s=new Cu(o);s.rotateX(-Math.PI/2),a.push(s)}let o=vd(a);a.forEach(e=>e.dispose());let s=new Eu({color:7702424,metalness:.77,roughness:.17,envMap:n.texture,envMapIntensity:.95}),c=new Uint8Array(16384);for(let e=0;e<64;e++)for(let t=0;t<64;t++){let n=4*(e*64+t);c[n]=c[n+1]=c[n+2]=110+Math.round(43*Math.sin(e*.8+Math.sin(t*.41))+i()*65),c[n+3]=255}let l=new kc(c,64,64);l.wrapS=l.wrapT=te,l.repeat.set(.35,.8),l.magFilter=ae,l.needsUpdate=!0,s.bumpMap=l,s.bumpScale=.045,s.transparent=!0,s.opacity=.64,s.depthWrite=!1;let u=new bi(o,s);return u.position.y=.072,u.receiveShadow=!0,{mesh:u,dispose(){n.dispose(),l.dispose(),s.dispose()}}}var Bh=new ca(-1,1,1,-1,0,1),Vh=new class extends ci{constructor(){super(),this.setAttribute(`position`,new U([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new U([0,2,0,0,2,0],2))}},Hh=class{constructor(e){this._mesh=new bi(Vh,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Bh)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},Uh={high:{ratio:1.45,shadow:!0,bloom:.33,radius:5.5,blur:2.25,vignette:.15,saturation:1.12,exposure:1.28},medium:{ratio:1,shadow:!1,bloom:.21,radius:4,blur:1.1,vignette:.12,saturation:1.1,exposure:1.28},low:{ratio:.67,shadow:!1,bloom:.13,radius:2.8,blur:0,vignette:.09,saturation:1.08,exposure:1.28}},Wh=`varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}`,Gh=`
uniform sampler2D sceneColor;
uniform vec2 pixel;
uniform float bloom,radius,blur,vignette,saturation;
varying vec2 q;
void main(){
  vec3 src=texture2D(sceneColor,q).rgb;
  vec3 glow=vec3(0.),soft=vec3(0.);
  float defocus=smoothstep(.23,.5,abs(q.y-.50))*blur;
  for(int i=0;i<8;i++){
    float a=float(i)*.785398;
    vec2 axis=vec2(cos(a),sin(a))*pixel;
    vec3 nearTap=texture2D(sceneColor,q+axis*radius*.45).rgb;
    vec3 farTap=texture2D(sceneColor,q+axis*radius*1.4).rgb;
    glow+=max(nearTap-.85,0.)*.075+max(farTap-.85,0.)*.05;
    if(blur>0.)soft+=texture2D(sceneColor,q+axis*defocus).rgb*.125;
  }
  vec3 c=mix(src,soft,smoothstep(0.,.9,defocus)*.72)+glow*bloom;
  float lum=dot(c,vec3(.2126,.7152,.0722));
  c=mix(vec3(lum),c,saturation);
  c*=mix(vec3(.94,.99,1.09),vec3(1.08,1.015,.95),smoothstep(.08,.95,lum));
  c*=1.-vignette*smoothstep(.24,.72,length(q-.5));
  gl_FragColor=vec4(max(c,0.),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Kh=class{constructor(e){this.renderer=e;let t=e.extensions.has(`EXT_color_buffer_float`);this.target=new Sn(1,1,{type:t?he:ce});let n={sceneColor:{value:this.target.texture},pixel:{value:new L}};for(let e of[`bloom`,`radius`,`blur`,`vignette`,`saturation`])n[e]={value:0};this.material=new ji({uniforms:n,vertexShader:Wh,fragmentShader:Gh,depthTest:!1,depthWrite:!1}),this.quad=new Hh(this.material)}configure(e,t,n){this.direct=e===`low`;let r=Uh[e],i=this.material.uniforms;for(let e of[`bloom`,`radius`,`blur`,`vignette`,`saturation`])i[e].value=r[e];this.renderer.toneMappingExposure=r.exposure,this.target.setSize(t,n),i.pixel.value.set(1/t,1/n)}draw(e,t){let n=this.renderer;n.info.reset(),this.direct?(n.setRenderTarget(null),n.render(e,t)):(n.setRenderTarget(this.target),n.render(e,t),n.setRenderTarget(null),this.quad.render(n))}};function qh(e,t,n,r,i,a,o){let s=new Xs;s.position.set(e,t,n);let c=new J;return c.box(0,-i,0,r,i,a,o),s.add(c.finish()),s}function Jh(e,t=!1){let n=e.type===`boss`,r=e.type===`guard`||n,i=q(t?7976361:n?0xc5a06c:r?8871760:0xa17c53,.65,.2),a=q(2702146),o=q(1517613,.7,.15),s=q(6649717,.45,.5),c=new J,l=new Xs,u=new Xs;c.box(0,.82,0,.48,.56,.32,i),c.box(0,.9,-.21,.37,.38,.15,o),c.box(0,1.39,0,.265,.29,.27,i),c.box(0,1.47,.145,.24,.095,.035,q(t?9105628:0xffa76b,.3,.15,1.1)),c.box(0,.73,0,.48,.12,.36,o);for(let e of[-.16,.16])c.box(e,.93,.19,.13,.19,.12,s);if(r){for(let e of[-.32,.32])c.box(e,1.13,0,.28,.25,.38,i);c.box(0,.91,-.29,.54,.51,.23,o),n&&(c.box(0,1.57,-.13,.47,.18,.35,s),c.box(0,1.06,.19,.28,.29,.08,q(0xff6841,.4,.1,1.8)))}u.add(c.finish()),l.add(u);let d=[qh(-.14,.8,0,.21,.64,.23,a),qh(.14,.8,0,.21,.64,.23,a)];d.forEach(e=>l.add(e));let f=[qh(-.32,1.23,0,.17,.47,.2,i),qh(.32,1.23,0,.17,.47,.2,i)];f.forEach(e=>{e.rotation.x=-.65,l.add(e)});let p=new Xs;p.position.set(.25,1.07,.2),l.add(p);let m=null;{let e=new J;e.sphere(0,-.075,.08,.09,.15,.22,q(0xffbe60,.6,0,2.4)),m=e.finish(!1),m.position.set(0,.08,.86),m.visible=!1,p.add(m)}let h=null;if(n){let e=new J;for(let t of[-.36,.36])e.box(t,1.14,0,.32,.48,.44,i);e.box(0,.8,-.4,.6,.85,.27,s),h=e.finish(),u.add(h)}let g=new Xs;g.add(l);let _=new On().setFromObject(l,!0),v=wd(t?`player`:e.type)/(_.max.y-_.min.y),y=-_.min.y*v;l.scale.setScalar(v),l.position.y=y;let b=new bi(new Su(.48,.53,40),new Yr({color:t?9169341:0xd0785f,side:2,transparent:!0,opacity:.8,depthWrite:!1}));b.rotation.x=-Math.PI/2,b.position.y=.035,b.scale.setScalar(v),g.add(b);let x=new bi(new Fl(.48,24),new Yr({color:462871,transparent:!0,opacity:.35,depthWrite:!1}));x.rotation.x=-Math.PI/2,x.position.y=.025,x.scale.setScalar(v),g.add(x);let S=new Xs,C=new bi(new Zi(1.05,.095),new Yr({color:1450794,depthTest:!1})),w=new bi(new Zi(1,.06),new Yr({color:n?0xffb763:0xe97760,depthTest:!1}));return w.position.z=.01,S.add(C,w),S.position.y=2.1*v,g.add(S),S.visible=!t,{model:g,g:l,panels:h,body:u,legs:d,arms:f,gun:p,muzzle:m,ring:b,health:S,fill:w,k:v,standingY:y,lastX:e.x,lastY:e.y,walk:0}}function Yh(e,t,n,r,i,a=!1){var o;if(Jd(e,t.outfit),e.model.position.set(t.x,.02,t.y),e.model.visible=!0,t.hp<=0){e.fall=Math.min(1,(e.fall||0)+r*5),e.g.rotation.z=1.52*e.fall,e.g.position.y=e.standingY+(.2-e.standingY)*e.fall,e.health.visible=!1,e.ring.visible=!1;return}e.fall=0,e.g.rotation.z=0,e.g.position.y=e.standingY,e.ring.visible=!0;let s=t.x-e.lastX,c=t.y-e.lastY,l=Math.hypot(s,c)/Math.max(.001,r);e.lastX=t.x,e.lastY=t.y;let u=t.angle??(l>.15?Math.atan2(c,s):0);e.g.rotation.y=Math.PI/2-u,e.walk+=r*(l>.1?Math.min(13,l*3):0);let d=l>.1?Math.sin(e.walk)*.46:0;e.legs[0].rotation.x=d,e.legs[1].rotation.x=-d,e.body.position.y=Math.abs(d)*.08;let f=Gd[(o=t.outfit)==null?void 0:o.weapon],p=Math.min(1,(t.kick||0)/.13)*((f==null?void 0:f.kick)||0),m=t.reload?Math.sin(Math.min(1,t.reload/(t.reloadDuration||1.5))*Math.PI):0;e.magazine&&(e.magazine.position.y=-.23*m,e.magazine.rotation.z=.24*m),e.arms[0].rotation.x=-.65-m*.6,e.arms[1].rotation.x=-.65+m*.28,e.gun.position.z=.2-.12*p*p,e.gun.rotation.x=-.13*p+.64*m,e.muzzle&&(e.muzzle.visible=!!f&&(t.kick||0)>.064,f&&(e.muzzle.position.z=f.length+f.barrel,e.muzzle.scale.setScalar(f.flash)));let h=t.wind>0?Math.min(1,t.wind*2):0;e.body.rotation.x=-.18*Math.min(1,(t.flash||0)/.12)+h*(t.strike?.29:.13),e.arms[1].rotation.x-=h*.33,a||e.ring.scale.setScalar(e.k*(t.wind>0?1.3+.21*Math.sin(n*12):1)),e.ring.material.color.set(t.wind>0?0xff6542:a?9169341:0xd0785f),e.ring.material.opacity=t.wind>0?.6+.35*Math.sin(n*24):.75,e.panels&&(e.panels.visible=t.stage!==3,e.panels.rotation.z=t.stage===2?.32:0,e.body.rotation.x=t.vent>0?.38:t.wind>0?-.18:0,e.fill.material.color.set(t.vent>0?9824722:t.stage===2?0xe67e4b:0xffbd69)),e.health.visible=!a&&(t.hp<t.max||t.type===`boss`),e.health.quaternion.copy(i.quaternion),e.fill.scale.x=a?1:Math.max(0,t.hp/t.max),e.fill.position.x=-(1-e.fill.scale.x)/2}var Xh=B,Zh=new Xh,Qh=new Xh,$h=new Gi(new Xh(0,1,0),0),eg=new hd;function tg(e,t){let n=new bi(new Su(e-.06,e,64),new Yr({color:t,side:2,transparent:!0,opacity:.85,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n.position.y=.065,n}function ng(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,`rgba(255,255,255,.95)`),n.addColorStop(.16,`rgba(255,255,255,.5)`),n.addColorStop(.5,`rgba(255,255,255,.1)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,128,128),new al(e)}var rg={south:[0xffddad,1.47,4608090],market:[0xcccfef,1.51,4601932],metro:[0xc3e2f4,1.62,3427672],medical:[0xc7e9d7,1.61,4413523],homes:[0xe9d1bb,1.35,4933186],freight:[0xffca94,1.58,5261378]},ig=class{constructor(e,t){this.canvas=e,this.map=t,this.mc=t.getContext(`2d`),this.cam={...w},this.t=0,this.scene=new lc,this.scene.background=new H(1321526),this.scene.fog=new cc(3293777,67,127),this.renderer=new sc({canvas:e,antialias:!0,powerPreference:`high-performance`}),this.renderer.outputColorSpace=mt,this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1.32,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=2,this.camera=new ca(-20,20,15,-15,.1,170),this.scene.add(new Hu(0xabc8ef,7163985,1.35)),this.sun=new td(0xbcd3f5,1.55),this.sun.castShadow=!0,Object.assign(this.sun.shadow.camera,{left:-30,right:30,top:30,bottom:-30,near:1,far:95}),this.sun.shadow.bias=-45e-5,this.sun.shadow.normalBias=.025,this.sun.shadow.radius=3,this.sun.shadow.mapSize.set(1024,1024),this.scene.add(this.sun,this.sun.target),this.cityRoot=new Xs,this.scene.add(this.cityRoot),this.dynamic=new Xs,this.scene.add(this.dynamic),this.fxRoot=new Xs,this.scene.add(this.fxRoot),this.updateImpacts=Hp(this.fxRoot),this.glow=ng(),this.city=null;let n=this.renderer.getContext(),r=n.getExtension(`WEBGL_debug_renderer_info`);this.softwareGPU=!!r&&/swiftshader|llvmpipe|software/i.test(n.getParameter(r.UNMASKED_RENDERER_WEBGL)),this.renderer.info.autoReset=!1,this.post=new Kh(this.renderer),this.preference=`auto`,this.frameWindow=[],this.resize(),window.addEventListener(`resize`,()=>this.resize()),this.renderer.domElement.addEventListener(`webglcontextlost`,e=>e.preventDefault());let i=Cd(429);this.rainData=new Float32Array(2100),this.drops=Array.from({length:350},()=>({x:(i()-.5)*48,y:i()*17,z:(i()-.5)*48,s:8+i()*6}));let a=new ci;a.setAttribute(`position`,new Qr(this.rainData,3)),this.rain=new Zc(a,new zc({color:0xb7d5e4,transparent:!0,opacity:.17,depthWrite:!1})),this.rain.frustumCulled=!1,this.scene.add(this.rain),this.traces=[];for(let e=0;e<20;e++){let e=new ci;e.setAttribute(`position`,new Qr(new Float32Array(6),3));let t=new qc(e,new zc({color:0xffdb9d,transparent:!0,opacity:0}));t.frustumCulled=!1,this.fxRoot.add(t),this.traces.push(t)}this.rings=Array.from({length:20},()=>{let e=tg(1,0xffc56b);return e.visible=!1,this.fxRoot.add(e),e})}resize(){let e=this.canvas.clientWidth||innerWidth,t=this.canvas.clientHeight||innerHeight;this.w=e,this.h=t,this.mobile=e<700||matchMedia(`(pointer:coarse)`).matches,this.autoTier??(this.autoTier=this.mobile||this.softwareGPU?`low`:`medium`),this.quality=this.preference===`auto`?this.autoTier:this.preference;let n=Uh[this.quality];document.documentElement.dataset.quality=this.quality,this.renderer.shadowMap.enabled=n.shadow,this.renderer.setPixelRatio(Math.min(devicePixelRatio||1,n.ratio)),this.renderer.setSize(e,t,!1),this.post.configure(this.quality,this.canvas.width,this.canvas.height);let r=e/t,i=this.mobile?Math.max(16.5,r*17.3):Math.max(28,r*19);this.camera.left=-i/2,this.camera.right=i/2,this.camera.top=i/(2*r),this.camera.bottom=-i/(2*r),this.camera.updateProjectionMatrix()}setQuality(e){(e===`auto`||Object.hasOwn(Uh,e))&&(this.preference=e,this.frameWindow=[],this.resize())}measure(e){let t=e-this.previousFrame;if(this.previousFrame=e,this.preference!==`auto`||!Number.isFinite(t)||document.hidden||t>5e3||(this.frameWindow.push(t),this.frameWindow.length<48))return;let n=this.frameWindow.sort((e,t)=>e-t)[36];this.frameWindow=[];let r=this.quality;n>35?r=this.quality===`high`?`medium`:`low`:n<19&&!this.mobile&&!this.softwareGPU&&(r=`high`),r!==this.quality&&(this.autoTier=r,this.resize())}unproject(e,t){let n=this.canvas.getBoundingClientRect();return eg.setFromCamera(new L((e-n.left)/n.width*2-1,1-(t-n.top)/n.height*2),this.camera),eg.ray.intersectPlane($h,Zh)?{x:Zh.x,y:Zh.z}:{x:this.cam.x,y:this.cam.y}}glowSprite(e,t){let n=new Dc(new pc({map:this.glow,color:e,blending:2,transparent:!0,opacity:.38,depthWrite:!1,toneMapped:!1}));return n.scale.set(t,t,1),n}resetScene(e){for(let e of this.eventNodes||[])xh(e);if(this.eventNodes=e.city.operations.map(e=>{let t=km(e),n=e.parking||e;return t.position.set(n.x,0,n.y),this.cityRoot.add(t),t}),this.city){this.city=e.city;for(let e of this.crates.values())xh(e.group),xh(e.s);this.crates.clear(),this.bindActors(e);return}this.city=e.city,this.crates=new Map,this.actors=[],this.markers=[],this.lamps=[],this.exits=[];let t=Od(28);t.repeat.set(72,72);let n=new Eu({color:5662059,map:t,roughness:.69,metalness:.15});this.groundMaterial=n;let r=new bi(new Zi(252,252),n);r.rotation.x=-Math.PI/2,r.position.set(126,-.035,126),r.receiveShadow=!0,this.cityRoot.add(r);let i=new J,a=Cd(209),o=q(6451054),c=q(7897468),l=q(3296087,.19,.42);for(let t of e.city.buildings){let e=t.x-.4,n=t.y-.4;i.box(e+(t.w+.8)/2,-.012,n+(t.d+.8)/2,t.w+.8,.08,t.d+.8,o),i.box(e+(t.w+.8)/2,.065,n+t.d+.8,t.w+.8,.07,.13,c),i.box(e+t.w+.8,.065,n+(t.d+.8)/2,.13,.07,t.d+.8,c)}for(let e=0;e<130;e++){let[e,t]=v[Math.floor(a()*v.length)],n=Math.floor(a()*(t.length-1)),[r,o]=t[n],[c,u]=t[n+1],d=a(),f=r+(c-r)*d+(a()-.5)*e*.6,p=o+(u-o)*d;s(f,p)||i.box(f,.01,p,.4+a()*1.2,.012,.5+a()*1.4,l,a()*Math.PI)}this.cityRoot.add(Cm(),Rh(),yh(e.city),bh()),this.water=nm(),this.cityRoot.add(bm(),mm(),this.water),this.cityRoot.add(i.finish(!1)),this.gateArt=e.city.gates.map(e=>{let t=new J,n=q(6780534,.45,.5),r=q(0xf1ac5b,.5,0,1);for(let r=.3;r<e.w;r+=.5)t.box(r,.08,.12,.075,2.55,.1,n);for(let r=.55;r<2.6;r+=.65)t.box(e.w/2,r,.12,e.w,.085,.12,n);t.box(e.w/2,1.27,.25,.45,.51,.14,r);let i=t.finish();return i.position.set(e.x,0,e.y),this.cityRoot.add(i),i}),this.scenery=wh(this.cityRoot,e.city),this.scenery.update(e.player,29),this.lamps=e.city.props.filter(e=>e.kind===`lamp`),this.localLights=Array.from({length:3},()=>{let e=new $u(0xffc17d,0,12,2);return this.dynamic.add(e),e}),this.underground=kh(),this.scene.add(this.underground);for(let e of ep)this.cityRoot.add(Ah(e));for(let t of e.city.exits){let e=tg(2.6,9237693);e.position.set(t.x,.08,t.y),this.cityRoot.add(e);let n=tg(2.95,5744778);n.position.set(t.x,.07,t.y),this.cityRoot.add(n);let r=Ld(t.name,`#a6f7c9`);r.position.set(t.x,2.2,t.y),this.cityRoot.add(r);let i=this.glowSprite(6549427,4);i.position.set(t.x,1.35,t.y),this.cityRoot.add(i),this.exits.push({m:e,m2:n,beam:i,s:r,e:t})}this.localLights.forEach((e,t)=>{let n=this.lamps[t];n&&(e.position.set(n.x+.55,3.15,n.y),e.intensity=51)}),this.cityRoot.add(zh(this.renderer,this.scene).mesh),this.bindActors(e),this.player=Jh(e.player,!0),this.dynamic.add(this.player.model),this.bossMarker=Ld(`重装守卫 / WARDEN`,`#ffaf69`),this.dynamic.add(this.bossMarker),this.telegraph=tg(1,0xff633f),this.telegraph.visible=!1,this.dynamic.add(this.telegraph)}bindActors(e){let t=this.actors;this.actors=e.enemies.map(e=>{let n=t.findIndex(t=>t.e.type===e.type);if(n<0){let t=Jh(e);return this.dynamic.add(t.model),{e,a:t}}let{a:r}=t.splice(n,1)[0];return r.lastX=e.x,r.lastY=e.y,{e,a:r}}),t.forEach(({a:e})=>xh(e.model))}addBox(e){let t=Lh(e.kind);t.group.position.set(e.x,.13,e.y);let n=X(e)===`platform`?this.underground:this.cityRoot;n.add(t.group);let r=Ld(e.boss?`重装守卫遗物`:Up[e.kind][0],`#f8cb79`,160);r.position.set(e.x,1.35,e.y),r.scale.set(1.6,.55,1),n.add(r),this.crates.set(e,{b:e,...t,s:r})}draw(e,t){this.city!==e.city&&this.resetScene(e),this.t+=t;let n=e.player;this.cam.x+=(n.x-this.cam.x)*Math.min(1,t*8),this.cam.y+=(n.y-this.cam.y)*Math.min(1,t*8);let i=this.mobile?1.2:0;if(Qh.set(this.cam.x+i,0,this.cam.y+i),this.shake){let e=(n.kick||0)*.48+(n.flash||0)*.4;Qh.x+=e*Math.sin(this.t*130),Qh.z+=e*Math.cos(this.t*97)}this.camera.position.copy(Qh).add(new Xh(36,51,36)),this.camera.lookAt(Qh),this.camera.updateMatrixWorld(),this.sun.target.position.set(n.x,0,n.y),this.sun.position.set(n.x-19,32,n.y+12),this.sun.target.updateMatrixWorld();let a=X(n)===`platform`;this.underground.visible=a,this.cityRoot.visible=!a;let o=r(e.city,n);this.rain.visible=!a&&!o,this.water.material.uniforms.time.value=this.t;let s=rg[D(n.x,n.y)];this.sun.color.set(a?0xbbc8bf:o?0xd4d5bd:s[0]),this.sun.intensity=a?1.03:o?1.18:s[1],this.scene.fog.color.set(a?2700085:s[2]),this.scene.background.set(a?1647914:1321526);let c=this.camera.getWorldDirection(Zh).negate();this.eventNodes.forEach((t,r)=>t.visible=!a&&K(n,e.city.operations[r])<32),this.gateArt.forEach((t,n)=>t.visible=!!e.city.gates[n].box.key),a||this.scenery.update(n,this.mobile?28:38);for(let e of this.scenery.active.values())for(let r of e.buildings){let{b:e}=r;r.obj.visible=!a&&Math.hypot(Math.max(e.x-n.x,n.x-e.x-e.w,0),Math.max(e.y-n.y,n.y-e.y-e.d,0))<(this.mobile?30:40)+(e.grade===`S`?8:e.grade===`A`?3:0),r.roof&&(r.roof.visible=(o==null?void 0:o.uid)!==e.uid),r.obj.visible&&rh(r,n,c,t)}let l=this.lamps.slice().sort((e,t)=>K(e,n)-K(t,n)).slice(0,3);this.localLights.forEach((e,t)=>{let r=l[t];e.intensity=!a&&r&&K(r,n)<17?51:0,r&&(e.position.set(r.x+.55,3.15,r.y),e.color.set(E[D(r.x,r.y)].color))});for(let t of e.city.boxes){let e=X(t)===X(n)?K(t,n):1/0;if(e<33&&!this.crates.has(t))this.addBox(t);else if(e>46&&this.crates.has(t)){let e=this.crates.get(t);xh(e.group),xh(e.s),this.crates.delete(t)}}for(let e of this.crates.values())e.group.visible=e.b.kind!==`loose`||e.b.contents.length>0,e.lid.rotation.x+=((e.b.opened?-1.2:0)-e.lid.rotation.x)*Math.min(1,t*7),e.s.visible=(!e.b.opened||e.b.contents.length>0)&&K(e.b,n)<2.7;for(let e of this.markers)e.s.visible=K(e.z,n)<12;for(let e of this.exits)e.m2.scale.setScalar(1+Math.sin(this.t*2.8)*.035),e.beam.material.opacity=.23+Math.sin(this.t*2)*.08,e.s.visible=K(e.e,n)<5;Yh(this.player,n,this.t,t,this.camera,!0);let u=null;for(let{e,a:r}of this.actors)r.model.visible=X(n)===X(e)&&K(e,n)<35,r.model.visible&&Yh(r,e,this.t,t,this.camera),e.type===`boss`&&e.hp>0&&!a&&(u=e);if(this.bossMarker.visible=!!u&&K(u,n)<19,u&&this.bossMarker.userData.stage!==(u.vent>0?4:u.stage)){this.bossMarker.userData.stage=u.vent>0?4:u.stage;let e=Ld([`守卫`,`装甲压制`,`装甲破损`,`强攻`,`散热 · 反击`][this.bossMarker.userData.stage]||`守卫`,`#ffca83`);this.bossMarker.material.map.dispose(),this.bossMarker.material.map=e.material.map,e.material.dispose()}if(u&&this.bossMarker.position.set(u.x,4.1,u.y),this.telegraph.visible=!!u&&u.wind>0&&K(u,n)<20,this.telegraph.visible){let e=u.strike||u;this.telegraph.position.set(e.x,.07,e.y),this.telegraph.scale.setScalar(u.strike?3.2:1.4),this.telegraph.material.opacity=.5+.4*Math.sin(this.t*18)}this.updateImpacts(e.impact,t,X(n),e.city),this.traces.forEach(e=>e.visible=!1),this.rings.forEach(e=>e.visible=!1);let d=0,f=0;for(let t of e.fx)if(X(t)===X(n)){if(t.kind===`trace`&&d<this.traces.length){let e=this.traces[d++],n=e.geometry.attributes.position;e.visible=!0,n.setXYZ(0,t.x,.94,t.y),n.setXYZ(1,t.tx,.88,t.ty),n.needsUpdate=!0,e.material.color.set(t.color),e.material.opacity=t.life/t.max}else if(t.kind===`ring`&&f<this.rings.length){let e=this.rings[f++];e.visible=!0,e.position.set(t.x,.09,t.y),e.scale.setScalar(.35+(1-t.life/t.max)*1.8),e.material.color.set(t.color),e.material.opacity=t.life/t.max}}let p=this.rainData;this.drops.forEach((i,a)=>{i.y-=t*i.s,i.x-=t*1.3,i.y<0&&(i.y+=17),i.x<-24&&(i.x+=48);let o=a*6,s=r(e.city,{x:i.x+n.x,y:i.z+n.y});s&&i.y<s.h?p.fill(-200,o,o+6):(p[o]=i.x+n.x,p[o+1]=i.y,p[o+2]=i.z+n.y,p[o+3]=i.x+n.x+.12,p[o+4]=i.y+.7,p[o+5]=i.z+n.y+.03)}),this.rain.geometry.attributes.position.needsUpdate=!0,this.post.draw(this.scene,this.camera)}minimap(e){Fh.prototype.minimap.call(this,e)}};function ag(e,t){try{let n=new ig(e,t);return document.documentElement.dataset.renderer=`webgl`,n}catch(n){console.info(`WebGL unavailable; using Canvas fallback.`,n);let r=e.cloneNode(!0);return e.replaceWith(r),document.documentElement.dataset.renderer=`canvas`,new Fh(r,t)}}function og(e,t){var n;let r=window.visualViewport,i=document.querySelector(`#recover-view`),a=document.querySelector(`meta[name=viewport]`),o=a.content,s=o+`, maximum-scale=1`,c=document.querySelector(`#app`),l=0,u=!1,d=e=>{e.cancelable&&e.preventDefault()};for(let e of document.querySelectorAll(`#fire,#stick,#stick-zone,#world`))for(let t of[`touchstart`,`touchmove`,`touchend`,`gesturestart`,`gesturechange`,`dblclick`,`contextmenu`])e.addEventListener(t,d,{passive:!1});function f(){let e=t()&&r&&(Math.abs(r.scale-1)>.02||Math.abs(r.offsetLeft)>2||Math.abs(r.offsetTop)>2);e||(u=!1),c.style.transformOrigin=`0 0`,c.style.transform=u?`translate(`+r.offsetLeft+`px,`+r.offsetTop+`px) scale(`+1/r.scale+`)`:``,i.hidden=!e||u,e&&(i.style.left=r.offsetLeft+8+`px`,i.style.top=r.offsetTop+8+`px`)}return i.onclick=()=>{e(),clearTimeout(l),a.content=s,window.scrollTo(0,0),l=setTimeout(()=>{a.content=o,u=!0,f()},350)},r==null||r.addEventListener(`resize`,f),r==null||r.addEventListener(`scroll`,f),window.addEventListener(`pagehide`,e),document.addEventListener(`freeze`,e),(n=screen.orientation)==null||n.addEventListener(`change`,e),matchMedia(`(orientation:portrait)`).addEventListener(`change`,e),f}function sg(e,t,n){let r=new Set,i={x:0,y:0,fire:!1,aim:null,auto:!1},a={x:0,y:0},o=!1,s=!1,c=!1,l=null,u=null,d=document.querySelector(`#stick`),f=d.querySelector(`i`);window.addEventListener(`keydown`,e=>{var n,i;if(t.mode!==`playing`||(n=(i=e.target).closest)!=null&&n.call(i,`input,select,textarea,[contenteditable=true],#raid-pack button`))return;let a=e.key.toLowerCase();[`w`,`a`,`s`,`d`,`arrowup`,`arrowdown`,`arrowleft`,`arrowright`,` `].includes(a)&&e.preventDefault(),r.add(a),e.repeat||(a===`e`&&t.interact(),a===`r`&&t.reload(),a===`q`&&t.heal())}),window.addEventListener(`keyup`,e=>r.delete(e.key.toLowerCase()));function p(){for(let[e,t]of[[d,u],[v,l]])t!==null&&e.hasPointerCapture(t)&&e.releasePointerCapture(t);r.clear(),o=!1,s=!1,c=!1,u=null,l=null,a={x:0,y:0},f.style.transform=``,d.style.translate=``,v.classList.remove(`held`)}window.addEventListener(`blur`,p),window.addEventListener(`orientationchange`,p),document.addEventListener(`visibilitychange`,()=>{document.hidden&&p()});let m=null;document.addEventListener(`pointermove`,e=>{e.target.id===`world`&&e.pointerType===`mouse`&&(m={x:e.clientX,y:e.clientY})}),document.addEventListener(`pointerdown`,e=>{e.target.id===`world`&&e.pointerType===`mouse`&&e.button===0&&(o=!0,m={x:e.clientX,y:e.clientY})}),window.addEventListener(`pointerup`,()=>{o=!1});function h(e){let t=d.getBoundingClientRect(),n=(t.width-f.getBoundingClientRect().width)/2,r=(e.clientX-t.left-t.width/2)/n,i=(e.clientY-t.top-t.height/2)/n,o=Math.hypot(r,i),s=Math.max(1,o),c=Math.max(0,(Math.min(o,1)-.09)/.91);a=o?{x:r/o*c,y:i/o*c}:{x:0,y:0},f.style.transform=`translate(`+r/s*n*d.offsetWidth/t.width+`px,`+i/s*n*d.offsetWidth/t.width+`px)`}function g(e){if(u===null&&t.mode===`playing`){if(e.preventDefault(),n.stick===`floating`){let t=d.getBoundingClientRect();d.style.translate=e.clientX-t.left-t.width/2+`px `+(e.clientY-t.top-t.height/2)+`px`}u=e.pointerId,d.setPointerCapture(u),h(e)}}d.addEventListener(`pointerdown`,g),document.querySelector(`#stick-zone`).addEventListener(`pointerdown`,g),d.addEventListener(`pointermove`,e=>{e.pointerId===u&&h(e)});function _(e){e.pointerId===u&&(u=null,a={x:0,y:0},f.style.transform=``,d.style.translate=``)}d.addEventListener(`pointerup`,_),d.addEventListener(`pointercancel`,_),d.addEventListener(`lostpointercapture`,_);let v=document.querySelector(`#fire`);v.addEventListener(`pointerdown`,e=>{l===null&&t.mode===`playing`&&(e.preventDefault(),v.classList.add(`held`),l=e.pointerId,v.setPointerCapture(l),s=!0,c=!0)});let y=e=>{e.pointerId===l&&(e.type!==`pointerup`&&(c=!1),s=!1,l=null,v.classList.remove(`held`))};v.addEventListener(`pointerup`,y),v.addEventListener(`pointercancel`,y),v.addEventListener(`lostpointercapture`,y),document.querySelector(`#reload`).onclick=()=>t.reload(),document.querySelector(`#heal`).onclick=()=>t.heal(),document.querySelector(`#interact`).onclick=()=>t.interact();let b=()=>(i.x=a.x+(r.has(`d`)||r.has(`arrowright`)?1:0)-(r.has(`a`)||r.has(`arrowleft`)?1:0),i.y=a.y+(r.has(`s`)||r.has(`arrowdown`)?1:0)-(r.has(`w`)||r.has(`arrowup`)?1:0),i.pulseOnly=c&&!s&&!o&&!r.has(` `),i.fire=o||s||c||r.has(` `),i.auto=r.has(` `)||(s||c)&&n.aim===`on`,c=!1,i.aim=m?e.unproject(m.x,m.y):null,i);return b.reset=p,b.syncViewport=og(p,()=>[`playing`,`paused`].includes(t.mode)),b}var cg=class{constructor(){this.ctx=null}init(){try{this.ctx||(this.ctx=new(window.AudioContext||window.webkitAudioContext)),this.ctx.resume()}catch{}}ambience(e){let t=this.ctx;if(t&&t.state===`running`&&this.zone!==e){if(this.zone=e,!this.noise){let e=t.createBuffer(1,t.sampleRate*2,t.sampleRate),n=e.getChannelData(0),r=0;for(let e=0;e<n.length;e++)n[e]=r=(r+(Math.random()-.5)*.24)/1.035;this.noise=t.createBufferSource(),this.noise.buffer=e,this.noise.loop=!0,this.filter=t.createBiquadFilter(),this.filter.type=`lowpass`,this.level=t.createGain(),this.level.gain.value=0,this.noise.connect(this.filter),this.filter.connect(this.level),this.level.connect(t.destination),this.noise.start()}this.filter.frequency.setTargetAtTime(e===`platform`?270:e===`room`?560:2400,t.currentTime,.22),this.level.gain.setTargetAtTime(e===`off`?0:e===`room`?.021:e===`platform`?.042:.055,t.currentTime,.22)}}tone(e=120,t=.08,n=`triangle`,r=.08){let i=this.ctx;if(!i||i.state!==`running`)return;let a=i.createOscillator(),o=i.createGain(),s=i.currentTime;a.type=n,a.frequency.setValueAtTime(e,s),a.frequency.exponentialRampToValueAtTime(Math.max(35,e*.35),s+t),o.gain.setValueAtTime(r,s),o.gain.exponentialRampToValueAtTime(.001,s+t),a.connect(o),o.connect(i.destination),a.start(),a.stop(s+t)}},lg=e=>`./art/`+e+`.webp`;function ug(e,t){let n=`<img class="item-icon" alt="" draggable="false" decoding="async" width="256" height="192" src="`+lg(`items/`+e)+`">`,r=Object.values((t==null?void 0:t.mods)||{});return r.length?`<span class="fitted-icon">`+n+`<i>`+r.map(e=>ug(e.type)).join(``)+`</i></span>`:n}var dg=e=>Y[e.type].name+(e.qty>1?` ×`+e.qty:``);function fg(e){let t=Y[e.type];return t.description+` · `+nf[t.tier]+` · `+t.w+`×`+t.h+` · ¥`+Math.round(df(e)/(t.w*t.h))+`/格`}var pg=e=>e.map((e,t)=>[`伤害 `,`间隔 `,`容量 `,`换弹 `,`射程 `][t]+Number(e.toFixed(2))).join(` · `);function mg(e,t,n){let r=e.stock.filter(Kf),i=r.find(e=>e.id===t)||r[0];if(!i)return`<h2>军械保养台</h2><p>仓库里有主武器或护具后即可维护。</p>`;let a=rf[i.type],o=qf(i),s=i.mods||{},c=r.map(e=>`<button data-op="bench-item" data-id="`+e.id+`" aria-pressed="`+(e===i)+`">`+Y[e.type].name+` `+Math.round(A(e)*100)+`%</button>`).join(``),l=Object.entries(O).map(([e,t])=>`<button data-op="bench-slot" data-key="`+e+`" aria-pressed="`+(e===n)+`">`+t+`<small>`+(s[e]?Y[s[e].type].name:`空槽`)+`</small></button>`).join(``),u=e.stock.filter(e=>{var t;return((t=k[e.type])==null?void 0:t[1])===n}).map(e=>{let t=ee(a,{...i,mods:{...s,[n]:e}});return`<button data-op="install" data-id="`+i.id+`" data-key="`+e.id+`">`+ug(e.type)+`<b>`+Y[e.type].name+`</b><small>`+pg(t)+`</small><span>安装 · 免费</span></button>`}).join(``);return`<div class="archive-view"><small>地下军械工坊</small><h2>装备保养台</h2><div class="bench-stock">`+c+`</div><div class="bench-detail">`+ug(i.type,i)+`<section><h3>`+Y[i.type].name+`</h3><p>状态 `+Math.round(A(i)*100)+`%　`+(a?pg(ee(a,i)):`护具`)+`</p><button data-op="repair" data-id="`+i.id+`" `+(o.parts?``:`disabled`)+`>修理　¥`+o.cash+` · `+Y[o.material].name+` ×`+o.parts+`</button></section></div>`+(a?`<div class="job-board">`+l+`</div><h3>`+O[n]+` · 仓库候选</h3><div class="module-list">`+(u||`<p>暂无合适配件，可在商人购买或设施建设中制造。</p>`)+`</div>`+(s[n]?`<button data-op="remove-mod" data-id="`+i.id+`">卸下并收入仓库</button>`:``):``)+`</div>`}var hg={return:[`平安归来`,`成功撤离`,e=>e.win],parts:[`工坊补给`,`带出紧固件或齿轮`,e=>e.types.some(e=>[`bolt`,`gear`].includes(e))],ward:[`寻访隔离区`,`到过医疗隔离区并撤离`,e=>e.win&&e.areas.includes(`medical`)],line:[`地下线路勘察`,`穿过地下维修线并撤离`,e=>e.win&&e.areas.includes(`platform`)],vault:[`保管员手记`,`发现一座上锁密库`,e=>e.vault],patrol:[`巡逻清剿`,`单局击败三名普通巡逻兵`,e=>(e.kinds.scout||0)>=3],rare:[`旧城遗存`,`成功带出收藏品`,e=>e.win&&e.types.some(e=>{var t;return((t=Y[e])==null?void 0:t.category)===`收藏`})],signal:[`应急现场`,`搜索一处动态事件物资点`,e=>e.event]};function gg(e){var t;return e.archive??(e.archive={raids:0,wins:0,areas:{},relics:{},jobs:{},history:[],selected:`return`}),(t=e.archive).samples??(t.samples={}),e}function _g(e,t,n,r){var i,a,o,s;let c=gg(e).archive,l=r.win?r.kept.filter(e=>e.found):[],u={id:t,win:r.win,seconds:Math.round(r.elapsed),net:r.net,kills:r.kills,areas:[...(n==null?void 0:n.visited)||[]],kinds:(n==null?void 0:n.defeats)||{},types:[...new Set(l.map(e=>e.type))],vault:!!(n!=null&&(i=n.city)!=null&&i.boxes.some(e=>e.discovered&&e.table===`vault`)),event:!!(n!=null&&(a=n.city)!=null&&a.boxes.some(e=>e.eventId&&e.opened))};c.raids++,u.win&&c.wins++;for(let e of u.areas)c.areas[e]=(c.areas[e]||0)+1;for(let e of u.types)Y[e].material&&(c.samples[e]=!0);for(let e of u.types)Y[e].category===`收藏`&&((o=c.relics)[e]??(o[e]=c.raids));(s=hg[c.selected])!=null&&s[2](u)&&(u.completed=c.selected,c.jobs[c.selected]=(c.jobs[c.selected]||0)+1),c.history.unshift(u),c.history.length=Math.min(c.history.length,60)}function vg(e){let t=e.archive,n=Object.values(Y).filter(e=>e.category===`收藏`).map(e=>`<figure class="`+(t.relics[e.type]?`known`:`unknown`)+`">`+ug(e.type)+`<figcaption>`+e.name+`<small>`+(t.relics[e.type]?`第 `+t.relics[e.type]+` 局入册`:`尚待带出`)+`</small></figcaption></figure>`).join(``),r=Object.entries(hg).map(([e,[n,r]])=>`<button data-op="track" data-key="`+e+`" aria-pressed="`+(e===t.selected)+`"><b>`+n+`</b><small>`+r+`</small><span>`+(e===t.selected?`追踪中`:t.jobs[e]?`已完成 ×`+t.jobs[e]:`可选`)+`</span></button>`).join(``),i=t.history.slice(0,30).map(e=>`<li><b>`+(e.win?`撤离成功`:`行动失败`)+`</b>　`+Math.floor(e.seconds/60)+`分`+e.seconds%60+`秒　击败 `+e.kills+`　净值 `+e.net+`</li>`).join(``);return`<div class="archive-view"><header><small>地下避难所</small><h2>探索档案</h2><p>`+t.raids+` 次行动，`+t.wins+` 次撤离</p></header><h3>收藏柜</h3><div class="relics">`+n+`</div><h3>区域勘察</h3><p>`+Object.entries(E).map(([e,n])=>n.name+` `+(t.areas[e]||0)).join(`　·　`)+`</p><h3>自选委托</h3><div class="job-board">`+r+`</div><h3>最近行动</h3><ol>`+i+`</ol></div>`}var yg={convoy:`gear`,drop:`kit`,power:`relay`,cache:`drive`,elite:`alloy`};function bg(e){var t;let n=((t=e.active)==null?void 0:t.seed)??e.offer,r=e.levels.intel;return`<section class="ops-intel"><div class="ops-title"><small>城市应急广播</small><h2>出击情报</h2><p>情报中心 `+r+` 级 · `+(e.active?`进行中的行动`:`下一次行动`)+`</p></div><div class="ops-layout"><canvas class="brief-atlas" width="504" height="504" aria-label="本局异常信号区域图"></canvas><div class="signal-stack">`+vp(n,r).map(e=>`<article>`+ug(yg[e.kind])+`<section><small>`+e.where+`</small><h3>`+e.title+`</h3><p>`+e.note+`</p></section></article>`).join(``)+`<button data-op="plan">前往出击配装 →</button></div></div></section>`}function xg(e,t){var n;let r=e.getContext(`2d`),i=vp(((n=t.active)==null?void 0:n.seed)??t.offer,t.levels.intel);r.setTransform(2,0,0,2,0,0),r.fillStyle=`#122428`,r.fillRect(0,0,252,252),ch(r,e=>i.some(t=>t.region===e)?`#4e4634`:`#213438`),sh(r);for(let[e,t]of Object.entries(E)){let n=i.some(t=>t.region===e),[a,o]=g[e].center;r.fillStyle=n?`#877753`:`#42595a`;for(let t of lp.filter(t=>t.region===e))r.fillRect(t.x,t.y,t.w,t.d);r.fillStyle=`#142324ed`,r.fillRect(a-32,o-9,64,13),r.fillStyle=n?`#ffcb85`:`#a3b7ad`,r.font=`bold 7px sans-serif`,r.textAlign=`center`,r.fillText(t.name,a,o)}if(t.levels.intel===3)for(let e of i){let t=up.find(t=>t.id===e.site);if(!t)continue;let{x:n,y:i}=t;r.strokeStyle=`#ffd08a`,r.lineWidth=1.2,r.beginPath(),r.arc(n,i,3,0,Math.PI*2),r.stroke()}}var Sg={拾荒:{weapon:`reed`,helmet:`cap`,armor:`vest`,pack:`sack`,med:`wrap`,rounds:60,meds:2},战术:{weapon:`pulse`,helmet:`visor`,armor:`plate`,pack:`field`,med:`kit`,rounds:90,meds:3},重装:{weapon:`kiln`,helmet:`visor`,armor:`shell`,pack:`haul`,med:`trauma`,rounds:90,meds:2}},Cg=e=>[[e.weapon,1],[e.helmet,1],[e.armor,1],[e.pack,1],[`round`,e.rounds],[e.med,e.meds]];function wg(e){var t;let n=((t=e.stock.find(t=>t.type===e.plan.weapon))==null?void 0:t.loaded)||0;return Cg(e.plan).map(([e,t])=>[e,e===`round`?Math.max(0,t-n):t])}function Tg(e){return wg(e).map(([t,n])=>[t,Math.max(0,n-e.stock.filter(e=>e.type===t).reduce((e,t)=>e+t.qty,0))]).filter(([,e])=>e)}var Eg=e=>Tg(e).reduce((t,[n,r])=>t+zf(n,e)*r,0);function Dg(e){for(let[t,n]of Tg(e))Uf(e,t,n)}function Og(e){let t={...Sg.拾荒},n=Tg({...e,plan:t}),r=n.reduce((t,[n,r])=>t+zf(n,e)*r,0),i=new Map(wg({...e,plan:t})),a=e.stock.reduce((e,t)=>{let n=Math.min(t.qty,i.get(t.type)||0);return i.set(t.type,(i.get(t.type)||0)-n),e+(t.bound?0:(t.qty-n)*Y[t.type].value)},0);if(e.active||e.pending.length||!n.length||e.cash+a>=r)throw Error(`目前不符合救济条件`);e.plan=t;for(let[t,r]of n)Hf(e,uf(t,r,{bound:!0}))}function kg(e,t,n){let r=[];if(!n)return r;for(let i of[...e.stock].filter(e=>e.type===t))if(i.qty<=n?(e.stock.splice(e.stock.indexOf(i),1),r.push(i),n-=i.qty):(i.qty-=n,r.push(uf(t,n,{bound:i.bound})),n=0),!n)return r;throw Error(`战备不足`)}function Ag(e){if(e.active||Tg(e).length)throw Error(`请先补齐战备或结算上次行动`);let t=e.plan,n={},r=bf(...cf[t.pack]),i=bf(e.levels.security,1,!0);for(let r of[`weapon`,`armor`,`helmet`,`pack`])n[r]=kg(e,t[r],1)[0];for(let[i,a]of[[`round`,Math.max(0,t.rounds-(n.weapon.loaded||0))],[t.med,t.meds]])for(let t of kg(e,i,a))if(!Tf(r,t))throw Error(`携行空间不足`);for(let t of e.pocket.splice(0))if(!Tf(i,t))throw Error(`安全箱空间不足`);let a=ff([...Object.values(n),...r.items,...i.items]),o=crypto.randomUUID(),s=e.offer??hp();return e.offer=hp(),e.active={id:o,seed:s,entry:a,carried:structuredClone([...Object.values(n),...r.items]),safe:structuredClone(i.items)},{id:o,seed:s,entry:a,equipment:n,bag:r,safe:i,intel:e.levels.intel}}var jg={store:{name:`仓库`,effect:[`64 格仓储`,`108 格仓储`,`168 格仓储`],cost:mf.store},shop:{name:`军械工坊`,effect:[`基础维护`,`解锁落叶、窑火与巡勤包制造`,`解锁环轨、天顶和重装外壳`],cost:mf.shop},med:{name:`医疗站`,effect:[`基础救护`,`创伤包与折扣医疗补给`,`强化补给折扣、开放高级配方`],cost:mf.med},intel:{name:`情报中心`,effect:[`检查站物资指引`,`公布商业街与地铁物资线索`,`公布货运区密库位置`],cost:mf.intel},security:{name:`防护设施`,effect:[`1 格安全箱`,`2 格安全箱`,`3 格安全箱`],cost:mf.security}},Mg={wrap:[`med`,1,8,{cloth:1},2],kit:[`med`,2,18,{cloth:1,soap:1},2],trauma:[`med`,3,40,{filter:1,water:1},2],field:[`shop`,2,65,{cloth:2,bolt:2},1],orbit:[`shop`,3,560,{alloy:1,chip:1,gear:1},1],shell:[`shop`,3,180,{core:1},1],cell:[`shop`,1,8,{wire:1},2]};for(let[e,[,t,n,r]]of Object.entries(k)){let i={optic:`lens`,nose:`alloy`,grip:`cloth`,mag:`spring`}[t];Mg[e]=[`shop`,n,Math.ceil(r*.28),{[i]:1,bolt:n},1]}var Ng=(e,t)=>e.stock.filter(e=>e.type===t).reduce((e,t)=>e+t.qty,0);function Pg(e,t,n){if(e.cash<t||Object.entries(n).some(([t,n])=>Ng(e,t)<n))throw Error(`资金或仓库材料不足`);e.cash-=t;for(let[t,r]of Object.entries(n))kf(e.stock,t,r)}var Fg={shop:`store`,security:`shop`,intel:`med`,med:`store`,store:`intel`};function Ig(e,t){let n=Fg[t];return e.levels[t]===2&&e.levels[n]<2?`需要`+jg[n].name+` 2 级`:``}function Lg(e,t){let n=jg[t],r=e.levels[t],i=n==null?void 0:n.cost[r-1];if(!i)throw Error(`设施已达最高等级`);let a=Ig(e,t);if(a)throw Error(a);Pg(e,...i),e.levels[t]++}function Rg(e,t){let[n,r,i,a,o]=Mg[t];if(e.levels[n]<r)throw Error(`设施等级不足`);Pg(e,i,a),Hf(e,uf(t,o))}function zg(e){let t={};for(let[n,r]of Object.entries(jg)){let i=r.cost[e.levels[n]-1];if(i)for(let[e,n]of Object.entries(i[1]))t[e]=Math.max(t[e]||0,n)}return t}var Bg=[`南侧检查站的工具箱可取得紧固件。`,`商业街储物柜可能藏有钥匙；车站终端可搜集芯片和门禁卡。`,`货运区密库位于北侧军需保管区，需货站钥匙。`],Vg=e=>Bg.slice(0,e.levels.intel).join(` `);function Hg(e){let t=up.find(t=>Up[t.table][3].includes(e))||up.find(t=>E[t.region].pool.includes(e));return e===`core`?`北部货运港 · 重装守卫`:t?E[t.region].name+` · `+Up[t.table][0]:`城市搜索`}function Ug(e,t){return Object.entries(t).map(([t,n])=>{var r;let i=Ng(e,t);return`<div class="material `+(i<n?`short`:``)+`">`+ug(t)+`<span>`+Y[t].name+`　`+i+` / `+n+`<small>`+(i<n?`缺 `+(n-i)+` · `+Hg(t)+((r=e.archive)!=null&&(r=r.samples)!=null&&r[t]?` · 商人可补购`:``):`已备齐`)+`</small></span></div>`}).join(``)}function Wg(e,t=`store`){let n=t,r=jg[n],i=e.levels[n],a=r.cost[i-1],o=Object.entries(jg).map(([t,r])=>`<button data-op="station" data-key="`+t+`" aria-pressed="`+(t===n)+`">`+r.name+`<small>`+e.levels[t]+` 级</small></button>`).join(``),s=Object.entries(Mg).filter(([,e])=>e[0]===n).map(([t,[,n,r,a,o]])=>`<div class="recipe">`+ug(t)+`<b>`+Y[t].name+` ×`+o+`</b><small>`+n+` 级配方</small>`+Ug(e,a)+`<button data-op="craft" data-type="`+t+`" `+(i<n?`disabled`:``)+`>制造 ¥`+r+`</button></div>`).join(``);return`<div class="section-title"><div><small>地下避难所</small><h2>设施建设</h2></div></div><div class="station-view"><aside>`+o+`</aside><div class="station-art"><img src="`+lg(`studio/`+n+`-`+i)+`" alt="`+r.name+`第`+i+`级外观"><div><small>设施等级　`+i+` / 3</small><h3>`+r.name+`</h3><b>`+r.effect[i-1]+`</b></div></div><div class="station-up">`+(a?`<small>下一等级</small><h3>`+r.effect[i]+`</h3>`+Ug(e,a[1])+`<p>`+Ig(e,n)+`</p><p>`+(e.cash<a[0]?`资金缺口 ¥`+(a[0]-e.cash):`建设费用 ¥`+a[0])+`</p><button class="primary" data-op="upgrade" data-key="`+n+`">升级设施　¥`+a[0]+`</button>`:`<h3>建设完成</h3>`)+`</div></div>`+(s?`<h3>制造台</h3><div class="recipe-list">`+s+`</div>`:``)}var Gg=e=>`¥`+Math.round(e).toLocaleString(),Z=(e,t,n=``)=>`<button data-op="`+e+`" `+n+`>`+t+`</button>`,Kg=e=>Cg(e).reduce((e,[t,n])=>e+Y[t].value*n,0),qg={weapon:`主武器`,helmet:`头盔`,armor:`护甲`,pack:`背包`,rounds:`弹药`,med:`医疗`,safe:`安全箱`};function Jg(e){return`<figure class="operator" aria-label="`+[e.helmet,e.armor,e.weapon,e.pack].map(e=>Y[e].name).join(`、`)+`"><img class="worn-pack" src="`+lg(`items/`+e.pack)+`" alt=""><img class="body-plate" src="`+lg(`studio/operator-`+e.armor)+`" alt=""><img class="worn-helmet `+e.helmet+`" src="`+lg(`items/`+e.helmet)+`" alt=""><i class="rifle-strap"></i><img class="slung" src="`+lg(`items/`+e.weapon)+`" alt=""></figure>`}function Yg(e,t,n=!1){let r=Tg(e);return e.active?Z(`recover`,n?`确认放弃战备，保留安全箱`:`结算中断的行动`,`class="primary"`):r.length?t?Z(`plan`,`补齐战备 →`,`class="primary"`):Z(`supply`,`补齐物资　`+Gg(Eg(e)),`class="primary"`):Z(`launch`,`进入封锁区　↗`,`class="primary" `+(t?`id="start"`:``))}function Xg(e,t){let n=e.plan,r=Object.entries(jg).filter(([t,n])=>{let r=n.cost[e.levels[t]-1];return r&&e.cash>=r[0]&&Object.entries(r[1]).every(([t,n])=>Ng(e,t)>=n)});return`<div class="lobby"><div class="lobby-photo"></div>`+Jg(n)+`<div class="lobby-intro"><small>第七街区　/　地下应急避难所</small><h1>余烬<span>封锁区</span></h1><p>区域情报</p><div class="intel-note">`+Vg(e)+`</div>`+Z(`intel`,`行动情报`,`class="phone-brief quiet"`)+Z(`facilities`,r.length?`可升级 · `+r.map(([,e])=>e.name).join(`、`):`查看设施建设　→`,`class="quiet `+(r.length?``:`optional-facilities`)+`"`)+`</div><div class="lobby-load"><div class="equipped-gun">`+ug(n.weapon)+`<div><small>当前战备</small><b>`+Y[n.weapon].name+`</b></div></div><div class="lobby-number"><small>携行弹药</small><b>`+n.rounds+` 发</b></div><div class="lobby-number"><small>战备估值</small><b>`+Gg(Kg(n))+`</b></div>`+Z(`plan`,`调整配装`)+Yg(e,!0,t)+`</div></div>`}var Zg=e=>{let t=Y[e];return t.equip===`weapon`?rf[e].map((e,t)=>[`伤害`,`射击间隔 / 秒`,`弹匣`,`装填 / 秒`,`射程`][t]+` `+e).join(`　`):t.equip===`pack`?cf[e].join(` × `)+` 格`:t.use===`heal`?`恢复生命 `+lf[e]:`减伤 `+({vest:12,plate:26,shell:40,cap:3,visor:8}[e]||0)+`%`};function Qg(e,t=`weapon`){let n=e.plan,r=Tg(e),i=Object.entries(qg).map(([r,i])=>{let a=r===`rounds`?`round`:n[r],o=a?Y[a].name:`防护设施 `+e.levels.security+` 级`;return Z(`slot`,(a?ug(a):`<span class="safe-mark">▣</span>`)+`<span><small>`+i+`</small><b>`+o+`</b></span>`,`data-key="`+r+`" aria-pressed="`+(r===t)+`"`)}).join(``),a;return a=t===`safe`?`<p>可保留 `+e.levels.security+` 格物资。仓库可将合规物品预先存入。</p>`+Z(`stock`,`管理安全箱`):t===`rounds`?[30,60,90,120].map(e=>Z(`equip`,e+` 发`,`data-key="rounds" data-type="`+e+`" aria-pressed="`+(n.rounds===e)+`"`)).join(``):Object.values(Y).filter(e=>t===`med`?e.use===`heal`:e.equip===t).map(r=>{let i=Ng(e,r.type),a=n[t],o=t===`weapon`&&r.type!==a?rf[r.type].map((e,t)=>{let n=Number((e-rf[a][t]).toFixed(2));return[`伤害`,`间隔`,`弹匣`,`换弹`,`射程`][t]+(n>=0?`+`:``)+n}).join(`　`):``,s=Kg({...n,[t]:r.type})-Kg(n);return Z(`equip`,ug(r.type)+`<span><b>`+r.name+`</b><small>`+Zg(r.type)+`</small><small>`+(i?`库存 `+i:Vf(e,r.type)?`可购 `+Gg(zf(r.type,e)):`设施尚未解锁`)+` · 估值 `+(s>=0?`+`:``)+s+`</small>`+(o?`<small class="compare">对比　`+o+`</small>`:``)+`</span>`,`data-key="`+t+`" data-type="`+r.type+`" aria-pressed="`+(n[t]===r.type)+`"`)}).join(``),`<div class="section-title"><div><small>地下避难所</small><h2>出击配装</h2></div><b>战备估值　`+Gg(Kg(n))+`</b></div><div class="fitting"><aside><h3>快捷方案</h3>`+Object.keys(Sg).map(e=>Z(`preset`,e,`data-key="`+e+`" aria-pressed="`+Object.keys(Sg[e]).every(t=>n[t]===Sg[e][t])+`"`)).join(``)+`<h3>装备槽位</h3><div class="slots">`+i+`</div></aside><div class="fitting-portrait">`+Jg(n)+`</div><div class="choices"><h3>`+qg[t]+`选择</h3>`+a+`</div></div><div class="launch-bar"><span>`+(r.length?`缺少 `+r.map(([e,t])=>Y[e].name+` ×`+t).join(`、`):`战备已就绪`)+`</span>`+Z(`relief`,`基础救济`)+Yg(e,!1)+`</div>`}var $g=e=>`¥`+Math.round(e).toLocaleString();function e_(e,t=``){let n=Y[e.type];return`<button class="object-card tier`+n.tier+`" `+t+`>`+ug(e.type,e)+`<span><b>`+dg(e)+`</b><small>`+nf[n.tier]+` · `+$g(df(e))+`</small></span></button>`}function t_(e,t,n=0){if(!e)return`<div class="empty-detail">选择物品查看详情</div>`;let r=Y[e.type];return`<article class="item-detail tier`+r.tier+`"><div class="detail-photo">`+ug(e.type,e)+`</div><small>`+r.category+`　/　`+nf[r.tier]+`</small><h3>`+r.name+`</h3><p>`+r.description+(e.salvageRate?` 战损回收估值 `+Math.round(e.salvageRate*100)+`%。`:``)+`</p><dl><dt>物品估值</dt><dd>`+$g(df(e))+`</dd><dt>每格价值</dt><dd>`+$g(df(e)/(r.w*r.h))+`</dd><dt>占用格数</dt><dd>`+r.w+` × `+r.h+`</dd><dt>持有数量</dt><dd>`+t+`</dd>`+(n?`<dt>建设需求</dt><dd>`+t+` / `+n+`</dd>`:``)+`</dl></article>`}function n_(e,t,n,r=()=>!0,i={}){let a=Array.from({length:e.w*e.h},(t,n)=>`<button class="cell" tabindex="-1" aria-label="放入第`+(n+1)+`格" data-cell="`+n+`" style="grid-area:`+(1+Math.floor(n/e.w))+`/`+(1+n%e.w)+`"></button>`).join(``),o=e.items.filter(r).map(e=>{let t=Y[e.type],[r,a]=xf(e);return`<button draggable="true" data-item="`+e.id+`" data-wide="`+(r>=2*a)+`" title="`+fg(e)+`" class="piece tier`+t.tier+(e.id===n?` selected`:``)+`" style="grid-area:`+(e.y+1)+`/`+(e.x+1)+`/span `+a+`/span `+r+`">`+ug(e.type,e)+`<small>`+dg(e)+`</small>`+(e.locked||e.fresh||i[e.type]?`<em>`+(e.locked?`锁`:e.fresh?`新`:`建设 ×`+i[e.type])+`</em>`:``)+`</button>`}).join(``);return`<div class="pack-grid" data-node="grid-`+t+`" data-grid="`+t+`" style="--cols:`+e.w+`;--rows:`+e.h+`">`+a+o+`</div>`}var r_=e=>e.replaceAll(`&`,`&amp;`).replaceAll(`"`,`&quot;`).replaceAll(`<`,`&lt;`),i_=(e,t)=>e.map(([e,n])=>`<option value="`+e+`" `+(e===t?`selected`:``)+`>`+n+`</option>`).join(``);function a_(){let e={view:`grid`,id:null,filter:`全部`,query:``,sort:`value`,checked:new Set,quote:null};function t(t){return t.stock.filter(t=>(e.filter===`全部`||Y[t.type].category===e.filter)&&Y[t.type].name.includes(e.query)).sort((t,n)=>e.sort===`tier`?Y[n.type].tier-Y[t.type].tier:e.sort===`category`?Y[t.type].category.localeCompare(Y[n.type].category,`zh`):df(n)-df(t))}let n=t=>t.stock.filter(t=>e.checked.has(t.id)&&!t.locked&&!t.bound);function r(r){let i=t(r),a=n(r),o=r.stock.find(t=>t.id===e.id),s=jf(r),c=zg(r),l=`<div class="section-title"><div><small>地下避难所</small><h2>物资仓库</h2></div><b>`+Rf(r)+` / `+Lf(r)+` 格</b></div>`,u=`<div class="stock-tools"><input type="search" data-query placeholder="搜索物品" aria-label="搜索仓库" value="`+r_(e.query)+`"><select data-filter aria-label="类别筛选">`+i_([`全部`,...new Set(Object.values(Y).map(e=>e.category))].map(e=>[e,e]),e.filter)+`</select><select data-order aria-label="整理顺序">`+i_([[`value`,`按价值`],[`tier`,`按稀有度`],[`category`,`按类别`]],e.sort)+`</select>`+Z(`layout`,e.view===`grid`?`批量列表`:`网格视图`)+Z(`arrange`,`自动整理`)+`</div>`,d=new Set(i.map(e=>e.id)),f=n_(s,`stock`,e.id,e=>d.has(e.id),c),p=i.map(t=>`<article class="stock-row" data-node="row-`+t.id+`"><label><input type="checkbox" data-check="`+t.id+`" `+(e.checked.has(t.id)?`checked`:``)+` `+(t.locked||t.bound?`disabled`:``)+` aria-label="选择`+Y[t.type].name+`"></label>`+ug(t.type)+Z(`inspect`,dg(t),`data-id="`+t.id+`"`)+`<small>`+(t.locked?`已锁定`:t.bound?`救济专用`:c[t.type]?`建设所需 ×`+c[t.type]:``)+`</small><em>`+$g(df(t))+`</em></article>`).join(``),m=r.pending.map(dg).join(`、`),h=e.query||e.filter!==`全部`?`<p>符合筛选：`+i.length+` 项</p>`:``;return l+u+h+`<div class="stock-layout"><div class="stock-surface">`+(e.view===`grid`?f:Z(`select`,`全选可售`)+Z(`sell`,`出售选中　`+$g(a.reduce((e,t)=>e+df(t),0)))+p)+(e.quote?`<div class="quote">出售 `+e.quote.ids.length+` 项，到账 `+$g(e.quote.cash)+`　`+Z(`sell-confirm`,`确认出售`)+Z(`cancel`,`取消`)+`</div>`:``)+`<h3>安全箱　`+r.pocket.length+` 项</h3>`+r.pocket.map(e=>Z(`unpack`,ug(e.type)+dg(e)+`　取回`,`data-id="`+e.id+`"`)).join(``)+`<h3>待整理 / 待领取　`+r.pending.length+` 项</h3><p>`+m+`</p>`+(m?Z(`claim`,`领取至仓库`):``)+`</div><aside class="stock-detail">`+(o?Z(`back-grid`,`返回网格`,`class="back-grid"`):``)+t_(o,o?Ng(r,o.type):0,o?c[o.type]:0)+(o?`<div class="stock-actions">`+Z(`lock`,o.locked?`解锁物品`:`锁定物品`)+Z(`rotate`,`旋转`)+Z(`split`,`拆分`)+Z(`pocket`,`放入安全箱`,`data-id="`+o.id+`"`)+Z(`sell-one`,`出售此物品`,o.locked||o.bound?`disabled`:``)+`</div>`:``)+`</aside></div>`}function i(t){e.id=t,e.quote=null}function a(t,n){let r=t.stock.filter(e=>n.includes(e.id)&&!e.locked&&!e.bound);if(!r.length)throw Error(`请先选择可出售的物品`);e.quote={ids:r.map(e=>e.id),cash:r.reduce((e,t)=>e+df(t),0)}}function o(n,r,o){let s=n.stock.find(t=>t.id===e.id);switch(r){case`inspect`:i(o.dataset.id);return;case`layout`:e.view=e.view===`grid`?`list`:`grid`,e.quote=null;return;case`arrange`:Mf(n,e.sort);return;case`select`:e.checked=new Set(t(n).filter(e=>!e.locked&&!e.bound).map(e=>e.id));return;case`sell`:a(n,[...e.checked]);return;case`sell-one`:a(n,[e.id]);return;case`cancel`:e.quote=null;return;case`rotate`:Nf(n,s.id,s.y*jf(n).w+s.x,!s.rot);return;case`split`:Pf(n,s.id);return;case`lock`:s.locked=!s.locked,e.quote=null;return;case`sell-confirm`:{let t=e.quote;if(!t)throw Error(`请重新选择物品`);if(a(n,t.ids),t.cash!==e.quote.cash||t.ids.length!==e.quote.ids.length)throw Error(`物品有变动，请核对总价`);Wf(n,t.ids),e.checked.clear(),e.quote=null;return}}}return{u:e,draw:r,pick:i,operate:o,move:(e,t,n)=>Nf(e,t,n),stack:Ff}}function o_(e){return e.map(e=>`<article class="trophy tier`+Y[e.type].tier+`">`+ug(e.type)+`<small>`+nf[Y[e.type].tier]+`</small><b>`+dg(e)+`</b><span>`+$g(df(e))+`</span></article>`).join(``)}function s_(e){let t=e.last,n=[...t.found].sort((e,t)=>df(t)-df(e)).slice(0,3),r=t.kept.filter(t=>zg(e)[t.type]).map(e=>e.type),i=[...new Set([...r,...Object.keys(zg(e))])].slice(0,4),a=[[`行动时间`,Math.floor(t.elapsed/60)+` 分 `+Math.floor(t.elapsed%60)+` 秒`],[`击败敌人`,t.kills],[`带入估值`,$g(t.entry)],[`待领取`,e.pending.length+` 项`]];return`<div class="report-head `+(t.win?`won`:`lost`)+`"><div><small>第七街区　/　行动结算</small><h2 id="result-title">`+(t.win?`撤离成功`:`行动失败`)+`</h2><span>本局资产净变化</span><strong>`+(t.net>0?`+`:``)+$g(t.net)+`</strong></div><div class="trophies">`+(n.length?o_(n):`<p>本局未搜获物资</p>`)+`</div></div><div class="report-stats">`+a.map(([e,t])=>`<div><small>`+e+`</small><b>`+t+`</b></div>`).join(``)+`</div><div class="report-body"><section><h3>保留物资</h3><div class="kept-grid">`+o_(t.kept)+`</div></section><aside><h3>行动消耗</h3><p>`+((t.spent||[]).map(dg).join(`、`)||`无`)+`</p><h3>损失物资</h3><p>`+(t.lost.map(dg).join(`、`)||`无`)+`</p><h3>设施材料进度</h3>`+i.map(t=>`<p>`+Y[t].name+`　`+Ng(e,t)+` / `+zg(e)[t]+`</p>`).join(``)+`</aside></div><div class="launch-bar">`+Z(`home`,`返回安全屋`)+Z(`stock`,`管理仓库`)+Z(`plan`,`再次配装　→`,`class="primary"`)+`</div>`}function c_(){let e=`全部`,t=null;function n(n){let r=Object.values(Y).filter(e=>e.equip||e.use||e.socket||yf.includes(e.type)),i=[`全部`,...new Set(r.map(e=>e.category))].map(t=>Z(`aisle`,t,`data-key="`+t+`" aria-pressed="`+(t===e)+`"`)).join(``),a=r.filter(t=>e===`全部`||t.category===e).map(e=>{let t=e.type===`round`?30:1,r=Vf(n,e.type);return`<article class="product tier`+e.tier+`"><div class="product-photo">`+ug(e.type)+`</div><small>`+nf[e.tier]+` · 已持有 `+Ng(n,e.type)+`</small><b>`+e.name+(t>1?` ×`+t:``)+`</b>`+Z(`offer`,r?$g(zf(e.type,n)*t)+`　购买`:yf.includes(e.type)?`先带出样本`:`设施未解锁`,`data-type="`+e.type+`" `+(r?``:`disabled`))+`</article>`}).join(``),o=``;if(t){let{type:e,qty:r}=t,i=e===`round`?30:1;o=`<div class="trade-confirm" data-node="trade-confirm"><b>`+Y[e].name+`</b><label>购买份数 <input class="shop-qty" aria-label="购买份数" data-qty type="number" min="1" max="99" value="`+r+`"></label><strong>合计 `+$g(r*i*zf(e,n))+`</strong>`+Z(`pay`,`确认购买`)+Z(`cancel-buy`,`取消`)+`</div>`}return`<div class="section-title"><div><small>地下补给站</small><h2>避难所商人</h2></div></div><div class="stock-tools">`+i+`</div>`+o+`<div class="product-grid">`+a+`</div>`}function r(n,r){n===`aisle`?(e=r,t=null):t=n===`offer`?{type:r,qty:1}:null}function i(e){t&&(t.qty=Number(e)||0)}function a(e){if(!t||!Number.isInteger(t.qty)||t.qty<1||t.qty>99)throw Error(`请选择 1 至 99 份`);Uf(e,t.type,t.qty*(t.type===`round`?30:1)),t=null}return{draw:n,choose:r,quantity:i,pay:a,hasQuote:()=>!!t}}function l_(e){if(e.nodeType!==1)return``;for(let t of[`id`,`data-node`,`data-item`,`data-take`,`data-cell`,`data-check`,`data-op`])if(e.hasAttribute(t))return t+`:`+e.getAttribute(t)+`/`+[e.dataset.key,e.dataset.type,e.dataset.id].join(`/`);return``}function u_(e,t){if(e.nodeType!==1)e.nodeValue!==t.nodeValue&&(e.nodeValue=t.nodeValue);else{for(let n of e.getAttributeNames())t.hasAttribute(n)||e.removeAttribute(n);for(let{name:n,value:r}of t.attributes)e.getAttribute(n)!==r&&e.setAttribute(n,r);d_(e,t),e.tagName===`INPUT`&&e.type===`checkbox`&&(e.checked=t.checked),(e.tagName===`SELECT`||e.tagName===`INPUT`&&e.type!==`checkbox`)&&e!==document.activeElement&&e.value!==t.value&&(e.value=t.value)}}function d_(e,t){let n=new Map([...e.children].filter(l_).map(e=>[l_(e),e])),r=e.firstChild;for(let i of[...t.childNodes]){let t=l_(i),a=t?n.get(t):r&&!l_(r)?r:null;a&&a.nodeName===i.nodeName?(a!==r&&e.insertBefore(a,r),u_(a,i),r=a.nextSibling):e.insertBefore(i.cloneNode(!0),r)}for(;r;){let e=r.nextSibling;r.remove(),r=e}}function f_(e,t){let n=document.createElement(`template`);n.innerHTML=t,d_(e,n.content)}var p_=`ember-shelter-before-v09`,m_=`ember-shelter-before-v6`,h_=`ember-shelter-v5`;function g_(e){let t=e.getItem(h_);if(t){let e=JSON.parse(t);if(e.version===5)return gg({...If(e),offer:hp()});if(e.version!==6||!Array.isArray(e.stock))throw Error(`存档版本不兼容，请保留本站数据`);return e.offer??(e.offer=hp()),gg(e)}let n=e.getItem(`eq-bank`),r=n===null?1200:Number(n);if(!Number.isFinite(r)||r<0)throw Error(`旧存档金额无效，未写入新档`);let i={version:6,offer:hp(),cash:r,stock:[],pending:[],pocket:[],plan:{...Sg.拾荒},levels:{store:1,shop:1,med:1,intel:1,security:1},active:null,last:null};for(let[e,t]of Cg(i.plan))Hf(i,uf(e,t));return gg(i)}function __(e){let t=()=>v_(localStorage,e);return navigator.locks?navigator.locks.request(h_,t):Promise.resolve().then(t)}function v_(e,t){let n=e.getItem(h_),r=g_(e);n&&JSON.parse(n).version===5&&!e.getItem(`ember-shelter-before-v6`)&&e.setItem(m_,n),n&&!JSON.parse(n).archive&&!e.getItem(`ember-shelter-before-v09`)&&e.setItem(p_,n);let i=t(r);return e.setItem(h_,JSON.stringify(r)),i}function y_(e){let t=e.getItem(m_);if(!t)throw Error(`未找到迁移备份`);let n=If(JSON.parse(t)),r=e.getItem(h_);r&&e.setItem(h_+`-recovery-copy`,r),e.setItem(h_,JSON.stringify(n))}function b_(e){let t=e.getItem(p_);if(!t)throw Error(`未找到原始存档`);let n=g_({getItem:e=>e===`ember-shelter-v5`?t:null}),r=e.getItem(h_);r&&e.setItem(h_+`-recovery-copy`,r),e.setItem(h_,JSON.stringify(n))}function x_(e,t,n){if(!e.active||e.active.id!==t)return null;let r=(n==null?void 0:n.mode)===`win`,i=n==null?void 0:n.pack,a=i?i.safe.items:e.active.safe,o=i?[...Object.values(n.equipment).filter(Boolean),...i.bag.items]:e.active.carried||[],s=structuredClone(r?[...o,...a]:a),c={win:r,elapsed:(n==null?void 0:n.elapsed)||0,kills:(n==null?void 0:n.kills)||0,entry:e.active.entry,found:structuredClone((i==null?void 0:i.finds)||[]),spent:structuredClone((i==null?void 0:i.spent)||[]),kept:s,lost:r?[]:structuredClone(o),net:ff(s)-e.active.entry};if(_g(e,t,n,c),r)for(let t of structuredClone(o))Hf(e,t);return e.pocket=structuredClone(a).map(e=>({...e,found:!1})),e.active=null,e.last=c,c}var S_={home:`安全屋`,stock:`仓库`,plan:`出击配装`,shop:`商人`,facilities:`设施建设`,intel:`行动情报`,archive:`档案`,bench:`保养台`},C_=e=>`¥`+Math.round(e).toLocaleString(),w_=(e,t,n=``)=>`<button data-op="`+e+`" `+n+`>`+t+`</button>`,T_=(e,t,n)=>`<option value="`+e+`" `+(e===n?`selected`:``)+`>`+t+`</option>`;function E_(e,t){let n=document.querySelector(`#shelter`),r=`home`,i=``,a=null,o=``,s=!1;function c(){return g_(localStorage)}let l=matchMedia(`(pointer:coarse) and (max-width:480px), (pointer:coarse) and (orientation:landscape) and (max-height:500px) and (max-width:1000px)`),u=!1;function d(){var e;u=!1,C(),(e=n.querySelector(`#shelter-menu-toggle`))==null||e.focus({preventScroll:!0})}l.addEventListener(`change`,()=>{u=!1,!n.hidden&&n.querySelector(`main`)&&C()});let f=a_(),p=c_(),m=`store`,h=new Map;function g(e){var t;let a=n.querySelector(`main`);a&&h.set(r,a.scrollTop);let o=u;u=!1,r=e,i=``,f.u.quote=null,p.choose(`cancel-buy`),x=!1,C(),n.querySelector(`main`).scrollTop=h.get(r)||0,o&&((t=n.querySelector(`#shelter-menu-toggle`))==null||t.focus({preventScroll:!0}))}function _(){return n.hidden?!1:u?(d(),!0):r===`home`&&!x?!1:(f.u.quote||p.hasQuote()||x?(f.u.quote=null,p.choose(`cancel-buy`),x=!1,i=``,C()):g(`home`),!0)}let v=`weapon`,y=null,b=`nose`,x=!1;function S(){return`<div class="base-settings"><label>画质 <select data-quality>`+[`auto`,`high`,`medium`,`low`].map((e,t)=>T_(e,[`自动`,`高`,`中`,`低`][t],document.querySelector(`#quality`).value)).join(``)+`</select></label>`+w_(`orient`,`切换横屏`)+`</div>`}function C(){if(n.hidden)return;let e=c(),t=``;r===`home`?(t=Xg(e,x),l.matches||(t+=w_(`intel`,`收听本局行动情报`)+S())):r===`plan`?t=Qg(e,v):r===`stock`?t=f.draw(e):r===`bench`?t=mg(e,y,b):r===`archive`?t=vg(e):r===`intel`?t=bg(e):r===`shop`?t=p.draw(e):r===`facilities`?t=Wg(e,m):r===`report`&&e.last&&(t=s_(e)),n.dataset.tab=r;let a=Object.entries(S_).map(([e,t])=>w_(e,t,`aria-current="`+(e===r)+`"`)).join(``)+(e.last?w_(`report`,`行动记录`):``),o=l.matches?w_(`menu`,S_[r]||`行动记录`,`id="shelter-menu-toggle" aria-label="避难所导航" aria-controls="shelter-menu" aria-expanded="`+u+`"`):``,s=u?w_(`dismiss-menu`,``,`class="menu-backdrop" tabindex="-1" aria-label="关闭导航"`):``;f_(n,`<div class="shelter-shell"><header><strong class="wordmark"><i></i>余烬封锁区</strong>`+o+s+`<nav id="shelter-menu" aria-label="避难所" `+(l.matches&&!u?`hidden`:``)+`>`+a+(l.matches?S():``)+`</nav><div class="accounts"><span><small>可用现金</small><b id="cash">`+C_(e.cash)+`</b></span><span><small>仓库估值</small><b>`+C_(ff(e.stock))+`</b></span></div></header><main `+(u?`inert`:``)+`>`+t+`</main><output role="status">`+i+`</output></div>`),r===`intel`&&xg(n.querySelector(`.brief-atlas`),e),window.dispatchEvent(new Event(`shelterview`))}async function w(e,t=``){if(!s){s=!0,n.setAttribute(`aria-busy`,`true`);try{await __(e),i=t}catch(e){i=e.message}finally{s=!1,n.removeAttribute(`aria-busy`),C()}}}n.onchange=e=>{let t=e.target;if(t.hasAttribute(`data-quality`)){let e=document.querySelector(`#quality`);e.value=t.value,e.dispatchEvent(new Event(`change`))}t.hasAttribute(`data-filter`)&&(f.u.filter=t.value,f.u.quote=null,C()),t.hasAttribute(`data-order`)&&(f.u.sort=t.value,C()),t.dataset.check&&(t.checked?f.u.checked.add(t.dataset.check):f.u.checked.delete(t.dataset.check),f.u.quote=null,C())},n.oninput=e=>{e.target.hasAttribute(`data-qty`)?(p.quantity(e.target.value),C()):e.target.hasAttribute(`data-query`)&&(f.u.query=e.target.value,C())},n.ondragstart=e=>{let t=e.target.closest(`[data-item]`);t&&(f.pick(t.dataset.item),e.dataTransfer.setData(`text/plain`,t.dataset.item))},n.ondragover=e=>{e.target.closest(`[data-grid=stock]`)&&e.preventDefault()},n.ondrop=e=>{let t=e.target.closest(`[data-cell],[data-item]`),n=e.dataTransfer.getData(`text/plain`);t&&n&&(e.preventDefault(),w(e=>t.dataset.item?f.stack(e,n,t.dataset.item):f.move(e,n,Number(t.dataset.cell))))},n.onclick=async e=>{if(r===`stock`){let t=e.target.closest(`[data-item]`),r=e.target.closest(`[data-cell]`);if(t){var l;f.pick(t.dataset.item),C(),matchMedia(`(max-width:700px)`).matches&&n.querySelector(`.stock-detail`).scrollIntoView({block:`start`}),(l=c().stock.find(e=>e.id===f.u.id))!=null&&l.fresh&&await w(e=>{let t=e.stock.find(e=>e.id===f.u.id);t&&(t.fresh=!1)});return}if(r&&f.u.id){await w(e=>f.move(e,f.u.id,Number(r.dataset.cell)));return}}let h=e.target.closest(`[data-op]`);if(!h||s)return;let _=h.dataset.op;if(_===`menu`)u?d():(u=!0,C());else if(_===`dismiss-menu`)d();else if(_===`back-grid`)n.querySelector(`.stock-surface`).scrollIntoView({block:`start`});else if([`aisle`,`offer`,`cancel-buy`].includes(_))p.choose(_,h.dataset.key||h.dataset.type),C(),_===`offer`&&n.querySelector(`.trade-confirm`).scrollIntoView({block:`nearest`});else if(_===`bench-item`)y=h.dataset.id,C();else if(_===`bench-slot`)b=h.dataset.key,C();else if(_===`station`)m=h.dataset.key,C();else if(_===`slot`)v=h.dataset.key,C();else if(_ in S_||_===`report`)g(_);else if(_===`recover`&&!x)x=!0,i=`上次离开时行动仍在进行。确认后将按撤离失败结算。`,C();else if(_===`orient`)await document.querySelector(`#landscape`).onclick(),i=document.querySelector(`#rotate-hint`).textContent,C();else if(_===`launch`){let e;await w(t=>{e=Ag(t)}),e&&!i&&(a=e.id,o=``,n.hidden=!0,t(e))}else await w(e=>{if(e.active&&_!==`recover`)throw Error(`请先结算上次行动`);switch(_){case`install`:Yf(e,h.dataset.id,b,h.dataset.key);break;case`remove-mod`:Yf(e,h.dataset.id,b,null);break;case`repair`:Jf(e,h.dataset.id);break;case`track`:hg[h.dataset.key]&&(e.archive.selected=h.dataset.key);break;case`upgrade`:Lg(e,h.dataset.key);break;case`craft`:Rg(e,h.dataset.type);break;case`recover`:x_(e,e.active.id,null),x=!1,r=`report`;break;case`equip`:e.plan[h.dataset.key]=h.dataset.key===`rounds`?Number(h.dataset.type):h.dataset.type;break;case`preset`:e.plan={...Sg[h.dataset.key]};break;case`supply`:Dg(e);break;case`relief`:Og(e);break;case`pay`:p.pay(e);break;case`inspect`:case`layout`:case`arrange`:case`select`:case`sell`:case`sell-one`:case`sell-confirm`:case`cancel`:case`rotate`:case`split`:case`lock`:f.operate(e,_,h);break;case`claim`:{let t=e.pending.length;if(Gf(e),e.pending.length===t)throw Error(`仓库缺少连续空位，请先整理或出售`);break}case`pocket`:{let t=e.stock.find(e=>e.id===h.dataset.id),n=D_(e);if(!t)throw Error(`物品已移动`);if(!Y[t.type].secure)throw Error(`此物品禁止进入安全箱`);if(!Ef(e.stock,n,t.id))throw Error(`安全箱内没有连续空位`);e.pocket=n.items;break}case`unpack`:{let t=e.pocket.findIndex(e=>e.id===h.dataset.id);t>=0&&Hf(e,e.pocket.splice(t,1)[0]);break}}},{install:`配件已安装`,"remove-mod":`配件已卸下`,repair:`已修复至完好状态`,upgrade:`设施升级完成`,craft:`制造完成`,equip:`已更新战备`,preset:`预设已装配`,supply:`补给已入库`,relief:`救济已领取`,pay:`购买完成`,arrange:`仓库已整理`,rotate:`已旋转`,split:`已拆分`,lock:`物品锁定状态已更新`,"sell-confirm":`已出售，资金已入账`,claim:`已领取可放入仓库的物品`,pocket:`已存入安全箱`,unpack:`已移回仓储`}[_]||``)};async function T(){if(!a)return;let t=a;await __(n=>x_(n,t,e)),a=null,r=`report`,n.hidden=!1,C()}function E(){if(!a)return;let t=JSON.stringify(e.pack.safe.items);if(t===o)return;o=t;let n=a;__(e=>{var r;((r=e.active)==null?void 0:r.id)===n&&(e.active.safe=JSON.parse(t))}).catch(()=>{o=``,e.notify(`安全箱存档失败`)})}return n.hidden=!1,__(()=>{}).then(C).catch(e=>{if(n.textContent=`存档读取失败 · `+e.message,localStorage.getItem(`ember-shelter-before-v09`)){let e=document.createElement(`button`);e.textContent=`恢复进入 V0.9 前的资产`,n.append(e),e.onclick=()=>{window.confirm(`保留当前故障档副本并恢复原档？`)&&(b_(localStorage),location.reload())}}else if(localStorage.getItem(`ember-shelter-before-v6`)){let e=document.createElement(`button`);e.textContent=`从 V0.5 备份恢复`,n.append(e),e.onclick=()=>{window.confirm(`保留当前故障档副本，并恢复迁移前的资产？`)&&(y_(localStorage),location.reload())}}}),window.addEventListener(`storage`,()=>{n.hidden||C()}),{finish:T,checkpoint:E,back:_,backAvailable:()=>!n.hidden&&(u||r!==`home`||x)}}function D_(e){return{...bf(e.levels.security,1,!0),items:e.pocket}}function O_(e){return`<section class="field-slots"><h4>身上装备</h4>`+Object.entries(Jp).map(([t,n])=>{let r=e.equipment[t];return`<button data-worn="`+t+`" `+(r?``:`disabled`)+`><small>`+n+`</small>`+(r?ug(r.type)+Y[r.type].name:`空槽`)+`</button>`}).join(``)+`</section>`}function k_(e){if(!e)return`空槽`;let t=e.type,n=rf[t];return n?n[0]+` 伤害 · `+n[1]+` 秒间隔 · `+n[4]+` 米 · `+(e.loaded||0)+`/`+n[2]+` 发 · `+n[3]+` 秒换弹`:cf[t]?cf[t].join(` × `)+` 格`:Yp[t]?`减伤 `+Math.round(Yp[t]*100)+`%`:lf[t]?`恢复 `+lf[t]+` 生命`:``}function A_(e,t){let n=Y[t.type].equip;if(!n)return``;let r=e.equipment[n];return`<div class="gear-compare"><b>`+Y[t.type].name+`</b><p>`+k_(t)+`</p><small>当前 · `+(r?Y[r.type].name:`空槽`)+`</small><p>`+k_(r)+`</p><button data-equip="`+t.id+`">立即装备</button><button data-action="cancel-gear">取消</button></div>`}function j_(e,t){let n=document.querySelector(`#raid-pack`),r=document.querySelector(`#bag-toggle`),i=-1,a=null,o=!1,s=null,c=``,l=0,u=null,d=null,f=null,p=null,m=null,h=null;function g(e,t=0){c=e,l=t}function _(){e.mode===`playing`&&(e.pack.panel?e.pack.close():(e.pack.panel=!0,e.pack.revision++),y())}r.onclick=()=>{_(),r.blur()},window.addEventListener(`keydown`,t=>{t.code===`Tab`&&e.mode===`playing`&&(t.preventDefault(),t.repeat||_())});function v(){for(let t of[e.pack.bag,e.pack.safe]){let e=t.items.find(e=>e.id===a);if(e)return{g:t,i:e}}return{}}function y(){let t=e.pack;if(n.hidden=e.mode!==`playing`||!t.panel,r.hidden=e.mode!==`playing`,n.hidden){n.contains(document.activeElement)&&document.activeElement.blur(),a=null,u=null,f=null,p=null,m=null,h=null,c=``,d=null,i=-1;return}if(i===t.revision&&t===s)return;i=t.revision,s=t;let o=t.search,{i:g}=v(),_=(o==null?void 0:o.contents.slice(0,o.revealed))||[],y=o?`<section class="search-results"><h4>`+Up[o.kind][0]+` · `+(o.opened?`搜索完成`:`正在辨认`)+`</h4><div class="finds">`+_.map(e=>`<div data-node="find-`+e.id+`">`+e_(e,`data-take="`+e.id+`" draggable="true" title="快捷拾取"`)+`<button data-info="`+e.id+`" aria-label="查看`+Y[e.type].name+`详情">详情</button>`+(Y[e.type].equip?`<button data-equip="`+e.id+`">装备</button>`:``)+`</div>`).join(``)+(o.opened?_.length?``:`已清空`:`<span class="unknown">辨认中…</span>`)+`</div></section>`:``,b=p&&e.equipment[p];n.dataset.search=String(!!o);let x=u&&(_.find(e=>e.id===u)||(g==null?void 0:g.id)===u&&g);o!==h&&(m=o?`loot`:`bag`,h=o),m??(m=`bag`),n.dataset.tab=m;let S=`<nav class="pack-tabs">`+[[`gear`,`装备`],[`bag`,`携行`],...o?[[`loot`,`搜索`]]:[]].map(([e,t])=>`<button data-tab="`+e+`" aria-pressed="`+(m===e)+`">`+t+`</button>`).join(``)+`</nav>`;f_(n,`<header><b>`+(o?`现场搜索`:`随身背包`)+`</b>`+S+`<button data-action="close">关闭 ×</button></header><div class="pack-scroll">`+y+O_(e)+`<section class="pack-pair">`+[t.bag,t.safe].map(e=>`<div><h4>`+(e.secure?`安全箱`:`背包`)+` · `+e.w+`×`+e.h+`</h4>`+n_(e,e.secure?`safe`:`bag`,a)+`</div>`).join(``)+`</section>`+(b?`<div class="gear-compare"><b>`+Y[b.type].name+`</b><button data-remove="`+p+`">卸下装备</button></div>`:``)+(x?A_(e,x)+t_(x,[...t.bag.items,...t.safe.items].filter(e=>e.type===x.type).reduce((e,t)=>e+t.qty,0)):``)+`<footer>`+[`整理`,...g!=null&&g.type&&Y[g.type].equip?[`装备`]:[],...g!=null&&g.type&&Y[g.type].use===`heal`&&t.bag.items.includes(g)?[`选为医疗品`]:[],...g?[`详情`,`旋转`,`拆分`,`转移`,d===g.id?`确认丢弃`:`丢弃`]:[]].map(e=>`<button data-action="`+e+`">`+e+`</button>`).join(``)+`</footer></div><output class="raid-notice tier`+l+`" role="status">`+c+(f?`<div><button data-route="cancel">取消更换</button>`+(t.search?`<button data-route="container">放回容器</button>`:``)+`<button data-route="ground">确认放在脚边</button></div>`:``)+`</output>`)}function b(n){var r;let i=e.pack,a=(r=i.search)==null?void 0:r.contents.find(e=>e.id===n);if(!a)return;if(!i.take(n)){g(`背包没有足够的连续空格`);return}let o=Y[a.type];g(`已拾取 · `+nf[o.tier]+`　`+o.name,o.tier),t==null||t.tone(o.tier>=3?790:430,.09,`sine`,.04),o.tier>=3&&setTimeout(()=>t==null?void 0:t.tone(1030,.13,`sine`,.035),85)}function x(t,n){var r;let i=t.closest(`[data-grid]`);if(!i)return;let a=e.pack[i.dataset.grid],{g:s,i:c}=v();if(!c||c.id!==n)return;let l=Number((r=t.closest(`[data-cell]`))==null?void 0:r.dataset.cell);if(Number.isInteger(l))Cf(a,c,l%a.w,Math.floor(l/a.w),o)?(a!==s&&s.items.splice(s.items.indexOf(c),1),g(`已移动`)):g(a.secure&&!Y[c.type].secure?`此物品不能放入安全箱`:`此处空间不足或格子已占用`);else{let e=a.items.find(e=>{var n;return e.id===((n=t.closest(`[data-item]`))==null?void 0:n.dataset.item)});if(e&&e!==c&&e.type===c.type&&!!e.bound==!!c.bound&&!!e.found==!!c.found&&!!e.locked==!!c.locked){let t=Math.min(Y[c.type].stack-e.qty,c.qty);c.qty-=t,e.qty+=t,c.qty||s.items.splice(s.items.indexOf(c),1),g(t?`已合并物品`:`目标堆叠已满`)}else g(`只能合并相同物品`)}}return n.onclick=t=>{var r;let i=t.target.closest(`button`);if(!i)return;let s=e.pack,{i:c,g:l}=v();function h(t){let n=$p(e,t);f=n.decision?t:null,n.ok&&(a=null,u=null,p=null),g(n.text)}if(i.dataset.tab)m=i.dataset.tab,p=null,u=null;else if(i.dataset.route)i.dataset.route===`cancel`?(f=null,g(`已取消更换`)):f&&h({...f,route:i.dataset.route});else if(i.dataset.equip)h({id:i.dataset.equip});else if(i.dataset.remove)h({remove:i.dataset.remove});else if(i.dataset.worn)p=i.dataset.worn,u=null,f=null,a=null;else if(i.dataset.take)b(i.dataset.take);else if(i.dataset.info)u=u===i.dataset.info?null:i.dataset.info;else if(i.dataset.item){var _;a=i.dataset.item,p=null,f=null,o=!!((_=v().i)!=null&&_.rot),u=null,d=null}else if(i.hasAttribute(`data-cell`))x(i,a);else switch(i.dataset.action){case`close`:s.close();break;case`整理`:g(Of(s.bag)?`背包已整理`:`未找到更合适的布局`);break;case`装备`:h({id:c.id});break;case`选为医疗品`:s.medType=c.type,g(`快捷治疗已选 · `+Y[c.type].name);break;case`cancel-gear`:u=null,f=null;break;case`详情`:u=u===c.id?null:c.id;break;case`旋转`:o=!c.rot,g(Cf(l,c,c.x,c.y,o)?`已旋转`:`当前格无法旋转，请选择另一片空位`);break;case`拆分`:g(Df(l,c)?`已拆分堆叠`:`需要至少两件物品和一块空位`);break;case`转移`:g(Ef(l.items,l===s.bag?s.safe:s.bag,c.id)?`转移成功`:l===s.bag&&!Y[c.type].secure?`此物品禁止进入安全箱`:`目标没有连续空位`);break;case`丢弃`:d=c.id,g(`再次确认后，将留在当前位置`);break;case`确认丢弃`:s.drop(l,c),a=null,d=null,g(`已放在脚边`)}t.detail>0&&document.activeElement===i&&i.blur(),s.sync(),y(),(i.dataset.info||i.dataset.worn||i.dataset.action===`详情`)&&((r=n.querySelector(`.gear-compare,.item-detail`))==null||r.scrollIntoView({block:`nearest`}))},n.ondragstart=e=>{var t;let n=e.target.closest(`[data-item],[data-take]`);n&&(a=n.dataset.item||null,o=!!((t=v().i)!=null&&t.rot),e.dataTransfer.setData(`text/plain`,n.dataset.take||a))},n.ondragover=e=>e.preventDefault(),n.ondrop=t=>{var n;t.preventDefault();let r=t.dataTransfer.getData(`text/plain`);(n=e.pack.search)!=null&&n.contents.some(e=>e.id===r)&&t.target.closest(`[data-grid=bag]`)?b(r):x(t.target,r),e.pack.sync(),y()},y}var Q=e=>document.getElementById(e),M_=new cg,N_=0,$=new tm(e=>{Q(`feed`).textContent=e,N_=3,e.startsWith(`获得`)&&M_.tone(660,.18)}),P_=null,F_=!1;function I_(){F_||(F_=!0,requestAnimationFrame($_))}var L_=Q(`quality`);L_.onchange=()=>{var e;return P_==null||(e=P_.setQuality)==null?void 0:e.call(P_,L_.value)};var R_=Zd(),z_=sg({unproject:(e,t)=>P_==null?void 0:P_.unproject(e,t)},$,R_),B_=j_($,M_);$.onEquipmentChanged=()=>{z_.reset(),Q_()};var V_=`ready`,H_=performance.now(),U_=0;function W_(e){z_.reset(),z_.syncViewport(),e!==`playing`&&document.querySelector(`.mapbox`).classList.remove(`expanded`),Q(`overlay`).classList.toggle(`hidden`,e!==`paused`),e===`paused`?e===`paused`&&(Q(`headline`).innerHTML=`行动<span>暂停</span>`,Q(`sub`).textContent=`战场时间已冻结`,Q(`bodycopy`).textContent=`继续行动，或调整设备方向后返回战场。`,Q(`resume`).innerHTML=`继续行动 <span>↗</span>`):(e===`win`||e===`lose`)&&G_.finish().catch(e=>{document.querySelector(`#shelter`).hidden=!1,document.querySelector(`#shelter`).textContent=`结算保存失败，请保留此页面 · `+e.message})}var G_=E_($,e=>{var t;M_.init(),P_??(P_=ag(Q(`world`),Q(`map`))),L_.disabled=!P_.setQuality,(t=P_.setQuality)==null||t.call(P_,L_.value),I_(),$.start(void 0,e,void 0),P_.cam={x:$.player.x,y:$.player.y},H_=performance.now(),V_=`playing`,W_(`playing`)});Q(`resume`).onclick=()=>{$.mode=`playing`,H_=performance.now(),V_=`playing`,W_(`playing`)},Q(`landscape`).onclick=async()=>{let e=Q(`rotate-hint`);try{var t;document.documentElement.requestFullscreen&&!document.fullscreenElement&&await document.documentElement.requestFullscreen(),(t=screen.orientation)!=null&&t.lock&&await screen.orientation.lock(`landscape`)}catch{}e.textContent=matchMedia(`(orientation: portrait)`).matches?`请将手机横放，横屏布局会自动启用。`:``},Q(`pause`).onclick=()=>{$.mode===`playing`&&($.mode=`paused`,V_=`paused`,W_(`paused`))};var K_=document.querySelector(`.mapbox`);function q_(){$.mode===`playing`&&(K_.classList.toggle(`expanded`),K_.setAttribute(`aria-expanded`,String(K_.classList.contains(`expanded`))),P_==null||P_.minimap($))}K_.onclick=q_,K_.onkeydown=e=>{(e.key===`Enter`||e.key===` `)&&(e.stopPropagation(),e.preventDefault(),q_())};function J_(){return K_.classList.contains(`expanded`)?(q_(),!0):G_.back()?!0:$.pack.panel?($.pack.close(),!0):$.mode===`playing`?(Q(`pause`).click(),!0):$.mode===`paused`&&(Q(`resume`).click(),!0)}window.addEventListener(`keydown`,e=>{e.key===`Escape`&&J_()&&e.preventDefault()});var Y_=!1,X_=!1;function Z_(){if(X_||($.mode===`win`||$.mode===`lose`)&&Q(`shelter`).hidden)return;let e=G_.backAvailable()||$.mode===`playing`||$.mode===`paused`;if(e&&!Y_){var t;(t=history.state)!=null&&t.eqPanel||history.pushState({eqPanel:!0},``),Y_=!0}else if(!e&&Y_){var n;Y_=!1,(n=history.state)!=null&&n.eqPanel&&(X_=!0,history.back())}}window.addEventListener(`popstate`,()=>{X_?(X_=!1,Z_()):Y_&&(Y_=!1,J_(),Z_())});function Q_(){var e,t;let n=$.player,r=Math.ceil($.left);Q(`time`).textContent=String(Math.floor(r/60)).padStart(2,`0`)+`:`+String(r%60).padStart(2,`0`),Q(`weapon-name`).textContent=((e=Y[(t=$.equipment.weapon)==null?void 0:t.type])==null?void 0:e.name)||`未装备主武器`,Q(`hp`).textContent=Math.ceil(n.hp),Q(`hpbar`).style.width=n.hp+`%`,Q(`ammo`).innerHTML=n.ammo+` <em>/ `+n.reserve+`</em>`,Q(`reloadHint`).textContent=n.reload?`换弹中…`:`R 换弹 · Q 医疗 `+n.med,Q(`value`).textContent=`¥`+$.value.toLocaleString(),Q(`kills`).textContent=`击败 `+$.kills+` · 医疗 `+n.med;let i=E[D(n.x,n.y)];Q(`district`).textContent=n.layer===`platform`?`地下维修线`:i.name;let a=$.near();Q(`objective`).textContent=$.value?`前往撤离点，或继续搜集`:`搜集物资，安全撤离`,Q(`hint`).textContent=$.bossDead?`重装守卫已击败 · 返回撤离点`:(kp[i.name]||`北部货运港`)+(i.name===`北部货运港`?` · 可选挑战`:``);let o=$.pack.bag,s=o.items.reduce((e,t)=>e+Y[t.type].w*Y[t.type].h,0);Q(`bag-toggle`).textContent=`背包 `+s+`/`+o.w*o.h,Q(`interact`).textContent=a.action===`gate`?`解锁`:a.action===`box`?a.box.kind===`loose`?`拾取`:`搜索`:a.action===`exit`?`撤离`:a.action===`stairs`?n.layer===`platform`?`上楼`:`下楼`:`交互`,Q(`heal`).textContent=`治疗 `+n.med,Q(`reload`).textContent=n.reload?Math.ceil(100*(1-n.reload/$.stats[3]))+`%`:n.ammo===0?`空仓`:`换弹`,Q(`fire`).classList.toggle(`empty`,n.ammo===0);let c=matchMedia(`(pointer:coarse)`).matches?`点按交互`:`[E]`;Q(`prompt`).textContent=$.mode===`playing`?$.extract>0?`撤离中 `+Math.ceil($.extract)+` 秒`:a.action===`gate`?c+` 解锁 · `+Y[a.gate.box.key].name:a.action===`box`?c+` `+Up[a.box.kind][0]+(a.box.key?` · `+Y[a.box.key].name:``):a.action===`stairs`?c+` `+a.stair.name:a.exit?c+` 启动撤离 · 3秒`:``:``,Q(`prompt`).classList.toggle(`visible`,!!Q(`prompt`).textContent),P_==null||P_.minimap($)}window.addEventListener(`shelterview`,Z_);function $_(e){F_=!1;let t=Math.max(0,(e-H_)/1e3);$.mode===`playing`&&$.elapse(t);let n=Math.min(.25,t),i=Math.min(.05,n);H_=e;let a=$.shots,o=$.player.hp,s=z_(),c=Math.max(1,Math.ceil(n/.05));for(let e=0;e<c;e++)$.step(n/c,s,!1),s.pulseOnly&&$.shots>a&&(s.fire=!1);if(M_.ambience($.mode===`playing`?$.player.layer===`platform`?`platform`:r($.city,$.player)?`room`:`street`:`off`),$.shots>a&&M_.tone(...Gd[$.equipment.weapon.type].sound,.035),$.player.hp<o&&M_.tone(70,.14,`triangle`,.08),$.mode!==V_&&(V_=$.mode,W_(V_)),$.mode===`playing`||$.mode===`paused`){var l;P_.shake=R_.shake===`on`,(l=P_.measure)==null||l.call(P_,e),P_.draw($,i)}N_-=i,Q(`feed`).style.opacity=N_>0?`1`:`0`,G_.checkpoint(),B_(),Z_(),U_+=i,U_>.1&&($.mode===`playing`||$.mode===`paused`)&&(U_=0,Q_()),($.mode===`playing`||$.mode===`paused`)&&I_()}W_(`ready`),Q_(),window.gameSnapshot=()=>({mode:$.mode,player:{...$.player},value:$.value,kills:$.kills,left:$.left,bossDead:$.bossDead,renderer:document.documentElement.dataset.renderer,district:$.player.layer===`platform`?`地下维修线`:E[D($.player.x,$.player.y)].name});
//# sourceMappingURL=index-Cy30wEfp.js.map