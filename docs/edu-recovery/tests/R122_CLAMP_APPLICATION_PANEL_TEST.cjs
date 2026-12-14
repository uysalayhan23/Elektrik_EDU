'use strict';
function verifyPanels(batch,model,runtime){
 const w={EDU_CGI:{}};new Function("window",batch)(w);new Function("window",model)(w);
 const a=runtime.indexOf("function showClampStudy("),b=runtime.indexOf(" function update(){",a);if(a<0||b<a)throw Error("anchor");
 const M=w.EDU_MEASURE_MODEL,panels=new Function("M","el","table","fmt",runtime.slice(a,b)+";return {showClampStudy,showCurrentApplication}")(M,(tag,t)=>({tag,t}),(rows,heads)=>({rows,heads}),n=>String(Math.round(n*1000)/1000));
 const render=(f,s)=>{const nodes=[];panels[f]({append(...v){nodes.push(...v)}},s);return nodes;};
 const checks=[],ck=(n,v)=>{if(!v)throw Error(n);checks.push(n)};
 const s={...M.initial('clamp'),enabled:true};
 const q=render('showClampStudy',s);ck("twelve rows",q[2].rows.length===12);ck("DC Hall return",q[2].rows[1][5]==="-0.5"&&q[2].rows[1][6]==="0.5"&&q[2].rows[1][7]==="-0.5");ck("DC Hall both cancellation",q[2].rows[2][5]==="0"&&q[2].rows[2][6]==="0");ck("DC CT all invalid",q[2].rows.slice(3,6).every(r=>r[6]==="Uyumsuz"&&r[7]==="—"&&r[8]==="—"));ck("AC CT peak",q[2].rows[9][8]==="0.707");ck("AC CT both",q[2].rows[11][6]==="0");ck("safety note",q[3].t.includes("enerjisiz olduğunu kanıtlamaz"));
 ck("off clamp suppressed",render('showClampStudy',{...s,enabled:false}).length===2);ck("blocked clamp suppressed",render('showClampStudy',{...s,connection:'wrong'})[1].t.includes("engellendi"));
 const i={...M.initial('amp'),enabled:true};
 const p=render('showCurrentApplication',i);ck("four book rows",p[2].rows.length===4);ck("DC first and second current",p[2].rows[0][4]==="0.5"&&p[2].rows[1][4]==="1");ck("AC first and second current",p[2].rows[2][4]==="0.5"&&p[2].rows[3][4]==="1");ck("book switch mapping",p[1].t.includes("S/S1/S2"));ck("mains distinction",p[1].t.includes("230 V şebeke"));ck("increment feedback",p[3].t.includes("0.5 A"));ck("main open suppressed",render('showCurrentApplication',{...i,main:false})[1].t.includes("ana beslemeyi"));ck("off application suppressed",render('showCurrentApplication',{...i,enabled:false}).length===2);ck("wrong application suppressed",render('showCurrentApplication',{...i,connection:'wrong'})[1].t.includes("engellendi"));
 return checks;
}
const fs=require('node:fs');if(require.main===module){if(process.argv.length!==5)throw Error('usage: node test.cjs batch model runtime');console.log(JSON.stringify({pass:verifyPanels(...process.argv.slice(2).map(p=>fs.readFileSync(p,'utf8'))).length}));}module.exports=verifyPanels;
