'use strict';
function verifyPanels(batchModel,batchRuntime,measureModel,measureRuntime){
 const w={EDU_CGI:{}};new Function("window",batchModel)(w);new Function("window",measureModel)(w);
 const extract=(src,name,end,M)=>{const a=src.indexOf("function "+name+"("),b=src.indexOf(end,a);if(a<0||b<a)throw Error("panel anchor");return new Function("M","el","table","fmt",src.slice(a,b)+";return "+name)(M,(tag,t)=>({tag,t}),(rows,heads)=>({rows,heads}),n=>String(Math.round(n*1000)/1000))};
 const terms=extract(batchRuntime,"showMeterTerms","function update(){",w.EDU_BATCH_MODEL),volt=extract(measureRuntime,"showVoltageStudy"," function update(){",w.EDU_MEASURE_MODEL);
 const render=(fn,...args)=>{const nodes=[];fn({append(...v){nodes.push(...v)}},...args);return nodes;};
 const out=[],ck=(n,v)=>{if(!v)throw Error(n);out.push(n)};
 const s={meterRange:10,accuracyClass:1.5,resolution:.01};
 const over=render(terms,s,{loads:[{u:12}]});ck("overrange displays OL",over[2].rows[4][1].includes("OL"));ck("overrange no error number",over[2].rows[5][1]==="—"&&over[2].rows[6][1]==="—");
 const normal=render(terms,{...s,meterRange:20},{loads:[{u:12}]});ck("analog accuracy",normal[2].rows[3][1]==="±0.3 V");ck("digital accuracy",normal[2].rows[5][1]==="±0.14 V");
 ck("blocked short",render(terms,s,{warning:"short"})[1].t.includes("engellendi"));
 const v={...w.EDU_MEASURE_MODEL.initial("volt"),enabled:true,source:"AC"};
 const ac=render(volt,v);ck("four switch rows",ac[2].rows.length===4);ck("open load reading and zero current",ac[2].rows[1][2]==="12"&&ac[2].rows[1][4]==="0");ck("floating reading",ac[2].rows[3][2]==="Tanımsız");ck("AC peak",ac[2].rows[0][6]==="16.971");
 ck("DC has no AC peak",render(volt,{...v,source:"DC"})[2].rows.every(r=>r[6]==="—"));ck("off no numerical comparison",render(volt,{...v,enabled:false}).length===2);ck("wrong wiring blocked",render(volt,{...v,connection:"wrong"})[1].t.includes("Hatalı bağlantı"));
 return out;
}
const fs=require('node:fs');if(require.main===module){if(process.argv.length!==6)throw Error('usage: node test.cjs batch-model batch-runtime measure-model measure-runtime');console.log(JSON.stringify({pass:verifyPanels(...process.argv.slice(2).map(p=>fs.readFileSync(p,'utf8'))).length}));}module.exports=verifyPanels;
