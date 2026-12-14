'use strict';
function strictModelTests(source,cgi,notebook,content){
 const w={};for(const x of [cgi,source,content,notebook])new Function('window',x)(w);const M=w.EDU_R28_MODEL,N=w.EDU_R28_NOTEBOOK,results=[],check=(name,fn)=>{try{results.push({name,ok:!!fn()})}catch{results.push({name,ok:false})}},s={...M.initial(),flags:Array(6).fill(true)};
 check('null rejected',()=>!M.valid(null)&&M.gate(null).length===1&&M.tick(null,1)===null);
 check('undefined rejected',()=>!M.valid(undefined)&&M.gate(undefined).length===1);
 check('missing exploded rejected',()=>{const a={...s};delete a.exploded;return !M.valid(a)&&M.tick(a,1)===a});
 check('numeric exploded rejected',()=>{const a={...s,exploded:0};return !M.valid(a)&&M.tick(a,1)===a});
 check('string cut rejected',()=>!M.valid({...s,cut:'false'}));
 check('missing light rejected',()=>{const a={...s};delete a.light;return !M.valid(a)});
 check('sparse safety flags rejected',()=>{const a={...s,flags:Array(6)};return !M.valid(a)&&M.gate(a).length===1&&M.tick(a,1)===a});
 check('mixed sparse flags rejected',()=>{const f=Array(6).fill(true);delete f[3];const a={...s,flags:f};return !M.valid(a)&&M.tick(a,1)===a});
 check('malformed state cannot be changed',()=>M.change(null,'cut',true)===null);
 check('invalid state visual change blocked',()=>{const a={...s,flags:[]};return M.change(a,'cut',false)===a});
 check('flag array copied',()=>{const f=Array(6).fill(true),n=M.change(M.initial(),'flags',f);f[0]=false;return n.flags[0]===true&&M.gate(n).length===0});
 const limit=s.target/s.pitch,near={...s,turns:limit-1e-10};check('near endpoint not completed',()=>!M.physics(near).done);
 check('near endpoint not recorded',()=>!N.create(M,w.EDU_R28,null).add(near));
 check('exact endpoint completes and records',()=>{const a=M.tick(near,.01),b=N.create(M,w.EDU_R28,null);return M.physics(a).done&&a.turns===limit&&b.add(a)});
 check('exact endpoint reverse possible',()=>M.tick(M.tick(near,.01),-.1).turns<limit);
 check('invalid delta cannot move',()=>M.tick(s,NaN)===s&&M.tick(s,Infinity)===s);
 check('flag withdrawal inhibits both directions',()=>{const a=M.tick(s,1),b=M.change(a,'flags',Array(6).fill(false));return M.tick(b,1)===b&&M.tick(b,-1)===b});
 check('all pitch/target exact clamping',()=>M.pitches.every(p=>M.targets.every(t=>{const a={...s,pitch:p,target:t},end=M.tick(a,100);return end.turns===t/p&&M.physics(end).done&&M.tick(end,-100).turns===0})));
 return results;
}
module.exports={strictModelTests};
