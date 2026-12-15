'use strict';
(function(){
async function run(contexts,ops){
 const result={saved:0,skipped:0,completed:0,stopped:false,error:null,draft:null};
 let current=null,records=null,parts=null,generated=0;
 try{
  for(const ctx of contexts){
   if(ops.stopped()){result.stopped=true;break}
   current=ctx;records=null;parts=ctx.groups.flatMap((g,lesson)=>g.map((p,chunk)=>({...p,lesson,chunk})));generated=0;
   ops.progress(ctx,result,0,parts.length,'Mevcut sesler doğrulanıyor');
   const loaded=await ops.load(ctx,parts);records=loaded.records;
   if(records.size===parts.length){result.skipped++;result.completed++;current=null;continue}
   for(let i=0;i<parts.length;i++){
    if(ops.stopped())break;
    const p=parts[i];if(records.has(p.id))continue;
    const clip=await ops.generate(ctx,p,i,parts.length);
    records.set(p.id,clip);generated++;
    ops.progress(ctx,result,records.size,parts.length,'Paragraf doğrulandı');
   }
   if(records.size===parts.length){
    await ops.save(ctx,parts,records,loaded.token);
    result.saved++;result.completed++;current=null;records=null;
   }else{result.stopped=true;break}
  }
 }catch(e){result.error=e?.message||String(e)}
 if(current&&records&&records.size){try{result.draft=await ops.draft(current,parts,records)}catch(e){result.error=(result.error?result.error+' · ':'')+'Yedek: '+(e?.message||e)}}
 return result;
}
window.EDU_VOICE_BATCH={run};
})();