'use strict';
// Pure recovery planner: no filesystem writes, network access or branch mutation.
// Input is complete Git tree responses, not partial listings.
const hash=x=>typeof x==='string'&&/^[0-9a-f]{40}$/.test(x);
const appPath=p=>typeof p==='string'&&p.startsWith('app/')&&p.split('/').every(x=>x&&x!=='.'&&x!=='..'&&!x.includes('\\'));
function index(tree){
 if(!tree||tree.truncated!==false||!Array.isArray(tree.tree)||!hash(tree.sha))throw Error('Incomplete or invalid tree');
 const m=new Map();for(const e of tree.tree){if(!e||typeof e.path!=='string'||m.has(e.path)||!hash(e.sha)||!['blob','tree','commit'].includes(e.type))throw Error('Invalid or duplicate tree entry');m.set(e.path,e)}return m;
}
const files=(m,app)=>[...m.values()].filter(e=>e.type!=='tree'&&e.path.startsWith('app/')===app);
const same=(a,b)=>!!a&&!!b&&a.sha===b.sha&&a.mode===b.mode&&a.type===b.type;
function matchFiles(a,b){const m=new Map(b.map(e=>[e.path,e]));return a.length===b.length&&a.every(e=>same(e,m.get(e.path)))}
function inventory(live,candidate,historical){
 const a=index(live),b=index(candidate),h=index(historical);
 // The previous candidate predates its carrier commit. Its non-app tree is
 // deliberately ignored; recovery always starts from the current live tree.
 const base=files(a,true),target=files(b,true),hist=files(h,true);
 if(base.length!==target.length||hist.length!==target.length||target.some(e=>!a.has(e.path)||!h.has(e.path)))throw Error('Unapproved app add/delete');
 const changes=target.filter(e=>!same(a.get(e.path),e)),history=target.filter(e=>!same(h.get(e.path),e));
 if(history.some(e=>!changes.some(x=>x.path===e.path)))throw Error('Historical gain not in overlay');
 const carriers=new Map();for(const e of a.values())if(e.type==='blob'&&e.path.startsWith('docs/edu-recovery/candidates/')){const arr=carriers.get(e.sha)||[];arr.push(e.path);carriers.set(e.sha,arr)}
 return {version:1,sourceTree:live.sha,historicalTree:historical.sha,previousCandidateTree:candidate.sha,sourceAppTree:a.get('app').sha,expectedAppTree:b.get('app').sha,appCount:target.length,entries:changes.map(e=>{const before=a.get(e.path),paths=carriers.get(e.sha)||[];if(e.type!=='blob'||e.mode!=='100644'||before.type!=='blob'||before.mode!==e.mode||!paths.length)throw Error('Unsupported or missing exact carrier '+e.path);return {path:e.path,baseSha:before.sha,sha:e.sha,mode:e.mode,type:e.type,carrier:paths.sort().at(-1)}}).sort((x,y)=>x.path.localeCompare(y.path))};
}
function plan(live,manifest){
 const a=index(live);if(manifest.version!==1||!hash(manifest.expectedAppTree)||a.get('app')?.sha!==manifest.sourceAppTree||files(a,true).length!==manifest.appCount||!Array.isArray(manifest.entries)||!manifest.entries.length)throw Error('Source app drift or invalid manifest');
 const seen=new Set();return manifest.entries.map(e=>{if(!appPath(e.path)||seen.has(e.path)||e.type!=='blob'||e.mode!=='100644'||!hash(e.baseSha)||!hash(e.sha)||e.baseSha===e.sha||typeof e.carrier!=='string'||!e.carrier.startsWith('docs/edu-recovery/candidates/'))throw Error('Invalid overlay entry');seen.add(e.path);const current=a.get(e.path),carrier=a.get(e.carrier);if(!same(current,{sha:e.baseSha,mode:e.mode,type:e.type})||!carrier||carrier.type!=='blob'||carrier.sha!==e.sha)throw Error('Base or carrier mismatch: '+e.path);return {path:e.path,sha:e.sha,mode:e.mode,type:e.type}});
}
function verify(live,recovered,manifest){
 const a=index(live),b=index(recovered),entries=plan(live,manifest);
 if(b.get('app')?.sha!==manifest.expectedAppTree)throw Error('Recovered app tree hash mismatch');
 if(!matchFiles(files(a,false),files(b,false)))throw Error('Non-app drift');
 const expected=files(a,true).map(e=>entries.find(x=>x.path===e.path)||e);
 if(!matchFiles(expected,files(b,true)))throw Error('Recovered file mismatch');
 return {appFiles:expected.length,overlayFiles:entries.length,nonAppUnchanged:true,appTree:manifest.expectedAppTree};
}
module.exports={inventory,plan,verify};
