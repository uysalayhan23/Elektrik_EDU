'use strict';
function verify(oldModel,newModel,oldRuntime,newRuntime,oldContent,newContent){
 const load=s=>{const window={EDU_CGI:{}};new Function("window",s)(window);return window.EDU_BATCH_MODEL};
 const a=load(oldModel),b=load(newModel),checks=[],close=(x,y)=>Math.abs(x-y)<1e-8,eq=(x,y)=>JSON.stringify(x)===JSON.stringify(y),ck=(n,v)=>{if(!v)throw Error(n);checks.push(n)};
 const parse=s=>JSON.parse(s.trim().replace(/^window\.EDU_BATCH=/,"").replace(/;$/,"")),x=parse(oldContent),y=parse(newContent),targets=['five','quantities','meters'];
 ck("non-target lessons unchanged",eq(x.filter(v=>!targets.includes(v.key)),y.filter(v=>!targets.includes(v.key))));
 ck("ids unchanged",eq(x.map(v=>v.id),y.map(v=>v.id)));
 for(const l of x.filter(v=>targets.includes(v.key))){const n=y.find(v=>v.id===l.id);ck("existing content retained "+l.key,eq(l.questions,n.questions.slice(0,l.questions.length))&&eq(l.sections,n.sections.slice(0,l.sections.length))&&eq(l.cues,n.cues));}
 ck("geometry exact",oldModel.slice(oldModel.indexOf(" function geometry(s)"),oldModel.indexOf(" function simpleDiagnostics(s)"))===newModel.slice(newModel.indexOf(" function geometry(s)"),newModel.indexOf(" function simpleDiagnostics(s)")));
 ck("runtime parses",!!new Function(newRuntime));ck("guard old observations",newRuntime.includes("state.fault!=='none'||record.observations.length>=32"));
 const edges=[['L1','A','B'],['L2','D','E'],['L3','B','C'],['L4','E','F'],['L5','C','N']],switches=[['P','A'],['A','D'],['B','E'],['C','F'],['A','C']];
 for(let i=0;i<32;i++)for(const enabled of [false,true]){
  const sw=Array.from({length:5},(_,j)=>!!(i&(1<<j))),base=a.network(sw,enabled);
  ck("legacy network "+i+"/"+enabled,eq(base,b.network(sw,enabled)));
  for(const id of ['L1','L2','L3','L4','L5']){
   const f=b.faultStudy(sw,enabled,id),z=f.after,v=enabled?12:0;
   ck("fault model baseline "+i+"/"+id,eq(f.before,base)&&z.loads.length===5&&z.loads.find(l=>l.id===id).open);
   ck("fault power balance "+i+"/"+id,close(z.source*v,z.loads.reduce((n,l)=>n+l.p,0))&&z.source>=-1e-8&&z.source<=base.source+1e-8&&close(f.deltaA,z.source-base.source));
   ck("open fault zero current "+i+"/"+id,z.loads.find(l=>l.id===id).i===0&&z.loads.find(l=>l.id===id).p===0&&z.loads.every(l=>Number.isFinite(l.i)&&Number.isFinite(l.p)&&(l.u===null||Number.isFinite(l.u))));
   const parent=Object.fromEntries(['P','N','A','B','C','D','E','F'].map(n=>[n,n]));const root=n=>parent[n]===n?n:root(parent[n]);switches.forEach(([a,b],j)=>{if(sw[j])parent[root(a)]=root(b)});
   const net={};for(const [lid,a,b] of edges){const l=z.loads.find(l=>l.id===lid);if(lid===id){const u=z.nodes[a],w=z.nodes[b];ck("fault voltage "+i+"/"+id,root(a)===root(b)?l.u===0:u===null||w===null?l.u===null:close(l.u,u-w));continue;}net[root(a)]=(net[root(a)]||0)+l.i;net[root(b)]=(net[root(b)]||0)-l.i;}
   ck("node KCL "+i+"/"+id,Object.entries(net).every(([n,i])=>n===root('P')?close(i,z.source):n===root('N')?close(i,-z.source):close(i,0)));
  }
 }
 const s=[true,false,false,false,true];ck("bypass L5 healthy",close(b.network(s).source,12/14.4));ck("common return open",close(b.faultStudy(s,true,'L5').after.source,0));
 for(const voltage of [6,12,18])for(const resistance of [12,24,48])for(const mode of ['single','open','series','parallel','short'])for(const enabled of [false,true]){
 const s={voltage,resistance,mode,enabled};ck("legacy simple and diagnostics",eq(a.simple(s),b.simple(s))&&eq(a.simpleDiagnostics(s),b.simpleDiagnostics(s))&&eq(a.topologyComparison(s),b.topologyComparison(s)));
 for(const h of [.5,1,2,4])for(const hz of [25,50,60,100]){const q=b.quantityStudy(s,h,hz);ck("quantity period and energy",close(q.ac.periodMs,1000/hz)&&q.hours===h&&(mode==='short'?q.dc===null:close(q.dc.wh,a.simpleDiagnostics(s).sourceW*h)&&close(q.dc.kwh,q.dc.wh/1000)));}
 }
 const expected={dcU:[['volt','multi'],'DC'],acI:[['amp','multi'],'AC'],res:[['ohm','multi'],'OFF'],freq:[['freq','analyzer'],'AC'],power:[['watt','analyzer'],'DC'],energy:[['energy','analyzer'],'AC']};
 for(const [t,[tools,required]] of Object.entries(expected))for(const i of ['volt','amp','ohm','multi','freq','watt','energy','analyzer'])for(const mode of ['DC','AC','OFF']){const q=b.measurementChoice(t,i,mode);ck("meter matrix",q.toolOK===tools.includes(i)&&q.modeOK===(mode===required)&&q.ok===(tools.includes(i)&&mode===required));}
 for(const fn of [()=>b.faultStudy([true],true,'L1'),()=>b.faultStudy([true,true,true,true,true],true,'L6'),()=>b.quantityStudy({voltage:12,resistance:24,mode:'single',enabled:true},-1,50),()=>b.measurementChoice('bad','volt','DC')]){let t=false;try{fn()}catch{t=true}ck("reject invalid",t)}
 return checks;
}
const fs=require('node:fs');if(require.main===module){if(process.argv.length!==8)throw Error('usage: node test.cjs old-model new-model old-runtime new-runtime old-content new-content');console.log(JSON.stringify({pass:verify(...process.argv.slice(2).map(p=>fs.readFileSync(p,'utf8'))).length}));}module.exports=verify;
