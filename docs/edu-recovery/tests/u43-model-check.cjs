const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const root=path.resolve(__dirname,'../../..'),ctx={window:{}};vm.createContext(ctx);
for(const f of ['app/cgi/renderer.js','app/batch/models.js','app/measurement/models.js','app/r28/pbr.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx);
const M=ctx.window.EDU_MEASURE_MODEL,P=ctx.window.EDU_R28_PBR;
let count=0;
for(const source of ['AC','DC'])for(const voltage of [6,12,18])for(const resistance of [12,24,48])for(const enabled of [false,true])for(const main of [false,true])for(const load1 of [false,true])for(const connection of ['correct','wrong']){
 const s={...M.initial('volt'),source,voltage,resistance,enabled,main,load1,connection},t=M.voltTopology(s),r=M.calc(s);
 const live=enabled&&main&&connection==='correct',U=live?voltage:0,I=live&&load1?voltage/resistance:0;
 assert.equal(r.live,live);assert.equal(r.U,U);assert(Math.abs(r.I-I)<1e-10);assert(Math.abs(r.P-U*I)<1e-9);
 assert.equal(r.reading,connection==='wrong'?null:live?U:enabled&&!main&&!load1?null:0);
 const edges=M.diagram(s);assert.deepEqual(edges,t.edges);const meter=edges.find(e=>e.type==='meter');
 assert.equal(meter.from,connection==='correct'?'T':'VP');assert.equal(meter.to,connection==='correct'?'R':'VN');assert.notEqual(meter.from,meter.to);
 const reachable=(a,b,skipLoad)=>{const found=new Set([a]);let n;do{n=found.size;for(const e of edges){if(e.type==='source'||e.type==='meter'||e.type==='switch'&&!e.closed||skipLoad&&e.type==='load')continue;if(found.has(e.from))found.add(e.to);if(found.has(e.to))found.add(e.from)}}while(found.size!==n);return found.has(b)};
 assert(!reachable('P','N',true),'direct short');assert.equal(reachable('P','N',false),main&&load1);assert(!reachable('T','R',true));if(connection==='wrong'){assert(!reachable('VP','T',false));assert(!reachable('VN','R',false))}
 const svg=M.voltSchematic(s);assert(svg.includes('data-from="'+meter.from+'" data-to="'+meter.to+'" data-type="meter"'));assert.equal((svg.match(/data-type="meter"/g)||[]).length,1);
 count++;
}
console.log(count+' topology/measurement/schematic states PASS');
const cases={dc_loaded:{},dc_open_load:{load1:false},ac_open_load:{source:'AC',load1:false},wrong:{connection:'wrong'}};
if(process.argv[2]){const dir=process.argv[2];fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(dir+'/vertex.glsl',P.vertex);fs.writeFileSync(dir+'/fragment.glsl',P.fragment);
 for(const [key,patch] of Object.entries(cases)){const s={...M.initial('volt'),enabled:true,...patch},g=M.geometry(s),data=P.pack(g,true);assert(data.length>10000);assert(data.every(Number.isFinite));assert.equal(g.normals.length,g.length/2);assert.equal(g.material.length,g.length/3);const v={...P.presets.iso,distance:7};fs.writeFileSync(dir+'/'+key+'.bin',Buffer.from(data.buffer));fs.writeFileSync(dir+'/'+key+'.json',JSON.stringify({axes:P.basis(v.yaw,v.pitch),distance:v.distance,count:data.length/15,target:.22}));fs.writeFileSync(dir+'/'+key+'.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 390">'+M.voltSchematic(s)+'</svg>');console.log(key+' mesh '+data.length/15+' vertices PASS')}
}
