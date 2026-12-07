// Counter and canopy mounts follow the same point as the collision footprint.
export const stalls={
 lantern:[94.5,171.5],tea:[108.5,168],scale:[110.5,165],cloth:[111,168],
 provisions:[120.5,176.5],repair:[117.5,176],news:[97,175]
};
export function stallMount(name,height,dz=0){
 const [x,z]=stalls[name];return [x,height,z+dz];
}
