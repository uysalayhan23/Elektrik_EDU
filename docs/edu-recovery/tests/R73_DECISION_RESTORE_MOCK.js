'use strict';
function exercise(kind,source,content){
const results=[];function check(name,ok){results.push({name,ok:!!ok})}
class Element{constructor(tag){this.tag=tag;this.children=[];this.attrs={};this.dataset={};this.style={};this.value='';this.checked=false;this.disabled=false;this.hidden=false;this.className='';this.textContent=''}append(...v){this.children.push(...v)}replaceChildren(...v){this.children=[...v]}setAttribute(k,v){this.attrs[k]=String(v)}getAttribute(k){return this.attrs[k]??null}addEventListener(){}querySelectorAll(tag){return this.children.filter(e=>e?.tag===tag)}}
const elements=new Map(),get=id=>{if(!elements.has(id))elements.set(id,new Element('div'));return elements.get(id)},doc={getElementById:get,createElement:t=>new Element(t),createTextNode:s=>s,addEventListener(){},hidden:false},storage={getItem(){return null},setItem(){}};
let drawn=null;const renderer={draw(s){drawn={...s}},dispose(){}},w={EDU_GUIDED_AUDIO:{attach(){},afterCue(){},stop(){}},EDU_R5_3D:{createWorkshop(){return renderer}},EDU_R6_3D:{createWorkshop(){return renderer}},addEventListener(){},matchMedia(){return {matches:false}}};
new Function('window',content)(w);new Function('window','document','localStorage','requestAnimationFrame','cancelAnimationFrame',source)(w,doc,storage,()=>1,()=>{});
const risk=kind==='r5',items=risk?w.EDU_R5_RISKS:w.EDU_R6_LESSON.steps,nav=get(risk?'riskList':'steps'),choices=get(risk?'decision':'choice'),feedback=get('feedback'),progress=get('progress');
function pick(i){nav.children[i].onclick()}
function idx(i,good){const row=items[i];return risk?choices.children.findIndex(x=>x.textContent===(good?row.action:row.wrong)):row.choices.findIndex(x=>x[1]===good)}
for(let i=0;i<items.length;i++){pick(i);const wrong=idx(i,false);choices.children[wrong].onclick();const wrongMessage=feedback.textContent;check(i+': wrong feedback',feedback.className==='warn'&&drawn?.reviewed===false);pick((i+1)%items.length);pick(i);check(i+': restore wrong',choices.children[wrong]?.getAttribute('aria-pressed')==='true'&&feedback.textContent===wrongMessage&&feedback.className==='warn'&&drawn?.reviewed===false);const right=idx(i,true);choices.children[right].onclick();const rightMessage=feedback.textContent;check(i+': right feedback',feedback.className==='good'&&drawn?.reviewed===true);pick((i+1)%items.length);pick(i);check(i+': restore right',choices.children[right]?.getAttribute('aria-pressed')==='true'&&feedback.textContent===rightMessage&&feedback.className==='good'&&drawn?.reviewed===true);check(i+': progress correct',progress.textContent.startsWith((i+1)+' / '+items.length))}
return results}

if(typeof module!=='undefined')module.exports={exercise};
