'use strict';
const fs=require('node:fs');
function test(code){
 const w={EDU_GUIDED_ENGINE:{titles:Array.from({length:9},(_,i)=>'A'+i)}};
 new Function('window',code)(w);
 class N{constructor(tag,doc){this.tagName=tag;this.ownerDocument=doc;this.children=[];this.parentNode=null;this.attrs={};this.hidden=false;this.disabled=false;this.textContent='';const z=new Set();this.classList={add:(...x)=>x.forEach(v=>z.add(v)),toggle:(x,b)=>b?z.add(x):z.delete(x),contains:x=>z.has(x)}}
 append(...xs){for(const x of xs){if(x.parentNode)x.parentNode.children=x.parentNode.children.filter(n=>n!==x);x.parentNode=this;this.children.push(x)}}
 prepend(...xs){this.append(...xs);this.children=[...xs,...this.children.filter(n=>!xs.includes(n))]}
 replaceChildren(...xs){for(const x of this.children)x.parentNode=null;this.children=[];this.append(...xs)}
 setAttribute(k,v){this.attrs[k]=v}}
 const doc={createElement(t){return new N(t,this)}};doc.body=doc.createElement('body');const main=doc.createElement('main');doc.body.append(main);const nodes=Array.from({length:6},()=>doc.createElement('section'));main.append(...nodes);const [host,lab,teacher,goal,assessment,compare]=nodes;const count={stop:0,draw:0,focus:0,advance:0};const ctrl=doc.createElement('button');lab.append(ctrl);ctrl.onclick=()=>count.advance++;
 const ui=w.EDU_GOLDEN_SHELL.mount({host,lab,teacher,goal,assessment,compare,title:'test',source:'s',stopVoice:()=>count.stop++,redraw:()=>count.draw++,focusPart:()=>count.focus++});
 let n=0;const passed=[];function ck(v,k){n++;if(!v)throw Error(k);passed.push(k)}function find(node,cls){if(node.className===cls)return node;for(const c of node.children){const t=find(c,cls);if(t)return t}}
 const st=(stage,i)=>({stage,index:i,completed:Array.from({length:i},(_,k)=>Object.keys(w.EDU_GOLDEN_SHELL.phases)[k]),events:[],notice:'ok',complete:i===9});
 ck(main.classList.contains('shell'),'shared layout');ck(doc.body.classList.contains('first-pilot'),'golden class');ck(lab.children[0]===ctrl,'control identity');ctrl.onclick();ck(count.advance===1,'handler retained');ck(teacher.parentNode.className==='teach card','teacher same node');ck(goal.parentNode.tagName==='details','source retained');ck(assessment.parentNode===compare.parentNode,'extras retained');ck(main.children.length===2,'no duplicate old slots');
 const primary=doc.createElement('button');primary.textContent='go';primary.onclick=()=>count.advance++;
 ui.update(st('goal',0),primary);ck(!find(main,'card').hidden,'welcome shown');ck(find(main,'columns').hidden,'welcome hides live');ck(primary.hidden,'single primary');find(main,'primary').onclick();ck(count.advance===2,'sticky forward delegates');
 ui.update(st('narration',1),null);ck(!find(main,'columns').hidden&&!teacher.parentNode.hidden,'parallel CGI + teacher');ck(count.draw===1,'redraw on reveal');ui.focusPart('x');ui.focusPart('x');ck(count.focus===1,'dedupe focus');
 ui.update(st('experiment',5),null);ck(teacher.parentNode.hidden&&!find(main,'columns').hidden,'practice visual only');ck(count.stop===1,'leaving narration stop');ck(count.draw===2,'practice redraw');find(main,'primary').onclick();ck(count.advance===2,'hidden advance cannot repeat');
 ui.review(0);ck(find(main,'columns').hidden,'read only review');ck(count.stop===2,'review stop');const review=find(main,'stage').children.find(x=>x.children.some(y=>y.textContent==='→ Kaldığım adıma dön'));review.children.at(-1).onclick();ck(!find(main,'columns').hidden&&count.draw===3,'resume redraw');
 ui.update(st('competence',8),null);ck(find(main,'columns').hidden,'quiz no live');ui.update(st(null,9),null);ck(find(main,'columns').hidden,'finish no live');
 let rejected=false;try{w.EDU_GOLDEN_SHELL.mount({host,lab,teacher,goal,assessment,compare})}catch{rejected=true}ck(rejected,'second mount rejected');
 return {checks:n,passed,scope:'mock DOM node identity, event delegation, golden layout phase and review; native NOT_RUN'};
}
const f=process.argv[2]||'docs/edu-recovery/candidates/R125-GOLDEN-V2/golden-shell.js';console.log(JSON.stringify(test(fs.readFileSync(f,'utf8')),null,2));
