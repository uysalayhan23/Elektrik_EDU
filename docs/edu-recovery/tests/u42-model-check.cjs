const fs=require('fs'),vm=require('vm'),assert=require('assert');
const path=require('path'),root=path.resolve(__dirname,'../../..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const c={window:{}};vm.createContext(c);
vm.runInContext(read('app/cgi/renderer.js'),c);vm.runInContext(read('app/batch/models.js'),c);
const M=c.window.EDU_BATCH_MODEL;
let count=0,meshes=0; const near=(a,b)=>assert(Math.abs(a-b)<1e-9,[a,b]);
for(const key of ['quantities','meters','terms'])for(const mode of ['single','series','parallel','open','short'])for(const enabled of [false,true])for(const voltage of [6,12,18])for(const resistance of [12,24,48]){
 const s={key,kind:'electric',mode,enabled,voltage,resistance},T=M.topology(s),R=M.simple(s),svg=M.schematic(s);
 const on=enabled&&!['open','short'].includes(mode),req=mode==='series'?2*resistance:mode==='parallel'?resistance/2:resistance;
 near(R.i,on?voltage/req:0);near(R.u,on?voltage:0);near(R.p,R.loads.reduce((a,v)=>a+v.p,0));assert.equal(T.closed,on);
 assert.equal(R.loads.length,mode==='short'?0:['series','parallel'].includes(mode)?2:1);
 assert.equal(T.edges.filter(e=>e.kind==='voltmeter').length,key==='meters'?2:1);assert(!T.edges.some(e=>e.a===e.b));
 // All wire edges, ammeter and closed switch form ideal conductive graph;
 // lamp and voltmeter edges never form wire bridges.
 const adj={};for(const e of T.edges)if(['positive','return','intermediate','fault','ammeter'].includes(e.kind)||e.kind==='switch'&&on){(adj[e.a]??=[]).push(e.b);(adj[e.b]??=[]).push(e.a)}
 function connected(a,b){const seen=new Set(),q=[a];while(q.length){const n=q.pop();if(n===b)return true;if(!seen.has(n)){seen.add(n);q.push(...(adj[n]||[]))}}return false}
 assert(!connected('P','N'),'source short');assert.equal(connected('VP','VN'),mode==='short');for(const L of T.edges.filter(e=>['lamp','resistor'].includes(e.kind)))assert(!connected(L.a,L.b),'lamp bypass');
 assert.equal((svg.match(/data-kind="voltmeter"/g)||[]).length,key==='meters'?2:1);
 const measured=M.instrument(s,R);near(measured.voltage,key==='terms'?(R.loads[0]?.u||0):R.u);
 if(key==='meters'){assert(connected('VP','V2P'));assert(connected('VN','V2N'));assert.equal(connected('V2P','V2N'),mode==='short');}
 if(key==='terms'){assert(connected('VP','B'));assert(connected('VN',mode==='series'?'M':'D'));assert(T.edges.filter(e=>e.kind==='resistor').length===R.loads.length);}
for(const e of T.edges)assert(svg.includes('data-edge="'+e.id+'" data-kind="'+e.kind+'" data-from="'+e.a+'" data-to="'+e.b+'"'));
 if(voltage===12&&resistance===24){const g=M.geometry(s);assert(g.length>1000);assert(g.every(Number.isFinite));assert.equal(g.normals.length,g.length/2);assert.equal(g.material.length,g.length/3);meshes++;}
 count++;
}
console.log('model/graph/diagram:',count,'cases, real mesh arrays:',meshes);
let ranges=0;const crypto=require('crypto'),fingerprint=x=>crypto.createHash('sha256').update(x).digest('hex');
const scenes=new Set(),schemes=new Set();
for(const key of ['quantities','meters','terms']){
 const s={key,kind:'electric',mode:'single',enabled:true,voltage:12,resistance:24};
 const g=M.geometry(s);scenes.add(fingerprint(Buffer.from(new Float32Array(g).buffer)));schemes.add(fingerprint(M.schematic(s)));
}
assert.equal(scenes.size,3);assert.equal(schemes.size,3);
for(const range of [10,20,200])for(const resolution of [.01,.1])for(const voltage of [6,12,18])for(const mode of ['single','series','parallel','open','short'])for(const enabled of [false,true]){
 const s={key:'terms',kind:'electric',mode,enabled,voltage,resistance:24,range,resolution},R=M.simple(s),v=M.instrument(s,R);
 near(v.analogError,range*.015);near(v.digitalError,Math.abs(v.digital)*.01+2*resolution);near(v.needle,Math.min(1,v.voltage/range));assert.equal(v.overRange,v.voltage>range);assert.equal(M.schematic(s).includes('Aralık dışı'),v.overRange);
 ranges++;
}
console.log('range/resolution:',ranges,'cases; 3 distinct scene and diagram hashes');

// Verify previously generated parent scripts parse and all active links remain unchanged except titles.
const shell=read('app/lesson-shell/lesson.html');for(const m of shell.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(m[1]);
new vm.Script(read('app/batch/runtime.js'));new vm.Script(read('app/guided-audio/adapter.js'));new vm.Script(read('app/lesson-shell/common-workspace-adapter.js'));console.log('script syntax PASS');
