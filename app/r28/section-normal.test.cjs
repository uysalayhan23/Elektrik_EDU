'use strict';
const fs=require('node:fs'),path=require('node:path');const read=p=>fs.readFileSync(path.join(__dirname,p),'utf8');
const verify=function verify(model,renderer,pbr,baseline){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const w={};new Function("window",renderer)(w);new Function("window",pbr)(w);new Function("window",model)(w);
 const M=w.EDU_R28_MODEL,P=w.EDU_R28_PBR;
 let B=null;if(baseline){const b={EDU_CGI:w.EDU_CGI};new Function("window",baseline)(b);B=b.EDU_R28_MODEL}
 const results=[];
 function classify(a,i,s){
  const y0=a[i+1],y1=a[i+7],y2=a[i+13],lo=Math.min(y0,y1,y2),hi=Math.max(y0,y1,y2),gap=s.exploded?.65:0;
  if(!s.cut||hi-lo<1e-9||Math.max(Math.abs(a[i+2]),Math.abs(a[i+8]),Math.abs(a[i+14]))>=1e-9||!((a[i]>0&&a[i+6]>0&&a[i+12]>0)||(a[i]<0&&a[i+6]<0&&a[i+12]<0)))return null;
  const bands=[["upper",2.22,2.44],["lower",1.98-gap,2.20-gap],...(s.material==="bolt"?[["nut",1.05-gap,1.75-gap]]:[])];
  const band=bands.find(([,l,h])=>lo>=l-1e-9&&hi<=h+1e-9);return band?band[0]+(a[i]>0?"+":"-"):null
 }
 function normal(a,i){return a.normals.slice(i/2,i/2+3)}
 function triangleKey(a,i){return [0,6,12].map(j=>JSON.stringify(a.slice(i+j,i+j+6))).sort().join("|")}
 for(const type of M.types)for(const exploded of [false,true])for(const cut of [true,false]){
  const s={...M.initial(),type,material:type,flags:Array(6).fill(true),turns:1.25,cut,exploded},a=M.geometry(s),counts={};let bad=0,changed=0;
  assert(M.valid(s)&&a.length%18===0&&a.normals.length===a.length/2,"mesh");
  const packed=P.pack(a);assert(packed.every(Number.isFinite),"packed finite");
  const b=B?.geometry(s);if(b){assert(a.length===b.length,"vertex count");assert(JSON.stringify(M.physics(s))===JSON.stringify(B.physics(s))&&JSON.stringify(M.gate(s))===JSON.stringify(B.gate(s)),"physics/gate")}
  for(let i=0;i<a.length;i+=18){
   const k=classify(a,i,s),n=normal(a,i);
   if(k){const entry=counts[k]||(counts[k]={out:0,in:0});assert(Math.abs(n[0])<1e-9&&Math.abs(n[1])<1e-9&&Math.abs(Math.abs(n[2])-1)<1e-9,"planar normal");if(n[2]>0)entry.out++;else{entry.in++;bad++}}
   if(b){let same=true;for(let j=0;j<18;j++)if(a[i+j]!==b[i+j]){same=false;break}if(same)for(let j=0;j<9;j++)if(a.normals[i/2+j]!==b.normals[i/2+j]){same=false;break}
    if(!same){assert(triangleKey(a,i)===triangleKey(b,i),"coordinates or colors changed "+i);const bn=normal(b,i);assert(k&&bn[2]<-.999999&&n[2]>.999999,"out of scope modification "+i);changed++}
   }
  }
  if(cut){for(const k of ["upper+","upper-","lower+","lower-"])assert((counts[k]?.out||0)+(counts[k]?.in||0)===2,"coupon coverage "+k);if(type==="bolt")for(const k of ["nut+","nut-"])assert((counts[k]?.out||0)+(counts[k]?.in||0)===80,"nut coverage "+k)}
  if(b)assert(changed===(cut?(type==="bolt"?84:4):0),"changed count "+changed);
  results.push({type,exploded,cut,vertices:a.length/6,bad,counts,changed,positionsAndColorsIdentical:!!b})
 }
 return results
};
const rows=verify(read('model.js'),read('../cgi/renderer.js'),read('pbr.js'));console.log(JSON.stringify(rows,null,2));if(rows.some(r=>r.bad!==0))process.exitCode=1;
