// Replacement costs and construction deliberately have separate curves.
export const trade={standard:1.5,weapon:1.68,round:2,medical:[0,1.5,1.18,1.05]};
export const buildCosts={
 store:[[150,{bolt:1}],[3200,{alloy:3,gear:2,cloth:3}]],
 shop:[[1250,{wire:2,spring:2}],[4750,{motor:2,board:3,gear:2}]],
 med:[[690,{soap:2,cloth:2}],[2850,{filter:3,relay:2,water:2}]],
 intel:[[890,{cell:3,wire:2}],[3400,{chip:2,drive:1,relay:2}]],
 security:[[1150,{bolt:3,wire:2}],[4200,{bearing:3,coil:3,alloy:2}]]
};
export const yields={
 south:{fill:.64,regional:.29},homes:{fill:.72,regional:.45},market:{fill:.70,regional:.42},
 medical:{fill:.80,regional:.52},metro:{fill:.79,regional:.53},freight:{fill:.77,regional:.47}
};
export const salvage={scout:.215,guard:.32,boss:.62};
export const recoveredCoreRate=.36;
export const service={repairFraction:.58,wearPerShot:.00035,wearPerDamage:.0014,minCondition:.35};
// Suppliers can reproduce construction samples previously brought out alive.
export const sampleSupplies=['bolt','wire','spring','bearing','gear','motor','filter','alloy','cell','relay','board','chip','drive','coil','cloth','soap','water'];
