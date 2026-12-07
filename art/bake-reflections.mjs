import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const b=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 const page=await b.newPage();await page.goto(process.env.QA_URL);await page.locator('#start').click();await page.waitForFunction(()=>raidQA.render?.player);
 const faces=await page.evaluate(async()=>{
  const {CubeCamera,WebGLCubeRenderTarget,Vector3}=await import('/node_modules/three/build/three.module.js');
  const r=raidQA.render,target=new WebGLCubeRenderTarget(64),camera=new CubeCamera(.3,54,target);
  camera.position.set(8,.55,240);camera.update(r.renderer,r.scene);
  const data=new Uint8Array(64*64*4),out=[];
  for(let face=0;face<6;face++){
   r.renderer.readRenderTargetPixels(target,0,0,64,64,data,face);
   const canvas=document.createElement('canvas');canvas.width=canvas.height=64;const ctx=canvas.getContext('2d'),image=ctx.createImageData(64,64);
   for(let i=0;i<data.length;i++)image.data[i]=i%4===3?255:255*Math.pow(data[i]/255,1/2.2);
   ctx.putImageData(image,0,0);out.push(canvas.toDataURL('image/jpeg',.9).split(',')[1]);
  }target.dispose();return out;
 });await mkdir('public/art/reflections',{recursive:true});
 for(const [i,data] of faces.entries())await writeFile('public/art/reflections/'+i+'.jpg',Buffer.from(data,'base64'));
}finally{await b.close();}
