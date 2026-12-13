import {portSites} from './portPlan.js';
import {plaza} from './stationPlan.js';
import {stairRails} from './transit.js';
// New paired footprints also feed the atlas, navigation and yard art.
export const districtSites=[
 ['planter',39,26,4.4,1.6],['seats',46,25,3.4,.84],['planter',51,33,3.8,1.45],
 ['screening',30,73,4.6,1.2],['clinicalBins',64,86,2.24,.87],
 ['fence',5,34,3.6,.25],['fence',11.45,34,3.14,.25],
 ['cycle',188.45,161,2.35,.85],['laundry',198,161,3.2,.55],
 ['fruit',231.65,193.8,2.62,2.16],['seats',238.35,190.45,2.32,.77],
 ['refuse',203.45,192.48,2.23,.9],['cycle',214,196,1.96,.72],
 ['steps',170,236.83,3.65,1.6],['gardenWall',202,249.74,4.78,.36]
];
export const yardKits=[
 ...districtSites,...portSites,...plaza,...stairRails,
 ['generator',21,232,2.35,1.25],['wash',31,231,1.35,1.5],
 ['garden',189,169,3.1,1.55],['garden',198,168,2.6,1.35],['bench',194,166,2.5,.77],
 ['forklift',205,57,1.48,2.7],['workbench',215,31,2.15,1.05],
 ['stone',28.5,130,1.2,2.1],['stone',33.5,139,1.2,2.1]
];

export const lowSites=new Set(['cycle','planter','seats']);
