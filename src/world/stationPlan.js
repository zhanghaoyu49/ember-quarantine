// All dimensions in metres. Yard and concourse footprints use centres.
// A cutaway always removes the span above these posts, never the posts.
export const plaza=[
 ['busStop',101.6,76.55,4.4,.72],['mapBoard',113.4,72.75,2.62,.42],
 ['island',130.4,78.2,5.6,1.14],['taxi',129.6,82,4.18,.71],
 ['clock',124.6,72.6,.88,.88],['island',113.14,77.2,3.36,1.13],
 ['power',120,15.66,4.45,1.29]
];
export function stationFixtures(add){
 // Gate lanes flank an unobstructed 4 m rescue passage from the south door.
 for(const x of [14,15.95,17.9,19.85,25.15,27.1,29.05])add('turnstile',x,19.4);
 // Retain the old east reader against the luggage lane so the terminal and guard resolve to their original positions.
 add('turnstile',36,20.16);
 for(const x of [3.6,6.4,9.2])add('ticket',x,21.72);
 add('queue',4.36,24.09);add('queue',8.52,24.09);
 add('counter',11.95,20.5,'help');add('counter',36.6,24.66,'luggage');
 for(const x of [11.9,33.1])for(const z of [6.2,16.5,24.8])add('pier',x,z);
 for(const [x,z] of [[5.1,9],[8.38,9],[5.1,12.2],[8.38,12.2],[27.6,6.7],[30.78,6.7],[27.6,9.9],[38.7,8.4]])add('seatBank',x,z);
 add('locker',41.6,1.48);add('locker',42.65,1.48);
 add('counter',36.25,2.15,'dispatch');add('counter',3.16,1.6,'office');
}
