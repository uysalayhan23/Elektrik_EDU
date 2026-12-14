'use strict';
function verify(batch,oldModel,newModel,oldRuntime,newRuntime,oldContent,newContent){
 const w={EDU_CGI:{}};new Function("window",batch)(w);const load=s=>{const x={EDU_CGI:{},EDU_BATCH_MODEL:w.EDU_BATCH_MODEL};new Function("window",s)(x);return x.EDU_MEASURE_MODEL};const a=load(oldModel),b=load(newModel),checks=[],eq=(x,y)=>JSON.stringify(x)===JSON.stringify(y),close=(x,y)=>Math.abs(x-y)<1e-8,ck=(n,v)=>{if(!v)throw Error(n);checks.push(n)};
 const parse=s=>JSON.parse(s.trim().replace(/^window\.EDU_MEASURE=/,"").replace(/;$/,"")),x=parse(oldContent),y=parse(newContent);
 ck("other lessons unchanged",eq(x.filter(l=>!['watt','cos'].includes(l.key)),y.filter(l=>!['watt','cos'].includes(l.key))));ck("lesson IDs",eq(x.map(l=>l.id),y.map(l=>l.id)));
 for(const key of ['watt','cos']){const l=x.find(l=>l.key===key),n=y.find(l=>l.key===key);ck("prior content",eq(l.questions,n.questions.slice(0,l.questions.length))&&eq(l.sections,n.sections.slice(0,l.sections.length))&&eq(l.cues,n.cues));}
 ck("runtime syntax",!!new Function(newRuntime));ck("geometry and old core exact",oldModel.slice(0,oldModel.indexOf(" function conversionExercise"))===newModel.slice(0,newModel.indexOf(" function conversionExercise")));
 for(const key of ['volt','amp','units','clamp','freq','watt','cos','energy'])for(const source of ['DC','AC'])for(const voltage of [6,12,18])for(const resistance of [12,24,48])for(const enabled of [false,true])for(const main of [false,true])for(const load1 of [false,true])for(const load2 of [false,true])for(const connection of ['correct','wrong']){
 const s={...a.initial(key),source,voltage,resistance,enabled,main,load1,load2,connection};ck("legacy calc/snapshot",eq(a.calc(s),b.calc(s))&&eq(a.snapshot(s),b.snapshot(s)));
 if(!['watt','cos'].includes(key))continue;
 for(const xRatio of [-.75,0,.75]){
 const z={...s,xRatio},q=b.powerStudy(z),status=connection==='wrong'||key==='cos'&&source==='DC'?'blocked':!enabled?'off':!main?'main-open':'ok';
 ck("power status",q.status===status);if(status!=='ok'){ck("blocked no data",q.actual===null&&q.rows.length===0&&q.application===null);continue;}
 ck("four cases",q.rows.length===4&&q.actual.source===source);
 for(const row of [q.actual,...q.rows]){const X=row.source==='AC'?resistance*row.xRatio:0,I=load1?voltage/Math.hypot(resistance,X):0,P=I*I*resistance,Q=I*I*X,S=voltage*I;
 ck("power physics",close(row.I,I)&&close(row.P,P)&&close(row.Q,Q)&&close(row.S,S)&&close(row.Z,Math.hypot(resistance,X)));
 ck("triangle",close(row.triangleResidual,0)&&close(Math.hypot(row.P,row.Q),row.S));
 ck("cycle mean",close(row.mean,P)&&row.min<=row.mean+1e-8&&row.max>=row.mean-1e-8);
 ck("PF and phase",row.source==='DC'?row.pf===null&&row.phiDeg===null:S===0?row.pf===null&&row.phiDeg===null:close(row.pf,P/S)&&close(row.phiDeg,Math.atan2(X,resistance)*180/Math.PI));
 }
 const t=q.application;ck("application",source==='DC'?t===null:close(t.ammeter,t.clamp)&&close(t.wattmeter,q.actual.P)&&(q.actual.S===0?t.calculated===null&&t.difference===null:close(t.calculated,t.wattmeter)&&close(t.difference,0)));
 }}
 const expected=[3500,.75,2400,.5,3200];
 for(let i=0;i<expected.length;i++){const v=expected[i];for(const raw of [String(v),String(v).replace('.',','),String(v*2),'','0x20','NaN']){const q=b.conversionExercise('watt',i,raw);ck("power conversion",close(q.expected,v)&&q.correct===(raw===String(v)||raw===String(v).replace('.',',')));}}
 for(const k of ['volt','units','freq'])for(let i=0;i<5;i++)for(const raw of ['','0','1','0x20'])ck("prior exercise",eq(a.conversionExercise(k,i,raw),b.conversionExercise(k,i,raw)));
 for(const s of [{...a.initial('watt'),xRatio:1},{...a.initial('watt'),resistance:0},a.initial('volt')]){let threw=false;try{b.powerStudy(s)}catch{threw=true}ck("invalid rejected",threw)}
 return checks;
}
const fs=require('node:fs');if(require.main===module){if(process.argv.length!==9)throw Error('usage: node test.cjs batch old-model new-model old-runtime new-runtime old-content new-content');console.log(JSON.stringify({pass:verify(...process.argv.slice(2).map(p=>fs.readFileSync(p,'utf8'))).length}));}module.exports=verify;
