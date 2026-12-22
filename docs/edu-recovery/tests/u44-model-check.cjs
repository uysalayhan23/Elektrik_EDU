const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const root=path.resolve(__dirname,'../../..'),ctx={window:{}};vm.createContext(ctx);
for(const f of ['app/cgi/renderer.js','app/batch/models.js','app/measurement/models.js','app/r28/pbr.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx);
const M=ctx.window.EDU_MEASURE_MODEL,P=ctx.window.EDU_R28_PBR;
let count=0;
for(const source of ['AC','DC'])for(const voltage of [6,12,18])for(const resistance of [12,24,48])for(const enabled of [false,true])for(const main of [false,true])for(const load1 of [false,true])for(const load2 of [false,true])for(const connection of ['correct','wrong']){
 const s={...M.initial('amp'),source,voltage,resistance,enabled,main,load1,load2,connection},t=M.ampTopology(s),r=M.calc(s),live=enabled&&main&&connection==='correct',U=live?voltage:0,I1=live&&load1?voltage/resistance:0,I2=live&&load2?voltage/resistance:0;
 assert.equal(r.live,live);assert.equal(r.U,U);assert(Math.abs(r.I-I1-I2)<1e-10);assert(Math.abs(r.P-U*(I1+I2))<1e-9);assert.equal(r.branchCurrents[0],I1);assert.equal(r.branchCurrents[1],I2);assert.equal(r.reading,connection==='wrong'?null:I1+I2);
 const E=M.diagram(s);assert.deepEqual(E,t.edges);const meter=E.find(e=>e.type==='meter');assert.equal(meter.from,connection==='correct'?'A':'AM');assert.equal(meter.to,connection==='correct'?'T':'BM');assert.equal(meter.current,I1+I2);
 const route=(a,b,remove=[])=>{const seen=new Set([a]);let n;do{n=seen.size;for(const e of E){if(e.type==='source'||remove.includes(e.type)||remove.includes(e.label)||e.type==='switch'&&!e.closed||e.type==='meter'&&!e.closed)continue;if(seen.has(e.from))seen.add(e.to);if(seen.has(e.to))seen.add(e.from)}}while(seen.size!==n);return seen.has(b)};
 assert(!route('P','N',['load']),'no direct bridge');assert(!route('P','N',['meter']),'no bypass of A');assert.equal(route('P','N'),connection==='correct'&&main&&(load1||load2));assert.equal(route('P','N',['R2']),connection==='correct'&&main&&load1);assert.equal(route('P','N',['R1']),connection==='correct'&&main&&load2);
 const sum=(n)=>E.filter(e=>e.type!=='source').reduce((v,e)=>v+(e.from===n?e.current:0)-(e.to===n?e.current:0),0);for(const n of ['A','T','B','D','E','R','C','AM','BM'])assert(Math.abs(sum(n))<1e-10);
 const svg=M.ampSchematic(s);assert.equal((svg.match(/data-type="meter"/g)||[]).length,1);for(const e of E)assert(svg.includes('data-from="'+e.from+'" data-to="'+e.to+'" data-type="'+e.type+'" data-current="'+e.current+'"'));
 if(connection==='wrong'){assert(svg.includes('Devreden ayrıldı'));assert(svg.includes('Ana hat açık'))}
 assert.deepEqual(M.validSnapshot(M.snapshot(s),'amp'),M.snapshot(s));count++;
}
console.log(count+' circuit/graph/KCL/measurement/schematic/snapshot states PASS');
const cases={amp_dc_both:{load2:true},amp_dc_single:{load2:false},amp_ac_single:{source:'AC',load1:false,load2:true},amp_open:{load1:false,load2:false},amp_wrong:{connection:'wrong',load2:true}};
if(process.argv[2]){const dir=process.argv[2];fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(dir+'/vertex.glsl',P.vertex);fs.writeFileSync(dir+'/fragment.glsl',P.fragment);
 for(const [key,patch] of Object.entries(cases)){const s={...M.initial('amp'),enabled:true,...patch},g=M.geometry(s),data=P.pack(g,true);assert(data.length>10000);assert(data.every(Number.isFinite));assert.equal(g.normals.length,g.length/2);assert.equal(g.material.length,g.length/3);const v={...P.presets.iso,distance:8.2};fs.writeFileSync(dir+'/'+key+'.bin',Buffer.from(data.buffer));fs.writeFileSync(dir+'/'+key+'.json',JSON.stringify({axes:P.basis(v.yaw,v.pitch),distance:v.distance,count:data.length/15,target:.22}));fs.writeFileSync(dir+'/'+key+'.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 390">'+M.ampSchematic(s)+'</svg>');console.log(key+' mesh '+data.length/15+' vertices PASS')}
}
