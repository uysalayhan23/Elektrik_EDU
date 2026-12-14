'use strict';
const fs=require('node:fs'),path=require('node:path');
const verify=function verify(modelSource,cgiSource){
 const w={};new Function("window",cgiSource)(w);new Function("window",modelSource)(w);const M=w.EDU_R28_MODEL;
 const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),sub=(a,b)=>a.map((x,i)=>x-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 function sample(pitch,target,turns,cut){
 const s={...M.initial(),pitch,target,turns,cut,flags:Array(6).fill(true)},v=M.geometry(s),sets={screw:[],nut:[]};
 for(let i=0;i<v.length;i+=18){const a=v.slice(i,i+3),b=v.slice(i+6,i+9),c=v.slice(i+12,i+15),min=Math.min(a[1],b[1],c[1]),max=Math.max(a[1],b[1],c[1]);if(max<1.12||min>1.68)continue;const col=v.slice(i+3,i+6);if(col[0]===.68&&col[1]===.72)sets.screw.push([a,b,c,min,max]);if(col[0]===.36&&col[1]===.40&&[a,b,c].every(q=>Math.hypot(q[0],q[2])<.46&&Math.hypot(q[0],q[2])>.30)&&min>=1.05-1e-9&&max<=1.75+1e-9)sets.nut.push([a,b,c,min,max]);}
 function hit(tris,y,t){const o=[0,y,0],d=[Math.cos(t),0,Math.sin(t)];let best=Infinity;for(const [a,b,c] of tris){const e=sub(b,a),f=sub(c,a),h=cross(d,f),det=dot(e,h);if(Math.abs(det)<1e-12)continue;const q=sub(o,a),u=dot(q,h)/det;if(u< -1e-8||u>1+1e-8)continue;const k=cross(q,e),z=dot(d,k)/det;if(z< -1e-8||u+z>1+1e-8)continue;const x=dot(f,k)/det;if(x>0&&x<best)best=x}return best}
 let min=Infinity,max=-Infinity,negative=0,samples=0,missing=0,phaseError=0;
 for(let j=0;j<9;j++){const y=1.12+.56*j/8,ss=sets.screw.filter(q=>y>=q[3]-1e-9&&y<=q[4]+1e-9),ns=sets.nut.filter(q=>y>=q[3]-1e-9&&y<=q[4]+1e-9);for(let i=0;i<24;i++){const t=2*Math.PI*(i+.13)/24;if(cut&&Math.sin(t)>0)continue;const x=hit(ss,y,t),b=hit(ns,y,t);if(!Number.isFinite(x)||!Number.isFinite(b)){missing++;continue}const g=b-x;min=Math.min(min,g);max=Math.max(max,g);if(g< -1e-6)negative++;samples++;const local=y-(2.44+target*.14-3),pp=pitch*.14;phaseError=Math.max(phaseError,Math.abs(M.profile(M.radial(t,local,pp))-M.profile(M.radial(t-2*Math.PI*turns,local+pitch*turns*.14,pp))))}}
 return {pitch,target,turns,cut,samples,missing,min,max,negative,phaseError}}
 const cases=[];for(const p of [1,1.5,2]){for(const n of [0,.125,.25,.5,.75,1])cases.push(sample(p,6,n,false));for(const t of [3,9])cases.push(sample(p,t,.25,false));cases.push(sample(p,6,.25,true))}
 return cases;
};
const cases=verify(fs.readFileSync(path.join(__dirname,'model.js'),'utf8'),fs.readFileSync(path.join(__dirname,'../cgi/renderer.js'),'utf8'));
console.log(JSON.stringify(cases,null,2));
if(cases.some(x=>x.missing!==0||x.samples!==(x.cut?108:216)||x.min<=0||x.negative!==0||x.phaseError>=1e-9))process.exitCode=1;
