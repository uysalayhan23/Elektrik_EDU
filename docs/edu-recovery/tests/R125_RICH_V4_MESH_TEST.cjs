'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const root=process.argv[2];if(!root)throw Error('Exact assembled candidate app root required');
const cx={};cx.window=cx;vm.createContext(cx);
for(const p of ['app/cgi/renderer.js','app/batch/models.js','app/measurement/models.js','app/r28/pbr.js','app/guided-engine/r125-3d-cue.js'])vm.runInContext(fs.readFileSync(require('node:path').join(root,p),'utf8'),cx,{filename:p});
const M=cx.EDU_MEASURE_MODEL,G=cx.EDU_R125_3D_CUE,P=cx.EDU_R28_PBR,C=cx.EDU_CGI,s=M.initial('energy'),before=JSON.stringify(s);
let count=0;for(const [kind,build] of [['main',M.geometry],['reference',M.energyReferenceGeometry]])for(const target of ['source','switch','meter','lcd','load'])for(const phase of [0,6,11]){const base=build(s),a=G.decorate(base,C,{target,phase},kind);assert.equal(a.normals.length,a.length/2);assert.equal(a.material.length,a.length/3);if(a.surface)assert.equal(a.surface.length,a.length/6*4);assert.ok(P.pack(a,true).every(Number.isFinite));assert.equal(JSON.stringify(s),before);assert.equal(G.decorate(base,C,null,kind),base);count++}console.log(count+' actual primitive/PBR packing combinations; no GPU or speech acceptance');
