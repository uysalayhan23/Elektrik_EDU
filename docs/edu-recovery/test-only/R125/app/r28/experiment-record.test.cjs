'use strict';
const fs=require('node:fs'),path=require('node:path');const read=n=>fs.readFileSync(path.join(__dirname,n),'utf8');
const verify=function verify(src,model,pbr,content){
const w={EDU_GUIDED_AUDIO:{stop(){},afterCue(){},attach(){}},addEventListener(){}};for(const x of [model,pbr,content])new Function("window",x)(w);
const nodes=new Map();function node(tag){return {tag,children:[],textContent:"",value:"",checked:false,disabled:false,append(...x){this.children.push(...x)},addEventListener(){},setAttribute(){}}}
const d={getElementById(id){if(!nodes.has(id))nodes.set(id,node(id));return nodes.get(id)},createElement:node,createTextNode:s=>s,addEventListener(){}};w.EDU_R28_PBR.create=()=>({draw(){}});let id=0,queue=new Map(),time=0;const request=f=>{queue.set(++id,f);return id},cancel=i=>queue.delete(i);new Function("window","document","cancelAnimationFrame","requestAnimationFrame",src)(w,d,cancel,request);
const $=d.getElementById,click=id=>{if($(id).disabled)return false;$(id).onclick();return true},flags=()=>{for(const l of $("flags").children){l.children[0].checked=true;l.children[0].onchange()}},choose=(label,val)=>{const n=$("controls").children.find(x=>x.tag==="label"&&x.textContent===label+" ").children[0];if(n.disabled)throw Error("disabled "+label);n.value=String(val);n.onchange()},complete=()=>{let n=0;while(!$("step").disabled&&n++<40)click("step");if(n===0||n>=40)throw Error("step count");},advance=(count)=>{for(let i=0;i<count&&queue.size;i++){const batch=[...queue];queue.clear();time+=80;for(const [id,f] of batch)f(time)}},reverse=()=>{if(!click("reverse"))throw Error("reverse disabled");advance(300);if(queue.size||!$("reverse").disabled||$("step").disabled)throw Error("not at zero")},count=()=>($("records").textContent.match(/tur,/g)||[]).length;
flags();complete();if(!click("record")||count()!==1)throw Error("first record");const duplicateBlocked=!click("record")&&count()===1;
click("reverse");advance(8);click("pause");complete();const partialBlocked=!click("record")&&count()===1;
reverse();choose("Adım (temsili mm)",2);choose("Hedef ilerleme (mm)",3);complete();const secondEnabled=!$("record").disabled,second=click("record");const secondCount=count(),secondText=$("records").textContent;
click("reset");flags();complete();const afterReset=click("record"),finalCount=count();
return {duplicateBlocked,partialBlocked,secondEnabled,second,secondCount,secondText,afterReset,finalCount,pass:duplicateBlocked&&partialBlocked&&secondEnabled&&second&&secondCount===2&&secondText.includes("1.500 tur, 3.000 mm")&&afterReset&&finalCount===3}
};
const r=verify(read('runtime.js'),read('model.js'),read('pbr.js'),read('content.js'));console.log(JSON.stringify(r,null,2));if(!r.pass)process.exitCode=1;
