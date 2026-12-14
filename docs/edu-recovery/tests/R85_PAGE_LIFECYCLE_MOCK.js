'use strict';
function exercise(source,content){
 class E{constructor(tag){this.tag=tag;this.children=[];this.attrs={};this.style={};this.value='';this.checked=false;this.disabled=false;this.hidden=false;this.textContent=''}append(...v){this.children.push(...v)}replaceChildren(...v){this.children=[...v]}setAttribute(k,v){this.attrs[k]=String(v)}addEventListener(){}querySelectorAll(t){return this.children.filter(x=>x?.tag===t)}getContext(){return null}}
 const els=new Map(),get=id=>{if(!els.has(id))els.set(id,new E('div'));return els.get(id)},doc={getElementById:get,createElement:t=>new E(t),createTextNode:s=>s,addEventListener(){},hidden:false},storage={getItem(){return null},setItem(){}};
 const events={},stats={cancel:0,dispose:0,draw:0};let disposed=false;
 const w={EDU_GUIDED_AUDIO:{attach(){},afterCue(){},stop(){stats.cancel++}},EDU_R7_3D:{createWorkshop(){return {draw(){if(!disposed)stats.draw++},dispose(){disposed=true;stats.dispose++}}}},addEventListener(k,fn,options){(events[k]??=[]).push({fn,once:options?.once})}};
 new Function('window',content)(w);new Function('window','document','localStorage',source)(w,doc,storage);
 const results=[],check=(name,ok)=>results.push({name,ok:!!ok}),fire=(k,persisted)=>{for(const x of [...(events[k]||[])]){x.fn({persisted});if(x.once)events[k]=events[k].filter(y=>y!==x)}};
 get('treeTrue').onclick();const sum=get('summary').textContent;const initial={...stats};fire('pagehide',true);check('cache hide preserves renderer',stats.dispose===0);fire('pageshow',true);check('cache restore redraw',stats.draw===initial.draw+1);check('assessment preserved',get('summary').textContent===sum);fire('pagehide',true);fire('pageshow',true);check('second restore redraw',stats.draw===initial.draw+2);check('second cache preserves renderer',stats.dispose===0);fire('pagehide',false);check('terminal disposal',stats.dispose===1);check('cancel on every hide',stats.cancel===initial.cancel+3);return results
}
if(typeof module!=='undefined')module.exports={exercise};
