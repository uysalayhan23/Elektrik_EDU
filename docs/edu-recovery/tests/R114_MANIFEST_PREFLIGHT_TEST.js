'use strict';
function run(M,P,live,manifest){
 const results=[],check=(name,ok)=>results.push({name,ok:!!ok}),reject=fn=>{try{fn();return false}catch{return true}},copy=x=>JSON.parse(JSON.stringify(x)),change=(x,f)=>{const z=copy(x);f(z);return z};
 check('SHA1 empty vector',M.sha1([])==='da39a3ee5e6b4b0d3255bfef95601890afd80709');
 check('SHA1 abc vector',M.sha1(M.utf8('abc'))==='a9993e364706816aba3e25717850c26c9cd0d89d');
 check('empty Git tree vector',M.treeHash([])==='4b825dc642cb6eb9a060e54bf8d69288fbee4904');
 check('UTF8 non ASCII bytes',M.utf8('ğ🧰').join(',')==='196,159,240,159,167,176');
 const q=M.preflight(live,manifest,P),entry=manifest.entries[0];
 check('manifest only source identity',q.proof.source===manifest.sourceAppTree);
 check('manifest only target identity',q.proof.target===manifest.expectedAppTree);
 check('complete file inventory',q.proof.files===276&&q.entries.length===53);
 check('no historical tree needed',M.preflight(live,change(manifest,z=>{delete z.historicalTree;delete z.previousCandidateTree}),P).proof.target===q.proof.target);
 const omitted=change(manifest,z=>z.entries.pop());check('old plan permits omitted entry',P.plan(live,omitted).length===52);check('preflight rejects omission before write',reject(()=>M.preflight(live,omitted,P)));
 check('wrong target identity rejected',reject(()=>M.preflight(live,change(manifest,z=>z.expectedAppTree='0'.repeat(40)),P)));
 check('wrong carrier rejected',reject(()=>M.preflight(change(live,z=>z.tree.find(e=>e.path===entry.carrier).sha='0'.repeat(40)),manifest,P)));
 check('source subtree tamper rejected',reject(()=>M.preflight(change(live,z=>z.tree.find(e=>e.type==='tree'&&e.path.startsWith('app/')).sha='0'.repeat(40)),manifest,P)));
 const unchanged=live.tree.find(e=>e.type==='blob'&&e.path.startsWith('app/')&&!manifest.entries.some(x=>x.path===e.path));
 check('unchanged app blob tamper rejected',reject(()=>M.preflight(change(live,z=>z.tree.find(e=>e.path===unchanged.path).sha='0'.repeat(40)),manifest,P)));
 check('source file mode tamper rejected',reject(()=>M.preflight(change(live,z=>z.tree.find(e=>e.path===unchanged.path).mode='100755'),manifest,P)));
 check('truncated source rejected',reject(()=>M.preflight(change(live,z=>z.truncated=true),manifest,P)));
 check('duplicate path rejected',reject(()=>M.preflight(change(live,z=>z.tree.push(z.tree.find(e=>e.path===unchanged.path))),manifest,P)));
 check('missing parent rejected',reject(()=>M.appTree(change(live,z=>z.tree=z.tree.filter(e=>e.path!==unchanged.path.slice(0,unchanged.path.lastIndexOf('/')))))));
 check('unsafe replacement rejected',reject(()=>M.appTree(live,[{path:'AGENTS.md',sha:entry.sha,mode:'100644',type:'blob'}])));
 check('non-app changes do not alter app proof',M.preflight(change(live,z=>z.tree.find(e=>e.path==='NEXT_TASK.md').sha='0'.repeat(40)),manifest,P).proof.target===q.proof.target);
 return results;
}
module.exports={run};
