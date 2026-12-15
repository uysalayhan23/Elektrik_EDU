'use strict';
const assert=require('node:assert/strict');
require('../candidates/R125-RICH-V2/app/guided-engine/r125-rich-narration.js');
require('../candidates/R125-RICH-V3/app/guided-engine/r125-sentence-visual.js');
const R=globalThis.EDU_R125_RICH,V=globalThis.EDU_R125_SENTENCE_VISUAL,plans=V.plans();
assert.equal(plans.size,47);
for(const s of R.sentences){const p=plans.get(s.id);assert.equal(p.focusId,s.focusId);assert.ok(['top','iso'].includes(p.view));assert.ok([null,'iso','macro'].includes(p.reference));assert.ok(p.formula&&p.title);const c={...s,start:10,end:14};assert.equal(V.frame(p,c,0,'manual').progress,null);assert.equal(V.frame(p,c,10,'playing').progress,0);assert.equal(V.frame(p,c,12,'paused').progress,.5);assert.equal(V.frame(p,c,14,'playing'),null);assert.equal(V.frame(p,c,NaN,'playing'),null);assert.equal(V.frame(p,c,12,'waiting'),null);assert.equal(V.frame(p,{...c,focusId:'wrong'},12,'playing'),null);}
assert.equal(plans.get('unknown'),null);
console.log('47 exact sentence plans and frame contracts PASS; synthetic clock, not speech or native CGI');
