const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path'),crypto=require('crypto');
const root=path.resolve(__dirname,'../../..'),ctx={window:{}};vm.createContext(ctx);
for(const f of ['app/cgi/renderer.js','app/batch/models.js','app/measurement/models.js','app/r28/pbr.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx);
const M=ctx.window.EDU_MEASURE_MODEL,P=ctx.window.EDU_R28_PBR;
let n=0;
for(const source of ['DC','AC'])for(const frequency of [20,50,60,100,400])for(const voltage of [6,12,18])for(const resistance of [12,24,48])for(const enabled of [false,true])for(const main of [false,true])for(const load1 of [false,true])for(const connection of ['correct','wrong']){
 const s={...M.initial('freq'),source,frequency,voltage,resistance,enabled,main,load1,connection},t=M.freqTopology(s),r=M.calc(s),w=M.freqWave(s),E=M.diagram(s);
 const live=enabled&&main&&connection==='correct',I=live&&load1?voltage/resistance:0,reading=live&&source==='AC'?frequency:null;
 assert.equal(t.live,live);assert.equal(r.U,live?voltage:0);assert.equal(r.I,I);assert(Math.abs(r.P-I*I*resistance)<1e-9);assert.equal(r.lampOn,I>0);assert.equal(r.reading,reading);assert.equal(r.period,reading===null?null:1/frequency);
 assert.equal(w.duration,.1);assert.equal(w.points.length,481);assert.equal(w.kind,!live?'none':source==='DC'?'dc':'ac');assert.equal(w.cycles,reading===null?null:frequency*.1);
 for(const p of w.points)assert(Math.abs(p.value-(reading!==null?Math.sin(2*Math.PI*frequency*p.time):live?1:0))<1e-10);
 const meter=E.find(x=>x.type==='meter');assert.equal(meter.current,0);assert.equal(meter.from,connection==='correct'?'T':'FP');assert.equal(meter.to,connection==='correct'?'R':'FN');assert.notEqual(meter.from,meter.to);
 assert.deepEqual(E,t.edges);assert.equal(E.filter(x=>x.type==='lamp').length,1);
 const reachable=(from,to,omit)=>{const seen=new Set([from]);let prev;do{prev=seen.size;for(const e of E){if(e.type==='source'||e.type==='meter'||omit.includes(e.type)||omit.includes(e.label)||!e.closed)continue;if(seen.has(e.from))seen.add(e.to);if(seen.has(e.to))seen.add(e.from)}}while(prev!==seen.size);return seen.has(to)};
 assert(!reachable('P','N',['lamp']));assert(!reachable('P','N',['S1']));assert(!reachable('P','N',['S2']));assert.equal(reachable('P','N',[]),main&&load1);
 assert.equal(reachable('P','T',[]),main);assert(reachable('R','N',[]));if(connection==='wrong'){assert(!reachable('T','FP',[]));assert(!reachable('R','FN',[]))}
 const svg=M.freqSchematic(s);for(const e of E)assert(svg.includes('data-from="'+e.from+'" data-to="'+e.to+'" data-type="'+e.type+'" data-current="'+e.current+'"'));assert(svg.includes('100 ms'));
 assert.equal(svg.includes('data-wave-kind="ac"'),reading!==null);assert.equal(svg.includes('data-wave-kind="dc"'),live&&source==='DC');
 assert.deepEqual(M.validSnapshot(M.snapshot(s),'freq'),M.snapshot(s));n++;
}
console.log(n+' frequency/topology/measurement/period/wave/snapshot states PASS');
for(const [v,a,b,expected] of [[20,'MHz','Hz',20000000],[86,'Hz','kHz',.086],[4500,'kHz','MHz',4.5],[.025,'GHz','kHz',25000]]){assert.equal(M.convert(v,a,b),expected);assert(Math.abs(M.convert(expected,b,a)-v)<1e-9)}
console.log('4 book conversions and inverse checks PASS');
const samples={freq_50:{frequency:50},freq_100:{frequency:100},freq_400:{frequency:400},freq_load_open:{frequency:50,load1:false},freq_main_open:{main:false},freq_dc:{source:'DC'},freq_wrong:{connection:'wrong'}};
const dir=process.argv[2];if(dir){fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(dir+'/vertex.glsl',P.vertex);fs.writeFileSync(dir+'/fragment.glsl',P.fragment)}
const hashes=[];
for(const [name,patch] of Object.entries(samples)){const s={...M.initial('freq'),enabled:true,...patch},g=M.geometry(s),data=P.pack(g,true);assert(data.length>10000&&data.every(Number.isFinite));assert.equal(g.normals.length,g.length/2);assert.equal(g.material.length,g.length/3);hashes.push(crypto.createHash('sha256').update(Buffer.from(data.buffer,data.byteOffset,data.byteLength)).digest('hex'));if(dir){fs.writeFileSync(dir+'/'+name+'.bin',Buffer.from(data.buffer,data.byteOffset,data.byteLength));fs.writeFileSync(dir+'/'+name+'.json',JSON.stringify({axes:P.basis(P.presets.iso.yaw,P.presets.iso.pitch),distance:8.2,count:data.length/15,target:.22}));fs.writeFileSync(dir+'/'+name+'.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 390">'+M.freqSchematic(s)+'</svg>')}}
assert.equal(new Set(hashes).size,hashes.length);console.log('7 distinct actual mesh buffers PASS');
