// Approximate the projected floor with small texture triangles on the Canvas fallback.
export function floorTiles(ctx,image,project,x0,y0,x1,y1){
 const cell=6,src=cell*image.width/252;
 function tri(a,b,c,sx,sy,sign){
  ctx.save();ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.lineTo(...c);ctx.closePath();ctx.clip();
  ctx.transform((b[0]-a[0])/src*sign,(b[1]-a[1])/src*sign,(c[0]-a[0])/src*sign,(c[1]-a[1])/src*sign,a[0],a[1]);
  ctx.drawImage(image,-sx,-sy);ctx.restore();
 }
 for(let z=Math.floor(y0/cell)*cell;z<y1;z+=cell)for(let x=Math.floor(x0/cell)*cell;x<x1;x+=cell){
  const a=project(x,z),b=project(x+cell,z),c=project(x,z+cell),d=project(x+cell,z+cell),sx=x/cell*src,sy=z/cell*src;
  tri(a,b,c,sx,sy,1);tri(d,c,b,sx+src,sy+src,-1);
 }
}
