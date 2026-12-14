'use strict';
function verify(batch,oldModel,newModel,oldRuntime,newRuntime,oldContent,newContent){
 const w={EDU_CGI:{}};new Function("window",batch)(w);const load=s=>{const x={EDU_CGI:{},EDU_BATCH_MODEL:w.EDU_BATCH_MODEL};new Function("window",s)(x);return x.EDU_MEASURE_MODEL};const a=load(oldModel),b=load(newModel),checks=[],eq=(x,y)=>JSON.stringify(x)===JSON.stringify(y),close=(x,y)=>Math.abs(x-y)<1e-9,ck=(n,v)=>{if(!v)throw Error(n);checks.push(n)};
 const parse=s=>JSON.parse(s.trim().replace(/^window\.EDU_MEASURE=/,"").replace(/;$/,"")),x=parse(oldContent),y=parse(newContent),l=x.find(l=>l.key==='freq'),n=y.find(l=>l.key==='freq');
 ck("other lessons unchanged",eq(x.filter(l=>l.key!=='freq'),y.filter(l=>l.key!=='freq')));ck("lesson IDs",eq(x.map(l=>l.id),y.map(l=>l.id)));
 ck("prior content",eq(l.questions,n.questions.slice(0,l.questions.length))&&eq(l.sections,n.sections.slice(0,l.sections.length))&&eq(l.cues,n.cues));
 ck("runtime syntax",!!new Function(newRuntime));ck("geometry and old core exact",oldModel.slice(0,oldModel.indexOf(" function conversionExercise"))===newModel.slice(0,newModel.indexOf(" function conversionExercise")));
 for(const key of ['volt','amp','units','clamp','freq','watt','cos','energy'])for(const source of ['DC','AC'])for(const voltage of [6,12,18])for(const resistance of [12,24,48])for(const enabled of [false,true])for(const main of [false,true])for(const load1 of [false,true])for(const load2 of [false,true])for(const connection of ['correct','wrong']){
 const s={...a.initial(key),source,voltage,resistance,enabled,main,load1,load2,connection};ck("legacy calc/snapshot",eq(a.calc(s),b.calc(s))&&eq(a.snapshot(s),b.snapshot(s)));
 if(key==='amp')ck("previous current application",eq(a.currentApplication(s),b.currentApplication(s)));if(key==='clamp')ck("previous clamp",eq(a.clampStudy(s),b.clampStudy(s)));
 if(key==='freq')for(const frequency of [10,20,50,60,100,400,500]){
 const z={...s,frequency},q=b.frequencyStudy(z),status=connection==='wrong'?'blocked':source==='DC'?'dc':!enabled?'off':!main?'no-signal':frequency<20||frequency>400?'out-of-range':'ok';
 ck("frequency status",q.status===status);
 if(status!=='ok'){ck("invalid no numerical data",q.frequency===null&&q.periodMs===null&&q.rows.length===0&&q.counters.length===0);continue;}
 ck("f T identity",q.frequency===frequency&&close(q.periodMs*frequency,1000));
 ck("two switch states",q.rows.length===2&&q.rows[0].load1&&!q.rows[1].load1);
 for(const row of q.rows){ck("frequency invariant and load current",row.reading===frequency&&close(row.periodMs,1000/frequency)&&close(row.current,row.load1?voltage/resistance:0)&&close(row.power,row.current*voltage));}
 ck("three count windows",q.counters.length===3);
 for(const row of q.counters){const cycles=frequency*row.windowMs/1000;ck("count gate",row.edges===Math.floor(cycles)&&close(row.cycles,cycles)&&close(row.estimateHz,row.edges*1000/row.windowMs)&&close(row.errorHz,row.estimateHz-frequency)&&close(row.stepHz,1000/row.windowMs)&&row.errorHz<=1e-9&&row.errorHz> -row.stepHz-1e-9);}
 }}
 const expected=[20000000,.086,4.5,25000,.05];
 for(let i=0;i<expected.length;i++){const v=expected[i];for(const raw of [String(v),String(v).replace('.',','),String(v*2),'','0x20','NaN']){const q=b.conversionExercise('freq',i,raw);ck("SI conversion",close(q.expected,v)&&q.correct===(raw===String(v)||raw===String(v).replace('.',',')));}}
 for(const k of ['volt','units'])for(let i=0;i<5;i++)for(const raw of ['','0','1','0x20'])ck("prior exercise",eq(a.conversionExercise(k,i,raw),b.conversionExercise(k,i,raw)));
 for(const s of [{...a.initial('freq'),frequency:0},{...a.initial('freq'),frequency:Infinity},a.initial('volt')]){let threw=false;try{b.frequencyStudy(s)}catch{threw=true}ck("invalid rejected",threw)}
 return checks;
}
const fs=require('node:fs');if(require.main===module){if(process.argv.length!==9)throw Error('usage: node test.cjs batch old-model new-model old-runtime new-runtime old-content new-content');console.log(JSON.stringify({pass:verify(...process.argv.slice(2).map(p=>fs.readFileSync(p,'utf8'))).length}));}module.exports=verify;
