 'use strict';
function verify(oldModel,newModel,oldRuntime,newRuntime,oldContent,newContent){
 const load=s=>{const window={EDU_CGI:{}};new Function("window",s)(window);return window.EDU_BATCH_MODEL};
 const a=load(oldModel),b=load(newModel),checks=[];const eq=(x,y)=>JSON.stringify(x)===JSON.stringify(y),close=(x,y)=>Math.abs(x-y)<1e-9,ck=(n,v)=>{if(!v)throw Error(n);checks.push(n)};
 const parse=s=>JSON.parse(s.trim().replace(/^window\.EDU_BATCH=/,"").replace(/;$/,"")),x=parse(oldContent),y=parse(newContent),target=v=>['elements','types'].includes(v.key);
 ck("other lesson records unchanged",eq(x.filter(v=>!target(v)),y.filter(v=>!target(v))));
 ck("lesson ids unchanged",eq(x.map(v=>v.id),y.map(v=>v.id)));
 for(const lesson of x.filter(target)){const n=y.find(v=>v.id===lesson.id);ck(lesson.key+" retained questions/sections/cues",eq(lesson.questions,n.questions.slice(0,lesson.questions.length))&&eq(lesson.sections,n.sections.slice(0,lesson.sections.length))&&eq(lesson.cues,n.cues));}
 ck("runtime parses",!!new Function(newRuntime));ck("runtime only target gate",newRuntime.includes("if(d.key==='elements'||d.key==='types')showCircuitDiagnostics(p,state);"));
 ck("geometry exact",oldModel.slice(oldModel.indexOf(" function geometry(s)"),oldModel.indexOf(" return {network,simple,geometry,projectHoles};"))===newModel.slice(newModel.indexOf(" function geometry(s)"),newModel.indexOf(" function simpleDiagnostics(s)")));
 for(const v of [6,12,18])for(const r of [12,24,48])for(const enabled of [false,true])for(const mode of ['single','open','series','parallel','short']){
 const s={voltage:v,resistance:r,enabled,mode},z=b.simpleDiagnostics(s),old=a.simple(s),n=b.simple(s);
 ck("legacy simple "+JSON.stringify(s),eq(old,n));
 if(mode==='short'){ck("blocked "+JSON.stringify(s),z.blocked&&z.sourceA===null&&z.sourceV===null&&z.sourceW===null&&z.equivalentOhm===0&&b.topologyComparison(s).length===0);continue}
 const V=enabled?v:0,R=mode==='open'?null:mode==='series'?2*r:mode==='parallel'?r/2:r,I=R===null?0:V/R;
 ck("diagnostics "+JSON.stringify(s),z.sourceV===V&&z.switchV===(mode==='open'?V:0)&&z.equivalentOhm===R&&close(z.sourceA,I)&&close(z.sourceW,V*I)&&close(n.i,I));
 const cases=b.topologyComparison(s);if(!enabled){ck("unpowered comparison hidden",cases.length===0);continue}
 ck("six comparison rows",cases.length===6);for(const q of cases)ck("power balance "+q.label,close(q.loads.reduce((sum,l)=>sum+l.p,0),V*q.sourceA)&&q.loads.every(l=>close(l.p,l.u*l.i)));
 ck("series open",cases[1].sourceA===0&&cases[1].loads[1].u===V&&cases[1].loads[1].open);
 ck("parallel open",close(cases[3].sourceA,V/r)&&cases[3].loads[1].i===0);
 ck("mixed",close(cases[4].req,1.5*r)&&close(cases[5].req,2*r)&&close(cases[5].loads[2].u,V/2));
 }
 for(let i=0;i<32;i++)for(const enabled of [false,true]){const sw=Array.from({length:5},(_,j)=>Boolean(i&(1<<j)));ck("five-lamp network "+i+"/"+enabled,eq(a.network(sw,enabled),b.network(sw,enabled)))}
 for(const s of [{voltage:12,resistance:0,enabled:true,mode:'single'},{voltage:Infinity,resistance:12,enabled:true,mode:'single'},{voltage:12,resistance:12,enabled:true,mode:'invalid'}]){let threw=false;try{b.simpleDiagnostics(s)}catch{threw=true}ck("invalid input",threw)}
 return checks;
}
const fs=require('node:fs');
if(require.main===module){if(process.argv.length!==8)throw Error('usage: node test.cjs old-model new-model old-runtime new-runtime old-content new-content');const checks=verify(...process.argv.slice(2).map(p=>fs.readFileSync(p,'utf8')));console.log(JSON.stringify({pass:checks.length}));}
module.exports=verify;
