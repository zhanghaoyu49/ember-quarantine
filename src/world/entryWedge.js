import {BoxGeometry} from 'three';

// A walkable apron, high edge facing the door (-Z). Reuse Batch box attributes.
const box=new BoxGeometry();
export const entryWedge=box.toNonIndexed();
box.dispose();
const p=entryWedge.attributes.position;
for(let i=0;i<p.count;i++){
 if(p.getZ(i)>0&&p.getY(i)>0)p.setY(i,-.46);
}
entryWedge.computeVertexNormals();
