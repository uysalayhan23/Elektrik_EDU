'use strict';
function verifyPanels(batch,model,runtime){
 const w={EDU_CGI:{}};new Function("window",batch)(w);new Function("window",model)(w);
 const a=runtime.indexOf("function showFrequencyStudy("),b=runtime.indexOf(" function update(){",a);if(a<0||b<a)throw Error("anchor");
 const M=w.EDU_MEASURE_MODEL,show=new Function("M","el","table","fmt",runtime.slice(a,b)+";return showFrequencyStudy")(M,(tag,t)=>({tag,t}),(rows,heads)=>({rows,heads}),n=>String(Math.round(n*1000)/1000));
 const render=s=>{const nodes=[];show({append(...v){nodes.push(...v)}},s);return nodes;};
 const checks=[],ck=(n,v)=>{if(!v)throw Error(n);checks.push(n)};
 const s={...M.initial('freq'),enabled:true},p=render(s);
 ck("two book rows",p[2].rows.length===2);ck("invariant frequency",p[2].rows.every(r=>r[1]==="50"&&r[2]==="20"));ck("load current changes",p[2].rows[0][3]==="0.5"&&p[2].rows[1][3]==="0");ck("three count windows",p[5].rows.length===3);ck("250 ms count",p[5].rows[1][2]==="12"&&p[5].rows[1][3]==="48");ck("one second count",p[5].rows[2][3]==="50");ck("counter limitation",p[6].t.includes("cihaz doğruluğu değildir"));ck("no signal",render({...s,main:false})[1].t.includes("sinyali yok"));ck("DC suppressed",render({...s,source:'DC'})[1].t.includes("geçersiz"));ck("off suppressed",render({...s,enabled:false}).length===2);ck("blocked suppressed",render({...s,connection:'wrong'})[1].t.includes("engellendi"));ck("range suppressed",render({...s,frequency:500})[1].t.includes("dışında"));
 const start=runtime.indexOf(" if(d.key==='volt'||d.key==='units'||d.key==='freq'){",runtime.indexOf("conv.append(copy);convert();")),end=runtime.indexOf("\n function draw()",start);if(start<0||end<start)throw Error("exercise anchor");
 const el=(tag,t)=>({tag,textContent:t??'',value:'',children:[],append(...v){this.children.push(...v)},setAttribute(){}});
 const conv=el('div');new Function("d","M","el","conv",runtime.slice(start,end))({key:'freq'},M,el,conv);
 const [heading,choice,answer,check,feedback]=conv.children[0].children;
 ck("five options",choice.children.length===5);choice.value='0';answer.value='20000000';check.onclick();ck("correct conversion",feedback.textContent.startsWith("Doğru."));answer.value='20000';check.onclick();ck("textbook erroneous value rejected",feedback.textContent.startsWith("Tekrar"));choice.value='3';choice.onchange();ck("reset answer",answer.value==='');answer.value='25000';check.onclick();ck("GHz conversion",feedback.textContent.startsWith("Doğru."));answer.value='0x20';check.onclick();ck("invalid input",feedback.textContent.includes("Geçerli sayı"));
 return checks;
}
const fs=require('node:fs');if(require.main===module){if(process.argv.length!==5)throw Error('usage: node test.cjs batch model runtime');console.log(JSON.stringify({pass:verifyPanels(...process.argv.slice(2).map(p=>fs.readFileSync(p,'utf8'))).length}));}module.exports=verifyPanels;
