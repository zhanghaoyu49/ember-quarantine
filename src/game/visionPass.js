import * as THREE from 'three';
import {SightRays,sight} from './playerVision.js';

export class VisionPass{
 constructor(){
  this.field=new SightRays();
  const texture=new THREE.DataTexture(this.field.depth,this.field.count,1,THREE.RedFormat);
  texture.minFilter=texture.magFilter=THREE.LinearFilter;texture.wrapS=THREE.RepeatWrapping;
  this.texture=texture;
  this.uniforms={rays:{value:texture},depthMap:{value:null},worldFromClip:{value:new THREE.Matrix4()},
   eye:{value:new THREE.Vector2()},rayOrigin:{value:new THREE.Vector2()},forward:{value:new THREE.Vector2()},fogStyle:{value:0}};
 }
 update(city,p,time,camera,style){
  const u=this.uniforms;
  if(this.field.update(city,p,time))this.texture.needsUpdate=true;
  u.worldFromClip.value.multiplyMatrices(camera.matrixWorld,camera.projectionMatrixInverse);
  u.eye.value.set(p.x,p.y);u.rayOrigin.value.set(this.field.x,this.field.y);u.forward.value.set(Math.cos(p.angle),Math.sin(p.angle));
  u.fogStyle.value=({B:1,C:2,omni:3})[style]||0;
 }
}

// Reconstruct visible surfaces from the same perspective depth buffer as the
// city pass. Angular samples encode wall distances; exact actor tests run on CPU.
export const visionShader=`
uniform sampler2D depthMap,rays;
uniform mat4 worldFromClip;
uniform vec2 eye,rayOrigin,forward;
uniform int fogStyle;
float sightMask(vec2 uv){
 float z=texture2D(depthMap,uv).r;
 vec4 h=worldFromClip*vec4(uv*2.-1.,z*2.-1.,1.);
 vec2 world=h.xz/h.w,d=world-eye,b=world-rayOrigin;
 float len=length(d),br=length(b);
 float u=atan(b.y,b.x)/6.2831853+.5/256.;
 float reach=texture2D(rays,vec2(u,.5)).r*${sight.range.toFixed(1)};
 float cone=smoothstep(${Math.cos(sight.halfAngle)},${Math.cos(sight.halfAngle-sight.softAngle)},dot(forward,d/max(len,.0001)));
 float nearSight=1.-smoothstep(${sight.near-.65},${sight.near.toFixed(1)},len);
 float wall=1.-smoothstep(reach-.58,reach+.14,br);
 float edge=1.-smoothstep(${sight.range-sight.softRange},${sight.range.toFixed(1)},len);
 return wall*edge*(fogStyle==3?1.:max(cone,nearSight));
}
`;
// Apply a perceptual grade after output conversion. The mask never emits light.
export const visionGrade=`
 vec3 rgb=gl_FragColor.rgb;
 float grey=dot(rgb,vec3(.2126,.7152,.0722));
 vec3 shade;
 if(fogStyle==0){
   shade=mix(vec3(grey),rgb,.26)*vec3(.78,.84,.90);
 }else if(fogStyle==2){
   shade=mix(vec3(grey),rgb,.60)*vec3(.79,.82,.85)+vec3(.011,.013,.016);
 }else{
   // Compress only the unseen range. No white rim, additional exposure or
   // light-shaped blur on the visible side of the boundary.
   shade=mix(vec3(grey),rgb,.53)*vec3(.69,.73,.77)+vec3(.016,.019,.023);
 }
 gl_FragColor.rgb=mix(shade,rgb,visibility);
`;
