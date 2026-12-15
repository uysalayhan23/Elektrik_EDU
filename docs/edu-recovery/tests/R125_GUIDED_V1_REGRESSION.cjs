const fs=require('node:fs');
function test(core,pilot,content,model,cgi,batch,registry){
 const w={};for(const s of [cgi,batch,content,model,registry,core,pilot])new Function("window",s)(w);
 const ctx=w.EDU_GUIDED_REGISTRY.contextFor('edu9-tee-4-7'),d=w.EDU_MEASURE.find(x=>x.key==='energy'),M=w.EDU_MEASURE_MODEL,E=w.EDU_GUIDED_ENGINE,P=w.EDU_R125_GUIDED_PILOT,spec=P.definition(ctx,d,M);let count=0;function ck(x,m){count++;if(!x)throw Error(m)}
 const mem=new Map(),storage={getItem:k=>mem.get(k)??null,setItem:(k,v)=>mem.set(k,v)},e=E.create(spec,{storage}),s=()=>e.state(),submit=(k,v)=>e.submit(k,v);
 ck(E.stages.length===9,'nine stages');ck(spec.parts.length===11,'11 exact cues');ck(!submit('competence',{choice:1}),'no skip');
 ck(submit('goal',{ack:true}),'goal');ck(!submit('narration',{...spec.parts[1],mode:'reviewed'}),'no out of order');ck(!submit('narration',{...spec.parts[0],text:'wrong',mode:'read'}),'no wrong text');
 for(const p of spec.parts)ck(submit('narration',{...p,mode:'read'}),'paragraph '+p.id);
 ck(!submit('visual',{rendered:false,observed:true}),'visual unavailable');ck(submit('visual',{rendered:true,observed:true}),'visual');
 const base={voltage:12,resistance:24,source:'DC',main:true,load1:true,enabled:false,connection:'correct',energy:0,minutes:0,prepared:true};
 ck(!submit('guidance',{...base,prepared:false}),'guard');ck(submit('guidance',base),'guide');ck(!submit('experiment',{}),'predict first');ck(submit('prediction',{choice:2}),'wrong prediction allowed');
 const before={...base,enabled:true},after={...before,energy:.001,minutes:10},off={...after,load1:false},offAfter={...off,minutes:20};
 ck(!submit('experiment',{before:off,after:offAfter,minutes:10}),'off not first');ck(!submit('experiment',{before,after:{...after,energy:.002},minutes:10}),'bad measurement');ck(submit('experiment',{before,after,minutes:10}),'real first');
 ck(!submit('experiment',{before,after,minutes:10}),'duplicate first');ck(!submit('experiment',{before:{...off,minutes:11},after:{...offAfter,minutes:21},minutes:10}),'not contiguous');ck(submit('experiment',{before:off,after:offAfter,minutes:10}),'zero load step');
 ck(!submit('reason',{choice:1}),'wrong reason');ck(submit('reason',{choice:0}),'reason');
 ck(!submit('assessment',{question:1,choice:d.questions[1][2]}),'no quiz skip');
 for(let i=0;i<d.questions.length;i++){ck(!submit('assessment',{question:i,choice:(d.questions[i][2]+1)%d.questions[i][1].length}),'wrong quiz');ck(submit('assessment',{question:i,choice:d.questions[i][2]}),'correct quiz')}
 ck(!submit('competence',{choice:0}),'transfer wrong');ck(submit('competence',{choice:1}),'transfer correct');ck(s().complete&&s().completed.length===9,'finish');ck(!submit('goal',{ack:true}),'terminal');
 const e2=E.create(spec,{storage});ck(e2.state().complete,'replay');const snapshot=e2.state();snapshot.events[0].data.ack=false;ck(e2.state().events[0].data.ack,'immutable view');
 const key=[...mem.keys()][0],old=mem.get(key);mem.set(key,JSON.stringify({...JSON.parse(old),revision:'old'}));ck(!E.create(spec,{storage}).state().complete,'revision rejected');ck(JSON.parse(mem.get(key)).revision==='old','invalid record retained');
 const conflict=new Map(),st={getItem:k=>conflict.get(k)??null,setItem:(k,v)=>conflict.set(k,v)},x=E.create(spec,{storage:st}),y=E.create(spec,{storage:st});ck(x.submit('goal',{ack:true}),'first writer');const saved=[...conflict.values()][0];ck(y.submit('goal',{ack:true}),'second session memory');ck([...conflict.values()][0]===saved&&y.state().notice.includes('başka oturum'),'conflict preserved');
 const synthetic={id:'other-lesson',revision:'v1',rules:Object.fromEntries(E.stages.map(k=>[k,v=>v===true?{complete:true}:null]))},z=E.create(synthetic);for(const k of E.stages)ck(z.submit(k,true),'generic '+k);ck(z.state().complete,'generic reusable');
 return {checks:count,stages:9,paragraphs:11,questions:8,originalModelUsed:true,scope:'exact JS core and pilot rule tests; simulated UI and native not claimed'};
}
const root='docs/edu-recovery/candidates/R125-GUIDED-V1/',base='docs/edu-recovery/test-only/R125/app/',prev='docs/edu-recovery/candidates/R125-LCD-BACKLIGHT/';const read=p=>fs.readFileSync(p,'utf8');console.log(JSON.stringify(test(read(root+'engine.js'),read(root+'r125-pilot.js'),read(base+'measurement/content.js'),read(prev+'measurement-models.js'),read(base+'cgi/renderer.js'),read(base+'batch/models.js'),read(base+'guided-audio/registry.js'))));
