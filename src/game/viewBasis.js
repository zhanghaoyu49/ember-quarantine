// Azimuth is measured from world +z towards +x. Canvas fallback shares this heading.
export const heading=Math.PI/4;
export function groundMotion(right,down,yaw=heading){
 const sin=Math.sin(yaw),cos=Math.cos(yaw);
 return {x:right*cos+down*sin,y:down*cos-right*sin};
}
