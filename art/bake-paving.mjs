import {createServer} from 'vite';
import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';

const server=await createServer({base:'/',server:{host:'127.0.0.1',port:4474,strictPort:true,hmr:false,watch:null}});
await server.listen();
const browser=await chromium.launch({executablePath:process.env.CHROME});
try{
 const page=await browser.newPage();
 await page.route('**/bake.html',r=>r.fulfill({contentType:'text/html',body:'<!doctype html>'}));
 await page.goto('http://127.0.0.1:4474/bake.html');
 const maps=await page.evaluate(async()=>{
  const {Game}=await import('/src/game/engine.js');
  const {bake}=await import('/art/paving.js');
  const game=new Game();game.start(806);
  return bake(game.city);
 });
 const bytes=maps.map(m=>Buffer.from(m.split(',')[1],'base64'));
 await writeFile('public/art/pbr/city.webp',bytes[0]);
 // Lossless RGB prevents chroma subsampling from contaminating the height channel.
 execFileSync('python',['-c',`import sys,io
from PIL import Image
Image.open(io.BytesIO(sys.stdin.buffer.read())).convert('RGB').save('public/art/pbr/city-hrm.webp',lossless=True)`],{input:bytes[1]});
}finally{await browser.close();await server.close();}
