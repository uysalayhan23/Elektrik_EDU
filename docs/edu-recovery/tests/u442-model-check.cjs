const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const root=path.resolve(__dirname,'../../..'),ctx={window:{}};vm.createContext(ctx);
for(const f of ['app/cgi/renderer.js','app/batch/models.js','app/measurement/models.js','app/r28/pbr.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx);
const M=ctx.window.EDU_MEASURE_MODEL,P=ctx.window.EDU_R28_PBR;
let n=0;
for(const source of ['DC','AC'])for(const sensor of ['hall','ct'])for(const voltage of [6,12,18])for(const resistance of [12,24,48])for(const enabled of [false,true])for(const main of [false,true])for(const load1 of [false,true])for(const connection of ['correct','wrong']){
 const base={...M.initial('clamp'),source,sensor,voltage,resistance,enabled,main,load1,connection},live=enabled&&main&&connection==='correct',I=live&&load1?voltage/resistance:0,compatible=sensor==='hall'||source==='AC';
 const single=M.clampTopology({...base,clamp:'single'}),both=M.clampTopology({...base,clamp:'both'});
 assert.deepEqual(single.edges,both.edges); // moving the jaws never moves, breaks or adds conductors
 for(const mode of ['single','both']){
  const s={...base,clamp:mode},t=M.clampTopology(s),r=M.calc(s),E=M.diagram(s);
  assert.equal(r.I,I);assert.equal(r.U,live?voltage:0);assert(Math.abs(r.P-I*I*resistance)<1e-9);assert.equal(r.reading,compatible?(mode==='both'?0:I):null);assert.equal(r.clampNet,mode==='both'?0:I);assert.equal(r.compatible,compatible);assert.equal(r.clampCount,mode==='both'?2:1);assert.deepEqual(E,t.edges);assert.equal(E.filter(e=>e.type==='meter').length,0);
  // The geometry/sensing test uses the actual 3D coordinates passed to the wire renderer.
  for(const edge of E.filter(e=>e.from==='F'||e.from==='R')){const p=edge.points[0],q=edge.points[1],f=(t.aperture.x-p[0])/(q[0]-p[0]),z=p[2]+f*(q[2]-p[2]),y=p[1]+f*(q[1]-p[1]),d=Math.hypot(z-t.aperture.z,y-t.aperture.y);
    if(mode==='both'||edge.from==='F')assert(d+t.aperture.wireRadius<t.aperture.innerRadius);
    else assert(d-t.aperture.wireRadius>t.aperture.centerRadius+t.aperture.tubeRadius);
  }
  assert.equal(t.crossings[0].from,'F');assert.equal(t.crossings[0].signed,I);if(mode==='both'){assert.equal(t.crossings[1].from,'R');assert(t.crossings[1].signed===-I)}
  const route=removed=>{const seen=new Set(['P']);let old;do{old=seen.size;for(const e of E){if(e.type==='source'||removed.includes(e.type)||removed.includes(e.label)||!e.closed)continue;if(seen.has(e.from))seen.add(e.to);if(seen.has(e.to))seen.add(e.from)}}while(old!==seen.size);return seen.has('N')};
  assert(!route(['load']));assert(!route(['S1']));assert(!route(['S2']));assert.equal(route([]),main&&load1);
  for(const id of Object.keys(t.nodes)){const net=E.reduce((v,e)=>v+(e.from===id?e.current:0)-(e.to===id?e.current:0),0);assert.equal(net,0)}
  const svg=M.clampSchematic(s);assert(svg.includes('data-sense-count="'+t.crossings.length+'"'));assert(svg.includes(compatible?'Pens okuması:':'Geçersiz ölçüm (DC)'));for(const e of E)assert(svg.includes('data-from="'+e.from+'" data-to="'+e.to+'" data-type="'+e.type+'" data-current="'+e.current+'"'));
  const snap=M.snapshot(s);assert.deepEqual(M.validSnapshot(snap,'clamp'),snap);n++;
 }
}
console.log(n+' circuit/measurement/aperture/clearance/KCL/schematic/snapshot states PASS');
const samples={clamp_hall_dc_single:{source:'DC',sensor:'hall'},clamp_hall_dc_both:{source:'DC',sensor:'hall',clamp:'both'},clamp_ct_ac_single:{source:'AC',sensor:'ct'},clamp_ct_ac_both:{source:'AC',sensor:'ct',clamp:'both'},clamp_ct_dc_invalid:{source:'DC',sensor:'ct'},clamp_open:{source:'DC',load1:false}};
const dir=process.argv[2];if(dir){fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(dir+'/vertex.glsl',P.vertex);fs.writeFileSync(dir+'/fragment.glsl',P.fragment)}
const hashes=[];
for(const [name,patch] of Object.entries(samples)){const s={...M.initial('clamp'),enabled:true,...patch},g=M.geometry(s),data=P.pack(g,true);assert(data.length>10000&&data.every(Number.isFinite));assert.equal(g.normals.length,g.length/2);assert.equal(g.material.length,g.length/3);hashes.push(require('crypto').createHash('sha256').update(Buffer.from(data.buffer,data.byteOffset,data.byteLength)).digest('hex'));if(dir){fs.writeFileSync(dir+'/'+name+'.bin',Buffer.from(data.buffer,data.byteOffset,data.byteLength));fs.writeFileSync(dir+'/'+name+'.json',JSON.stringify({axes:P.basis(P.presets.iso.yaw,P.presets.iso.pitch),distance:8.6,count:data.length/15,target:.22}));fs.writeFileSync(dir+'/'+name+'.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 390">'+M.clampSchematic(s)+'</svg>')}}
assert.equal(new Set(hashes).size,hashes.length);console.log('6 distinct real mesh buffers PASS');
