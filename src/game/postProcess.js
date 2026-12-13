import {VisionPass,visionShader,visionGrade} from './visionPass.js';
import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';

export const presets={
  high:{ratio:1.45,shadow:true,bloom:.11,radius:4.2,blur:.52,vignette:.055,saturation:1.015,exposure:1.31},
  medium:{ratio:1,shadow:false,bloom:.075,radius:3.5,blur:.24,vignette:.04,saturation:1.015,exposure:1.31},
  low:{ratio:.67,shadow:false,bloom:0,radius:0,blur:0,vignette:.025,saturation:1.015,exposure:1.31}
};
const vertex='varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}';
const fragment=`
uniform sampler2D sceneColor;
uniform vec2 pixel;
uniform float bloom,radius,blur,vignette,saturation;
varying vec2 q;
${visionShader}
void main(){
  float visibility=sightMask(q);
  vec3 src=texture2D(sceneColor,q).rgb;
  if(fogStyle==2&&visibility<.999&&visibility>.001){
    vec2 d=pixel*1.1;
    vec3 edge=(texture2D(sceneColor,q+d).rgb+texture2D(sceneColor,q-d).rgb+texture2D(sceneColor,q+vec2(d.x,-d.y)).rgb+texture2D(sceneColor,q+vec2(-d.x,d.y)).rgb)*.25;
    src=mix(src,edge,(1.-visibility)*.56);
  }
  #ifdef FAST_FOG
  vec3 c=src;
  #else
  vec3 glow=vec3(0.),soft=vec3(0.);
  float defocus=smoothstep(.23,.5,abs(q.y-.50))*blur;
  const int samples=TAPS;
  for(int i=0;i<samples;i++){
    float a=(float(i)+.5)*6.2831853/float(samples);
    vec2 axis=vec2(cos(a),sin(a))*pixel;
    vec3 nearTap=texture2D(sceneColor,q+axis*radius*.45).rgb;
    vec3 farTap=texture2D(sceneColor,q+axis*radius*1.4).rgb;
    glow+=(max(nearTap-.85,0.)*.6+max(farTap-.85,0.)*.4)/float(samples);
    if(defocus>.01)soft+=texture2D(sceneColor,q+axis*defocus).rgb/float(samples);
  }
  vec3 c=mix(src,soft,smoothstep(0.,.9,defocus)*.72)+glow*bloom;
  #endif
  float lum=dot(c,vec3(.2126,.7152,.0722));
  c=mix(vec3(lum),c,saturation);
  c*=1.-vignette*smoothstep(.24,.72,length(q-.5));
  gl_FragColor=vec4(max(c,0.),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  ${visionGrade}
}`;

export class PostProcess{
  constructor(renderer){
    this.renderer=renderer;
    const hdr=renderer.extensions.has('EXT_color_buffer_float');
    this.target=new THREE.WebGLRenderTarget(1,1,{type:hdr?THREE.HalfFloatType:THREE.UnsignedByteType});
    this.vision=new VisionPass();
    this.target.depthTexture=new THREE.DepthTexture(1,1,THREE.UnsignedIntType);
    this.vision.uniforms.depthMap.value=this.target.depthTexture;
    const uniforms={...this.vision.uniforms,sceneColor:{value:this.target.texture},pixel:{value:new THREE.Vector2()}};
    for(const key of ['bloom','radius','blur','vignette','saturation'])uniforms[key]={value:0};
    this.material=new THREE.ShaderMaterial({uniforms,vertexShader:vertex,fragmentShader:fragment,depthTest:false,depthWrite:false});
    this.quad=new FullScreenQuad(this.material);
  }
  configure(name,width,height){
    if(this.quality!==name){
      this.quality=name;this.material.defines=name==='low'?{FAST_FOG:1}:{TAPS:name==='medium'?4:6};
      this.material.needsUpdate=true;
    }
    const settings=presets[name],uniforms=this.material.uniforms;
    for(const key of ['bloom','radius','blur','vignette','saturation'])uniforms[key].value=settings[key];
    this.renderer.toneMappingExposure=settings.exposure;
    this.target.setSize(width,height);uniforms.pixel.value.set(1/width,1/height);
  }
  draw(scene,camera,game,time){
    const r=this.renderer;
    r.info.reset();
    this.vision.update(game.city,game.player,time,camera,(import.meta.env.DEV&&this.testStyle)||'B');
    r.setRenderTarget(this.target);r.render(scene,camera);
    r.setRenderTarget(null);this.quad.render(r);
  }
}
