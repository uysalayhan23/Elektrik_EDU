'use strict';
function verifyPanels(batch,model,runtime){
 const w={EDU_CGI:{}};new Function("window",batch)(w);new Function("window",model)(w);
 const a=runtime.indexOf("function showPolarity("),b=runtime.indexOf(" function update(){",a);if(a<0||b<a)throw Error("anchor");
 const M=w.EDU_MEASURE_MODEL,panels=new Function("M","el","table","fmt",runtime.slice(a,b)+";return {showPolarity,showCurrentStudy}")(M,(tag,t)=>({tag,t}),(rows,heads)=>({rows,heads}),n=>String(Math.round(n*1000)/1000));
 const render=(f,s)=>{const nodes=[];panels[f]({append(...v){nodes.push(...v)}},s);return nodes;};
 const checks=[],ck=(n,v)=>{if(!v)throw Error(n);checks.push(n)};
 const v={...M.initial('volt'),enabled:true};
 const dc=render('showPolarity',v);ck("DC reverse sign",dc[2].rows[0][1]==="12"&&dc[2].rows[1][1]==="-12");
 const ac=render('showPolarity',{...v,source:'AC'});ck("AC magnitude invariant",ac[2].rows.every(r=>r[1]==="12"));ck("AC phase and peak",ac[2].rows[1][2]==="180"&&ac[2].rows[1][3]==="16.971");
 ck("floating suppressed",render('showPolarity',{...v,main:false,load1:false})[1].t.includes("tanımsız"));
 ck("blocked suppressed",render('showPolarity',{...v,connection:'wrong'})[1].t.includes("engellendi"));
 const i={...M.initial('amp'),enabled:true,load1:false,load2:true};
 const c=render('showCurrentStudy',i);ck("branch table",c[2].rows.length===4);ck("both branches total",c[2].rows[3][2]==="0.5"&&c[2].rows[3][3]==="0.5"&&c[2].rows[3][4]==="1");
 ck("second branch only",c[3].t.includes("0 + 0.5 = 0.5"));
 ck("off suppressed",render('showCurrentStudy',{...i,enabled:false}).length===2);
 ck("blocked current suppressed",render('showCurrentStudy',{...i,connection:'wrong'})[1].t.includes("engellendi"));
 const start=runtime.indexOf(" if(d.key==='volt'||d.key==='units'){",runtime.indexOf("conv.append(copy);convert();")),end=runtime.indexOf("\n function draw()",start);if(start<0||end<start)throw Error("exercise anchor");
 const el=(tag,t)=>({tag,textContent:t??'',value:'',children:[],append(...v){this.children.push(...v)},setAttribute(){}});
 for(const key of ['volt','units']){
 const conv=el('div');new Function("d","M","el","conv",runtime.slice(start,end))({key},M,el,conv);
 const [heading,choice,answer,check,feedback]=conv.children[0].children;
 ck("exercise options "+key,choice.children.length===5);choice.value='0';answer.value=String(M.conversionExercise(key,0,'').expected).replace('.',',');check.onclick();ck("correct feedback "+key,feedback.textContent.startsWith("Doğru."));answer.value='0x20';check.onclick();ck("invalid feedback "+key,feedback.textContent.includes("Geçerli sayı"));choice.value='1';choice.onchange();ck("reset answer "+key,answer.value==='');
 }
 return checks;
}
const fs=require('node:fs');if(require.main===module){if(process.argv.length!==5)throw Error('usage: node test.cjs batch model runtime');console.log(JSON.stringify({pass:verifyPanels(...process.argv.slice(2).map(p=>fs.readFileSync(p,'utf8'))).length}));}module.exports=verifyPanels;
