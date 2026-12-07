import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';

export const presets={
  high:{ratio:1.45,shadow:true,bloom:.22,radius:4.6,blur:1.25,vignette:.11,saturation:1.04,exposure:1.28},
  medium:{ratio:1,shadow:false,bloom:.14,radius:3.5,blur:.65,vignette:.09,saturation:1.03,exposure:1.28},
  low:{ratio:.67,shadow:false,bloom:.13,radius:2.8,blur:0,vignette:.09,saturation:1.08,exposure:1.28}
};
const vertex='varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}';
const fragment=`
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
  c*=mix(vec3(.97,.99,1.035),vec3(1.045,1.01,.975),smoothstep(.08,.95,lum));
  c*=1.-vignette*smoothstep(.24,.72,length(q-.5));
  gl_FragColor=vec4(max(c,0.),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export class PostProcess{
  constructor(renderer){
    this.renderer=renderer;
    const hdr=renderer.extensions.has('EXT_color_buffer_float');
    this.target=new THREE.WebGLRenderTarget(1,1,{type:hdr?THREE.HalfFloatType:THREE.UnsignedByteType});
    const uniforms={sceneColor:{value:this.target.texture},pixel:{value:new THREE.Vector2()}};
    for(const key of ['bloom','radius','blur','vignette','saturation'])uniforms[key]={value:0};
    this.material=new THREE.ShaderMaterial({uniforms,vertexShader:vertex,fragmentShader:fragment,depthTest:false,depthWrite:false});
    this.quad=new FullScreenQuad(this.material);
  }
  configure(name,width,height){
    this.direct=name==='low';
    const settings=presets[name],uniforms=this.material.uniforms;
    for(const key of ['bloom','radius','blur','vignette','saturation'])uniforms[key].value=settings[key];
    this.renderer.toneMappingExposure=settings.exposure;
    this.target.setSize(width,height);uniforms.pixel.value.set(1/width,1/height);
  }
  draw(scene,camera){
    const r=this.renderer;
    r.info.reset();
    if(this.direct){r.setRenderTarget(null);r.render(scene,camera);return;}
    r.setRenderTarget(this.target);r.render(scene,camera);
    r.setRenderTarget(null);this.quad.render(r);
  }
}
