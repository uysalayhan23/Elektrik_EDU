'use strict';
function verifyPanels(batch,model,runtime){
 const w={EDU_CGI:{}};new Function("window",batch)(w);new Function("window",model)(w);
 const a=runtime.indexOf("function showPowerStudy("),b=runtime.indexOf(" function update(){",a);if(a<0||b<a)throw Error("anchor");
 const M=w.EDU_MEASURE_MODEL,fmt=n=>String(Math.round(n*1000)/1000),svg=(tag,attrs,t)=>({tag,attrs,t,children:[],append(...v){this.children.push(...v)}}),show=new Function("M","el","table","fmt","svg",runtime.slice(a,b)+";return showPowerStudy")(M,(tag,t)=>({tag,t}),(rows,heads)=>({rows,heads}),fmt,svg);
 const render=s=>{const nodes=[];show({append(...v){nodes.push(...v)}},s);return nodes;};
 const checks=[],ck=(n,v)=>{if(!v)throw Error(n);checks.push(n)};
 const s={...M.initial('watt'),enabled:true,source:'AC',resistance:12,xRatio:.75},p=render(s);
 ck("four cases",p[2].rows.length===4);
 ck("positive reactive",p[2].rows[2][2]==="7.68"&&p[2].rows[2][3]==="5.76"&&p[2].rows[2][4]==="9.6");
 ck("negative reactive",p[2].rows[3][3]==="-5.76");
 ck("average matches active",p[2].rows[2][7]==="7.68");
 const g=p.find(x=>x.tag==='svg');ck("triangle accessible",g.attrs['aria-label'].includes("5.76 var"));
 ck("inductive upward",g.children[3].attrs.y2<g.children[3].attrs.y1);
 const cap=render({...s,xRatio:-.75}).find(x=>x.tag==='svg');ck("capacitive downward",cap.children[3].attrs.y2>cap.children[3].attrs.y1);
 const rows=p.filter(x=>x.rows).at(-1).rows;ck("two application rows",rows.length===2);ck("calculation matches",rows[0][4]===rows[1][6]&&rows[0][2]===rows[1][3]);ck("pens ampere unit",p.at(-1).t.includes("birimi A"));
 const dc=render({...s,source:'DC'});ck("DC no triangle or AC application",!dc.some(x=>x.tag==='svg')&&dc.filter(x=>x.rows).length===1);
 const zero=render({...s,load1:false});ck("zero no triangle",!zero.some(x=>x.tag==='svg'));ck("zero PF undefined",zero.at(-2).t.includes("tanımsız"));
 ck("off",render({...s,enabled:false}).length===2);ck("main open",render({...s,main:false})[1].t.includes("S1 açık"));ck("blocked",render({...s,connection:'wrong'})[1].t.includes("engellendi"));
 const start=runtime.indexOf(" if(d.key==='volt'||d.key==='units'||d.key==='freq'||d.key==='watt'){",runtime.indexOf("conv.append(copy);convert();")),end=runtime.indexOf("\n function draw()",start);if(start<0||end<start)throw Error("exercise anchor");
 const el=(tag,t)=>({tag,textContent:t??'',value:'',children:[],append(...v){this.children.push(...v)},setAttribute(){}});
 const conv=el('div');new Function("d","M","el","conv",runtime.slice(start,end))({key:'watt'},M,el,conv);
 const [heading,choice,answer,check,feedback]=conv.children[0].children;
 ck("five options",choice.children.length===5);choice.value='0';answer.value='3500';check.onclick();ck("correct conversion",feedback.textContent.startsWith("Doğru."));answer.value='3,5';check.onclick();ck("wrong rejected",feedback.textContent.startsWith("Tekrar"));choice.value='3';choice.onchange();ck("reset answer",answer.value==='');answer.value='0,5';check.onclick();ck("decimal comma",feedback.textContent.startsWith("Doğru."));answer.value='0x20';check.onclick();ck("invalid input",feedback.textContent.includes("Geçerli sayı"));
 return checks;
}
const fs=require('node:fs');if(require.main===module){if(process.argv.length!==5)throw Error('usage: node test.cjs batch model runtime');console.log(JSON.stringify({pass:verifyPanels(...process.argv.slice(2).map(p=>fs.readFileSync(p,'utf8'))).length}));}module.exports=verifyPanels;
