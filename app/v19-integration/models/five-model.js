'use strict';
// Source: Temel Elektrik-Elektronik 9, s.87 Görsel 4.6. Equal-resistance illustrative model, not LED I-V model.
(function(root){
const R=14.4, U=12;
const cases=[[0,0,0,0,0],[1,0,0,0,0],[1,1,1,0,0],[1,1,1,1,0],[1,0,0,0,1],[1,1,1,1,1]];
const lamps=[['L1','A','B'],['L2','E','C'],['L3','B','D'],['L4','C','F'],['L5','D','N']];
function solve(s){
const nodes=['P','N','A','B','C','D','E','F'], parent=Object.fromEntries(nodes.map(x=>[x,x]));
const find=x=>parent[x]===x?x:parent[x]=find(parent[x]); const merge=(a,b)=>{parent[find(a)]=find(b)};
[['P','A'],['A','E'],['B','C'],['F','D'],['A','D']].forEach(([a,b],i)=>{if(s[i])merge(a,b)});
const edges=lamps.map(([id,a,b])=>[id,find(a),find(b)]), p=find('P'),n=find('N');
const reachable=new Set([p,n]);for(let j=0;j<nodes.length;j++)for(const [,a,b] of edges){if(reachable.has(a))reachable.add(b);if(reachable.has(b))reachable.add(a)}
const free=[...reachable].filter(x=>x!==p&&x!==n),v={[p]:U,[n]:0};
// Linear system of Kirchhoff current equations, normalized to conductance 1/R.
const m=free.map(a=>[...free.map(()=>0),0]);
for(const [,a,b] of edges){if(a===b)continue;for(const [x,y] of [[a,b],[b,a]]){const i=free.indexOf(x);if(i<0)continue;m[i][i]++;const j=free.indexOf(y);if(j>=0)m[i][j]--;else m[i][free.length]+=v[y]||0}}
for(let k=0;k<free.length;k++){let t=k;for(let j=k+1;j<free.length;j++)if(Math.abs(m[j][k])>Math.abs(m[t][k]))t=j;[m[k],m[t]]=[m[t],m[k]];const d=m[k][k];if(Math.abs(d)<1e-10)throw Error('singular');for(let j=k;j<=free.length;j++)m[k][j]/=d;for(let i=0;i<free.length;i++)if(i!==k){const f=m[i][k];for(let j=k;j<=free.length;j++)m[i][j]-=f*m[k][j]}}
free.forEach((x,i)=>v[x]=m[i][free.length]);const clean=x=>Math.abs(x)<1e-9?0:x;const L=edges.map(([id,a,b])=>{const volts=clean((v[a]||0)-(v[b]||0));return{id,volts,amps:volts/R,watts:volts*volts/R,lit:Math.abs(volts)>1e-8}});const I=L[4].amps;return {switches:s.map(Boolean),lamps:L,total:I,branch:[I,L[1].amps,clean(L[0].amps-L[2].amps),L[3].amps,clean(I-L[2].amps-L[3].amps)],req:I>0?U/I:Infinity};
}
const api={solve,cases,R,U};if(typeof module!=='undefined')module.exports=api;else root.EDUFive=api;
})(typeof window!=='undefined'?window:globalThis);
