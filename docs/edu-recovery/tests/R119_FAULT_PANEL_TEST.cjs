'use strict';
function verifyPanels(modelText,runtimeText){
 const window={EDU_CGI:{}};new Function("window",modelText)(window);
 const start=runtimeText.indexOf("function showFaultStudy(p,s)"),end=runtimeText.indexOf("function update(){",start);if(start<0||end<start)throw Error("panel anchor");
 const panels=new Function("M","el","table","fmt",runtimeText.slice(start,end)+";return {showFaultStudy,showQuantityStudy,showMeterChoice}")(window.EDU_BATCH_MODEL,(tag,t)=>({tag,t}),(rows,heads)=>({rows,heads}),n=>String(n));
 const render=(fn,s)=>{const nodes=[];panels[fn]({append(...v){nodes.push(...v)}},s);return nodes;};
 const checks=[],ck=(n,v)=>{if(!v)throw Error(n);checks.push(n);};
 const s={sw:[true,false,false,false,true],fault:'L5',enabled:true};
 ck("fault none no panel",render("showFaultStudy",{...s,fault:'none'}).length===0);
 ck("fault off no results",render("showFaultStudy",{...s,enabled:false}).length===3);
 const f=render("showFaultStudy",s);ck("L5 fault five rows",f[2].rows.length===5&&f[2].rows[4][2]==="0 W"&&f[2].rows[4][4]==="Açık arıza");ck("baseline clearly separate",f[1].t.includes("3D sahne"));
 const q=render("showQuantityStudy",{voltage:6,resistance:48,mode:'series',enabled:true,hours:.5,hz:25});
 ck("small kWh retained",q[1].rows[5][1]==="0,0001875");ck("AC separate period",q.at(-1).t.includes("25 Hz → 40 ms"));
 ck("blocked DC",render("showQuantityStudy",{voltage:6,resistance:48,mode:'short',enabled:false,hours:1,hz:50})[1].t.includes("bloke"));
 ck("wrong mode feedback",render("showMeterChoice",{task:'res',instrument:'multi',meterMode:'AC'}).at(-1).t.includes("Ölçüm türü uygun değil"));
 ck("right mode feedback",render("showMeterChoice",{task:'res',instrument:'multi',meterMode:'OFF'}).at(-1).t.includes("Uygun örnek seçim"));
 ck("wrong instrument feedback",render("showMeterChoice",{task:'dcU',instrument:'amp',meterMode:'DC'}).at(-1).t.includes("Alet işlevi uygun değil"));
 return checks;
}
const fs=require('node:fs');if(require.main===module){if(process.argv.length!==4)throw Error('usage: node test.cjs model runtime');console.log(JSON.stringify({pass:verifyPanels(...process.argv.slice(2).map(p=>fs.readFileSync(p,'utf8'))).length}));}module.exports=verifyPanels;
