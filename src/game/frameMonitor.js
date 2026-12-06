function summary(rows){
 if(!rows.length)return null;
 const sorted=[...rows].sort((a,b)=>a-b);
 return {n:rows.length,mean:rows.reduce((s,v)=>s+v,0)/rows.length,p95:sorted[Math.ceil(rows.length*.95)-1],p99:sorted[Math.ceil(rows.length*.99)-1]};
}
export class FrameMonitor{
 constructor(){this.rows={frame:[],logic:[],submit:[],stream:[]};}
 add(key,ms){const r=this.rows[key];if(r.length===240)r.shift();r.push(ms);}
 summary(){return Object.fromEntries(Object.entries(this.rows).map(([k,v])=>[k,summary(v)]));}
}
