import {regions} from '../world/districts.js';
export const COVER_SIZES={car:[1.45,2.9],truck:[1.9,4.5],container:[2.15,3.7],barrier:[1.4,.45],bus:[2.15,6.4],sandbags:[2.1,.75],marketstall:[1.8,1.35],kiosk:[1.4,1.4],watchtower:[1.5,1.5],fountain:[2.5,2.5],rubble:[1.5,1.1],crane:[2.5,2.5]};
export const DISTRICT_INFO=Object.fromEntries(Object.values(regions).map(d=>[d.name,d.risk+'风险 · '+d.names.slice(0,2).join(' / ')]));
