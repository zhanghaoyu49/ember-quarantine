import * as T from 'three';
import {bridges,channel,riverY} from './geography.js';
// A single ribbon follows the banks. Project the twelve bridgehead lamps into the
// rippled surface; the opaque bridge deck above occludes the water naturally.
export function riverWater(){
 const vertices=[],uv=[],indices=[];
 for(const [i,[x,y]] of channel.entries()){
  for(const side of [-1,1]){vertices.push(x,.071,y+side*4.96);uv.push(x/252,(side+1)/2);}
  const k=i*2;if(i)indices.push(k-2,k-1,k,k,k-1,k+1);
 }
 const geometry=new T.BufferGeometry();geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
 geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geometry.setIndex(indices);
 const material=new T.ShaderMaterial({side:T.DoubleSide,depthWrite:true,uniforms:{
  time:{value:0},heads:{value:bridges.flatMap(b=>[-1,1].flatMap(s=>[-9,9].map(d=>new T.Vector2(b.x+s*b.width/2,riverY(b.x)+d))))}
 },vertexShader:'varying vec2 worldXZ; varying float bank;void main(){worldXZ=position.xz;bank=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec2 worldXZ;varying float bank;uniform float time;uniform vec2 heads[12];
 void main(){vec2 p=worldXZ;float w=sin(p.y*5.+p.x*.44+time*1.15)+.45*sin(p.y*8.1-p.x*1.3-time);
 float edge=smoothstep(0.,.16,min(bank,1.-bank));vec3 color=mix(vec3(.035,.07,.078),vec3(.041,.113,.133),edge);
 color+=vec3(.035,.055,.062)*smoothstep(.62,1.22,w);
 for(int j=0;j<12;j++){vec2 q=p-heads[j];float streak=exp(-abs(q.x+.32*w)*1.75-abs(q.y)*.29);color+=vec3(.53,.29,.106)*streak*(.3+.7*smoothstep(-.5,1.,w));}
 gl_FragColor=vec4(color,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});
 // Cut holes in the ribbon where the two-dimensional deck is painted.
 material.fragmentShader=material.fragmentShader.replace('vec2 p=worldXZ;', 'vec2 p=worldXZ;'+bridges.map(b=>'if(abs(p.x-'+b.x.toFixed(1)+')<'+(b.width/2).toFixed(2)+')discard;').join(''));
 const mesh=new T.Mesh(geometry,material);mesh.renderOrder=1;return mesh;
}
