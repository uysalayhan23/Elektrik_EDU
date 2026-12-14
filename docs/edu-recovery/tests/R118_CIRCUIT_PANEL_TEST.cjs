'use strict';
function verifyPanel(modelText,runtimeText){
 const window={EDU_CGI:{}};new Function("window",modelText)(window);
 const start=runtimeText.indexOf("function showCircuitDiagnostics(p,s)"),end=runtimeText.indexOf("function update(){",start);if(start<0||end<start)throw Error("panel anchor");
 const show=new Function("M","el","table","fmt",runtimeText.slice(start,end)+";return showCircuitDiagnostics")(window.EDU_BATCH_MODEL,(tag,t)=>({tag,t}),(rows,heads)=>({rows,heads}),n=>String(n));
 const panel=(key,mode,enabled)=>{const nodes=[];show({append(...v){nodes.push(...v)}},{key,mode,enabled,voltage:12,resistance:24});return nodes;};
 const checks=[],ck=(n,v)=>{if(!v)throw Error(n);checks.push(n)};
 const open=panel("elements","open",true);ck("open source and switch show 12 V",open[1].rows[0][1]==="12 V"&&open[1].rows[1][1]==="12 V"&&open[1].rows[3][1]==="0 A");
 ck("open safety warning visible",JSON.stringify(open).includes("enerjisizlik kanıtı değildir"));
 const short=panel("types","short",true);ck("blocked short no measurement table",short.length===2&&short[1].t.includes("sonlu değer yok"));
 const off=panel("types","series",false);ck("unpowered comparison hidden",off.at(-1).t.includes("sanal enerjiyi aç"));
 const on=panel("types","parallel",true);ck("comparison six rows",on.at(-1).rows.length===6);ck("parallel open displayed",on.at(-1).rows[3][4]==="12 V / 0 A (açık arıza)");
 return checks;
}
const fs=require('node:fs');if(require.main===module){if(process.argv.length!==4)throw Error('usage: node test.cjs model runtime');console.log(JSON.stringify({pass:verifyPanel(...process.argv.slice(2).map(p=>fs.readFileSync(p,'utf8'))).length}));}module.exports=verifyPanel;
