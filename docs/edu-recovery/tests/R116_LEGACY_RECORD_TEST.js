'use strict';
function legacyTests(nb,cmp,rt,model,content){
 class E{constructor(tag){this.tag=tag;this.children=[];this.attrs={};this.style={};this.value='';this.checked=false;this.disabled=false;this.hidden=false;this.textContent=''}append(...v){this.children.push(...v)}replaceChildren(...v){this.children=[...v];this.value=''}setAttribute(k,v){this.attrs[k]=String(v)}addEventListener(){}scrollIntoView(){}focus(){}querySelectorAll(t){return this.children.filter(x=>x?.tag===t)}}
 const els=new Map(),get=id=>{if(!els.has(id))els.set(id,new E('div'));return els.get(id)},doc={getElementById:get,createElement:t=>new E(t),createTextNode:s=>s,addEventListener(){},hidden:false},w={addEventListener(){},EDU_GUIDED_AUDIO:{attach(){},afterCue(){},stop(){}},EDU_R28_PBR:{presets:{perspective:{yaw:0,pitch:0,ortho:false}},create(){return {draw(){return true},dispose(){}}}}};
 const mem=new Map(),storage={getItem:k=>mem.get(k)??null,setItem:(k,v)=>mem.set(k,v),removeItem:k=>mem.delete(k)};w.localStorage=storage;
 for(const s of [model,content,nb])new Function('window',s)(w);new Function('window','document',cmp)(w,doc);
 const M=w.EDU_R28_MODEL,N=w.EDU_R28_NOTEBOOK,C=w.EDU_R28_STUDY_COMPARE,D=w.EDU_R28,b=N.create(M,D,storage),results=[],check=(name,fn)=>{try{results.push({name,ok:!!fn()})}catch{results.push({name,ok:false})}},reject=fn=>{try{fn();return false}catch{return true}};
 const initial={...M.initial(),flags:Array(6).fill(true)},a=M.tick(initial,100),z=M.tick({...initial,pitch:2},100);b.add(a);b.add(z);const data=b.state(),legacy={...data.records[0],turns:data.records[0].turns-1e-10},exact=data.records[0],second=data.records[1];data.records=[legacy,exact,second];data.notes[0]='Özgün tarihsel not';const raw=JSON.stringify(data);
 check('historical raw numeric value retained',()=>b.parse(raw).records[0].turns===legacy.turns);b.replace(b.parse(raw));const preserved=b.export();
 check('legacy roundtrip and note preserved',()=>b.parse(preserved).notes[0]===data.notes[0]&&b.parse(preserved).records[0].turns===legacy.turns);
 check('valid exact pair compares',()=>!C.compare(exact,second).error);
 check('legacy pair rejected',()=>!!C.compare(legacy,second).error);
 check('legacy prediction cannot match',()=>!C.match({pitch:legacy.pitch,target:legacy.target},legacy));
 check('exact prediction matches',()=>C.match({pitch:exact.pitch,target:exact.target},exact));
 check('null model add rejected',()=>b.add(null)===false);
 check('undefined model add rejected',()=>b.add(undefined)===false);
 check('sparse direct record replacement rejected',()=>{const x=b.state();x.records=Array(3);return reject(()=>b.replace(x))&&b.export()===preserved});
 if(b.export()!==preserved)b.replace(b.parse(preserved));
 check('sparse direct note replacement rejected',()=>{const x=b.state();delete x.notes[1];return reject(()=>b.replace(x))&&b.export()===preserved});
 if(b.export()!==preserved)b.replace(b.parse(preserved));
 new Function('window','document','requestAnimationFrame','cancelAnimationFrame',rt)(w,doc,()=>1,()=>{});
 check('historical record labeled in summary',()=>get('records').textContent.includes('eski, tamamlanmamış kayıt'));
 check('historical record labeled in table',()=>get('studyRows').children[0].children.some(x=>x.textContent.includes('Eski, tamamlanmamış kayıt')));
 const A=get('compareRecordA'),B=get('compareRecordB');check('historical option disabled and labeled',()=>A.children[1].disabled&&A.children[1].textContent.includes('Eski, tamamlanmamış kayıt'));
 check('exact options remain selectable',()=>!A.children[2].disabled&&!A.children[3].disabled);
 A.value='0';B.value='2';A.onchange();check('forced legacy pair blocks comparison',()=>get('compareShow').disabled);
 A.value='1';B.value='2';A.onchange();check('exact comparison still enabled',()=>!get('compareShow').disabled);
 check('historic data byte values not silently changed',()=>JSON.parse(storage.getItem(N.key)).records[0].turns===legacy.turns);
 return results;
}
module.exports={legacyTests};
