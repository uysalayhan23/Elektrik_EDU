'use strict';
function run(M,live,target,historical,recovered,manifest){
 const results=[],check=(name,ok)=>results.push({name,ok:!!ok}),reject=(fn)=>{try{fn();return false}catch{return true}},copy=x=>JSON.parse(JSON.stringify(x)),change=(x,f)=>{const z=copy(x);f(z);return z};
 const e=manifest.entries[0],p=M.plan(live,manifest);
 check('inventory reproducible',JSON.stringify(M.inventory(live,target,historical))===JSON.stringify(manifest));
 check('all 53 exact carriers planned',p.length===53&&new Set(p.map(x=>x.path)).size===53);
 check('all 276 application files recovered',M.verify(live,recovered,manifest).appFiles===276);
 check('exact target app tree',M.verify(live,recovered,manifest).appTree===manifest.expectedAppTree);
 check('non-app unchanged',M.verify(live,recovered,manifest).nonAppUnchanged);
 check('truncated source rejected',reject(()=>M.plan(change(live,z=>z.truncated=true),manifest)));
 check('duplicate source rejected',reject(()=>M.plan(change(live,z=>z.tree.push(z.tree[0])),manifest)));
 check('missing carrier rejected',reject(()=>M.plan(change(live,z=>z.tree=z.tree.filter(x=>x.path!==e.carrier)),manifest)));
 check('wrong carrier hash rejected',reject(()=>M.plan(change(live,z=>z.tree.find(x=>x.path===e.carrier).sha='0'.repeat(40)),manifest)));
 check('source app drift rejected',reject(()=>M.plan(change(live,z=>z.tree.find(x=>x.path==='app').sha='0'.repeat(40)),manifest)));
 check('source file drift rejected',reject(()=>M.plan(change(live,z=>z.tree.find(x=>x.path===e.path).sha='0'.repeat(40)),manifest)));
 check('duplicate overlay rejected',reject(()=>M.plan(live,change(manifest,z=>z.entries.push(z.entries[0])))));
 check('path traversal rejected',reject(()=>M.plan(live,change(manifest,z=>z.entries[0].path='app/../AGENTS.md'))));
 check('outside app rejected',reject(()=>M.plan(live,change(manifest,z=>z.entries[0].path='AGENTS.md'))));
 check('mode tamper rejected',reject(()=>M.plan(live,change(manifest,z=>z.entries[0].mode='100755'))));
 check('incomplete overlay rejected on verification',reject(()=>M.verify(live,recovered,change(manifest,z=>z.entries.pop()))));
 check('unexpected non-app change rejected',reject(()=>M.verify(live,change(recovered,z=>z.tree.find(x=>x.path==='AGENTS.md').sha='0'.repeat(40)),manifest)));
 check('unexpected app deletion rejected',reject(()=>M.verify(live,change(recovered,z=>z.tree=z.tree.filter(x=>x.path!==e.path)),manifest)));
 check('wrong recovered app tree rejected',reject(()=>M.verify(live,change(recovered,z=>z.tree.find(x=>x.path==='app').sha='0'.repeat(40)),manifest)));
 check('historical delete rejected',reject(()=>M.inventory(live,target,change(historical,z=>z.tree=z.tree.filter(x=>x.path!==e.path)))));
 check('prior candidate non-app ignored',JSON.stringify(M.inventory(live,change(target,z=>z.tree.find(x=>x.path==='AGENTS.md').sha='0'.repeat(40)),historical))===JSON.stringify(manifest));
 return results;
}
if(typeof module!=='undefined')module.exports={run};
