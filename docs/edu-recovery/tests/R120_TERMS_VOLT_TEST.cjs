'use strict';
function verify(oldBm,newBm,oldBr,newBr,oldBc,newBc,oldMm,newMm,oldMr,newMr,oldMc,newMc){
 const load=(s,field,B)=>{const window={EDU_CGI:{},EDU_BATCH_MODEL:B};new Function("window",s)(window);return window[field]};
 const a=load(oldBm,'EDU_BATCH_MODEL'),b=load(newBm,'EDU_BATCH_MODEL'),m=load(oldMm,'EDU_MEASURE_MODEL',a),n=load(newMm,'EDU_MEASURE_MODEL',b);
 const checks=[],ck=(s,v)=>{if(!v)throw Error(s);checks.push(s)},eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),close=(a,b)=>Math.abs(a-b)<1e-8;
 for(const [x,y,prefix,key] of [[oldBc,newBc,/^window\.EDU_BATCH=/,'terms'],[oldMc,newMc,/^window\.EDU_MEASURE=/,'volt']]){
 const parse=s=>JSON.parse(s.trim().replace(prefix,"").replace(/;$/,"")),a=parse(x),b=parse(y),l=a.find(z=>z.key===key),r=b.find(z=>z.key===key);
 ck("other lessons unchanged "+key,eq(a.filter(z=>z.key!==key),b.filter(z=>z.key!==key)));ck("prior records "+key,eq(l.questions,r.questions.slice(0,l.questions.length))&&eq(l.sections,r.sections.slice(0,l.sections.length))&&eq(l.cues,r.cues));}
 ck("runtime syntax",!!new Function(newBr)&&!!new Function(newMr));ck("batch geometry unchanged",oldBm.slice(oldBm.indexOf(" function geometry(s)"),oldBm.indexOf(" function simpleDiagnostics(s)"))===newBm.slice(newBm.indexOf(" function geometry(s)"),newBm.indexOf(" function simpleDiagnostics(s)")));ck("measurement geometry unchanged",oldMm.slice(oldMm.indexOf(" function geometry(s)"),oldMm.indexOf(" return {initial"))===newMm.slice(newMm.indexOf(" function geometry(s)"),newMm.indexOf(" function voltageStudy(s)")));
 for(const v of [0,.005,.1,6,9.99,10,10.01,12,18,20,20.01,50,50.01])for(const range of [10,20,50])for(const c of [.5,1,1.5,2.5])for(const res of [.01,.1]){
 const q=b.meterTerms(v,range,c,res);ck("range "+v+"/"+range,q.over===(v>range)&&close(q.analogLimit,range*c/100)&&close(q.headroom,range-v));ck("reading "+v+"/"+range,q.over?q.reading===null&&q.digitalLimit===null&&q.lower===null&&q.upper===null:close(q.reading,Math.round(v/res)*res)&&close(q.digitalLimit,q.reading*.01+2*res)&&close(q.lower,q.reading-q.digitalLimit)&&close(q.upper,q.reading+q.digitalLimit));}
 for(const key of ['volt','amp','units','clamp','freq','watt','cos','energy'])for(const source of ['DC','AC'])for(const voltage of [6,12,18])for(const resistance of [12,24,48])for(const enabled of [false,true])for(const main of [false,true])for(const load1 of [false,true])for(const connection of ['correct','wrong']){
 const s={...m.initial(key),source,voltage,resistance,enabled,main,load1,connection};ck("legacy calc "+key,eq(m.calc(s),n.calc(s)));if(key!=='volt')continue;
 const q=n.voltageStudy(s);if(connection==='wrong'){ck("blocked voltage",q.blocked&&q.rows.length===0);continue}
 ck("four states",!q.blocked&&q.rows.length===4&&q.reading===m.calc(s).reading);
 for(const r of q.rows){const expected=enabled&&r.main?voltage:enabled&&!r.main&&!r.load1?null:0,I=enabled&&r.main&&r.load1?voltage/resistance:0;ck("voltage switch physics",r.reading===expected&&close(r.loadA,I)&&close(r.loadV,I*resistance)&&close(r.loadW,I*I*resistance)&&(source==='DC'||expected===null?r.peak===null:close(r.peak,expected*Math.SQRT2)));}}
 for(const [v,r,c,d] of [[-1,20,1,.1],[Infinity,20,1,.1],[1,0,1,.1],[1,20,0,.1],[1,20,1,0]]){let threw=false;try{b.meterTerms(v,r,c,d)}catch{threw=true}ck("invalid terms",threw)}
 return checks;
}
const fs=require('node:fs');if(require.main===module){if(process.argv.length!==14)throw Error('usage: node test.cjs six old/new source pairs');console.log(JSON.stringify({pass:verify(...process.argv.slice(2).map(p=>fs.readFileSync(p,'utf8'))).length}));}module.exports=verify;
