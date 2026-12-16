'use strict';
(function(g){
// Each physical terminal belongs to exactly one named net. No bare L-N link.
const frequency={source:['L','N'],F:['L','Fout'],S:['Fout','load'],L1:['load','N'],Hz:['L','N']};
const frequencyBook={source:['L','N'],F:['L','Fout'],S1:['Fout','measure'],S2:['measure','load'],L1:['load','N'],Hz:['measure','N']};
const power={source:['L','N'],F:['L','Fout'],S:['Fout','sw'],A:['sw','sense'],W_I:['sense','motor'],W_U:['sense','N'],V:['sense','N'],M:['motor','N']};
const pf={source:['L','N'],F:['L','Fout'],S:['Fout','sense'],PF_I:['sense','motor'],PF_U:['sense','N'],V:['sense','N'],M:['motor','N']};
function solvePower(on=true,U=230,I=3,pf=.8){if(![U,I,pf].every(Number.isFinite)||U<0||I<0||pf<0||pf>1)throw RangeError('model limits');let v=on?U:0,i=on?I:0;return {on,U:v,I:i,pf:on&&v*i>0?pf:null,P:v*i*pf,S:v*i,Q:v*i*Math.sqrt(1-pf*pf)}}
function check(n){return Object.values(n).every(a=>a.length===2&&a[0]!==a[1])&&n.source[0]==='L'&&n.source[1]==='N'&&Object.entries(n).every(([k,a])=>!(k==='wire'&&a.includes('L')&&a.includes('N')))}
const api={frequency,frequencyBook,power,pf,solvePower,check};if(typeof module!=='undefined')module.exports=api;else g.EDUNet=api;
})(typeof window!=='undefined'?window:globalThis);
