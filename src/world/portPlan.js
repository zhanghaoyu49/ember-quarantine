// World metres, footprint centres. The maps and the movement index read these
// same records. Only the head beam bridges the six-metre inbound lane.
export const portSites=[
 ['booth',189.42,115,1.66,2.25],['scanner',198.05,115,.7,1.18],
 ['buffer',218.9,82.32,3.8,1.65],['buffer',242.85,82.32,4.12,1.65],
 ['reefer',238.7,81.67,1.94,1.11],['guard',225.64,84.9,.22,2.12],
 ['lathe',185.94,14.57,3.34,1.65],['toolBench',184.27,19.51,1.19,3.13],
 ['cable',190.64,14.94,1.51,1.82],['hoist',190.78,21.53,.92,.92],
 ['manifold',187.2,26.08,3.59,1.11],['scale',161.55,96.81,.89,1.12],
 ['points',242.3,63.42,1.68,.82],['stop',168.25,64.07,2.26,.17],
 ['fence',239.55,64.22,3.18,.17],['bulk',181.85,73,4.55,1.79],
 ['bulk',187.86,73,4.52,1.79],['officeDesk',245.92,55.95,2.35,.98]
];
export const pads={
 // world X,Z,width,depth and surface elevation
 lift:[197,8,48,28,.024],work:[183.14,13.08,13.86,10.92,.079],
 chill:[216,80.5,31,6.5,.091],stack:[178,71,19,4,.012],
 east:[227,64.6,24,5.5,.018],west:[167,64.6,11,2.8,.018],
 check:[190.62,112,6.76,5,.018],weight:[168,101.1,11,3.8,.022],
 office:[237,53.5,12,6.5,.089],secure:[179,91,10,6,.089]
};
