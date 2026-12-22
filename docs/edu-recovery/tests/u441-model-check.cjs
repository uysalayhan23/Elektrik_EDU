const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const root=path.resolve(__dirname,'../../..'),ctx={window:{}};vm.createContext(ctx);
for(const f of ['app/cgi/renderer.js','app/batch/models.js','app/measurement/models.js','app/r28/pbr.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx);
const M=ctx.window.EDU_MEASURE_MODEL,P=ctx.window.EDU_R28_PBR,units=['kA','A','mA','µA'],factors=[1000,1,.001,.000001];
const eq=(a,b)=>assert(Math.abs(a-b)<=1e-9*Math.max(1,Math.abs(b)),a+' != '+b);
let checks=0;
// 576 circuit states, each with four display units; physically identical to the 4.4 series ammeter graph.
for(const source of ['AC','DC'])for(const voltage of [6,12,18])for(const resistance of [12,24,48])for(const enabled of [false,true])for(const main of [false,true])for(const load1 of [false,true])for(const load2 of [false,true])for(const connection of ['correct','wrong']){
 const s={...M.initial('units'),source,voltage,resistance,enabled,main,load1,load2,connection};
 const amp={...s,key:'amp'},a=M.calc(amp),t=M.ampTopology(amp),snapshot=M.snapshot(s);
 for(const [i,u] of units.entries()){
  const test={...s,displayUnit:u},r=M.calc(test),p=M.currentPresentation(test,r),diagram=M.diagram(test);
  assert.deepEqual(r,a);assert.deepEqual(diagram,t.edges);assert.deepEqual(M.snapshot(test),snapshot);assert.deepEqual(M.validSnapshot(snapshot,'units'),snapshot);
  assert.equal(p.unit,u);assert.equal(p.values.length,4);
  if(connection==='wrong'){assert.equal(p.value,null);assert.equal(p.lcd,'--');assert.equal(p.equality,'Ölçüm yok')}
  else{eq(p.value,r.I/factors[i]);eq(Number(p.lcd)*factors[i],r.I);p.values.forEach((v,j)=>eq(v.value*factors[j],r.I))}
  const svg=M.ampSchematic(test);assert(svg.includes(p.text+' '+u));assert(svg.includes(p.equality));
  for(const e of diagram)assert(svg.includes('data-from="'+e.from+'" data-to="'+e.to+'" data-type="'+e.type+'" data-current="'+e.current+'"'));
  // Removing the meter or both loads must eliminate the source-to-return path.
  const route=removed=>{const seen=new Set(['P']);let n;do{n=seen.size;for(const e of diagram){if(e.type==='source'||removed.includes(e.type)||!e.closed)continue;if(seen.has(e.from))seen.add(e.to);if(seen.has(e.to))seen.add(e.from)}}while(n!==seen.size);return seen.has('N')};
  assert(!route(['load']));assert(!route(['meter']));assert.equal(route([]),connection==='correct'&&main&&(load1||load2));checks++;
 }
}
for(const [x,f,t,y] of [[3.5,'kA','A',3500],[750,'mA','A',.75],[2.4,'A','mA',2400],[320,'µA','mA',.32],[320,'µA','A',.00032],[.5,'A','µA',500000],[0,'A','kA',0],[-2,'mA','µA',-2000]]){
 eq(M.convert(x,f,t),y);eq(M.convert(y,t,f),x);
}
for(const x of ['','1.000,5','1,000.5','0x10','Infinity','NaN'])assert.equal(M.parseDecimal(x),null);
assert.equal(M.parseDecimal('0,5'),.5);assert.equal(M.parseDecimal('0.5'),.5);assert.equal(M.convert(1,'A','V'),null);
console.log(checks+' display/graph/measurement/snapshot states PASS; 8 forward and inverse conversion examples, decimal validity PASS');
const cases={units_A:{displayUnit:'A'},units_mA:{displayUnit:'mA'},units_uA:{displayUnit:'µA'},units_kA:{displayUnit:'kA'},units_two:{displayUnit:'mA',load2:true},units_open:{displayUnit:'µA',load1:false},units_wrong:{displayUnit:'mA',connection:'wrong'}};
const meshes=[];
const dir=process.argv[2];if(dir){fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(dir+'/vertex.glsl',P.vertex);fs.writeFileSync(dir+'/fragment.glsl',P.fragment)}
for(const [name,patch] of Object.entries(cases)){
 const s={...M.initial('units'),enabled:true,...patch},g=M.geometry(s),data=P.pack(g,true);assert(data.length>10000&&data.every(Number.isFinite));const hash=require('crypto').createHash('sha256').update(Buffer.from(data.buffer,data.byteOffset,data.byteLength)).digest('hex');meshes.push(hash);
 if(dir){fs.writeFileSync(dir+'/'+name+'.bin',Buffer.from(data.buffer,data.byteOffset,data.byteLength));fs.writeFileSync(dir+'/'+name+'.json',JSON.stringify({axes:P.basis(P.presets.iso.yaw,P.presets.iso.pitch),distance:8.2,count:data.length/15,target:.22}));fs.writeFileSync(dir+'/'+name+'.svg','<svg xmlns="http://www.w3.org/2000/svg" width="720" height="390" viewBox="0 0 720 390">'+M.ampSchematic(s)+'</svg>')}
}
assert.equal(new Set(meshes).size,meshes.length);console.log('7 distinct actual mesh buffers PASS');
