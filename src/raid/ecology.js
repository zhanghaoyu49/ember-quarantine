// Regional additions supplement each container's own stock. Keys are consumed
// only on the first successful unlock; subsequent visits share the same box.
export const districts={
 south:{name:'南侧检查站',pool:['round','wrap','cap','bolt','kit']},
 market:{name:'霓虹商业街',pool:['tea','film','watch','jade','key','cell','radio','soap']},
 metro:{name:'中央地铁站',pool:['chip','board','drive','card','relay','lens','map']},
 freight:{name:'北部货运区',pool:['gear','alloy','motor','shell','kiln','orbit','coin','coil']}
};
export const placements=[
 ['south','tools'],['south','military'],['south','medical'],['market','locker'],['market','terminal'],
 ['market','locker'],['metro','terminal'],['metro','tools'],['metro','military'],['metro','terminal'],
 ['freight','military'],['freight','tools'],['freight','vault','key'],['freight','military'],
 ['market','locker'],['market','tools'],['metro','terminal'],['market','locker'],['metro','vault','card'],
 ['metro','terminal'],['south','military'],['south','medical'],['south','tools'],['metro','locker'],['market','medical'],
 ['market','medical'],['market','locker'],['south','medical'],['south','loose'],['metro','loose']
];
