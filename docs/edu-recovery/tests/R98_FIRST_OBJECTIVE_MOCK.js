'use strict';
function exercise(source,content,deps){
 class E{constructor(tag){this.tag=tag;this.children=[];this.attrs={};this.style={};this.value='';this.checked=false;this.disabled=false;this.hidden=false;this.textContent=''}append(...v){this.children.push(...v)}replaceChildren(...v){this.children=[...v]}setAttribute(k,v){this.attrs[k]=String(v)}addEventListener(){}querySelectorAll(t){return this.children.filter(x=>x?.tag===t)}getContext(){return null}}
 const els=new Map(),get=id=>{if(!els.has(id))els.set(id,new E('div'));return els.get(id)},doc={getElementById:get,createElement:t=>new E(t),createTextNode:s=>s,addEventListener(){},hidden:false},storage={getItem(){return null},setItem(){}};
 const w={EDU_GUIDED_AUDIO:{attach(){},afterCue(){},stop(){}},addEventListener(){}};
 for(const s of [...deps,content])new Function('window',s)(w);
 new Function('window','document','localStorage',source)(w,doc,storage);
 const results=[],check=(name,ok)=>results.push({name,ok:!!ok}),txt=id=>get(id).textContent,select=i=>{get('labSelect').value=String(i);get('labSelect').onchange()},guess=v=>{get('labPrediction').value=v;get('labPrediction').onchange()},toggle=v=>{get('safeView').checked=v;get('safeView').onchange()},sum=()=>txt('summary');
 check('initial first attempt tally',sum().includes('İlk tahmin: 0 / 0 doğru; 7'));
 const expected=['up','down','down','up','down','up','up'];
 for(let i=0;i<7;i++){select(i);const a=w.EDU_R20_MODEL.scenario(i,false),b=w.EDU_R20_MODEL.scenario(i,true),dir=b.value>a.value?'up':b.value<a.value?'down':'same';check('model direction '+i,dir===expected[i]);guess(i%2===0?'same':dir);check('first assessment '+i,sum().includes('İlk tahmin: '+Math.floor((i+1)/2)+' / '+(i+1)+' doğru'));guess(dir);check('correct current '+i,txt('labFeedback').startsWith('Tahminin modelle uyumlu'));check('first outcome retained '+i,txt('labFeedback').includes(i%2===0?'İlk tahmin: yeniden düşünülmeli.':'İlk tahmin: doğru.'));toggle(true);check('corrected value '+i,txt('labValue').includes('Okunan:')&&txt('labFeedback').includes('İlk:'));if(i%2===0){guess('');check('clear keeps first '+i,txt('labFeedback').includes('İlk tahmin kaydı korunuyor')&&sum().includes('İlk tahmin: '+Math.floor((i+1)/2)+' / '+(i+1)));guess(dir)}}
 check('all latest and first totals separate',sum().includes('7 / 7 değerlendirme')&&sum().includes('7 doğru güncel tahmin')&&sum().includes('İlk tahmin: 3 / 7 doğru'));
 for(let i=0;i<7;i++){select(i);check('restored current state '+i,get('safeView').checked&&get('labPrediction').value===expected[i]);check('restored first result '+i,txt('labFeedback').includes(i%2===0?'İlk tahmin: yeniden düşünülmeli.':'İlk tahmin: doğru.'))}
 check('first objective initially empty',sum().includes('İlk nesnel değerlendirme: 0 / 0 doğru; 14'));
 get('treeTrue').onclick();check('other assessment still counts',sum().includes('1 / 14 nesnel görev doğru'));check('first tree first decision',sum().includes('İlk nesnel değerlendirme: 1 / 1 doğru; 13'));
 get('treeFalse').onclick();get('treeTrue').onclick();check('first path complete',sum().includes('İlk nesnel değerlendirme: 1 / 3 doğru; 11'));
 get('treeReset').onclick();check('tree reset preserves initial',sum().includes('İlk nesnel değerlendirme: 1 / 3 doğru; 11')&&sum().includes('0 / 14 nesnel görev doğru'));
 get('treeTrue').onclick();get('treeTrue').onclick();get('treeTrue').onclick();check('tree retry changes current only',sum().includes('3 / 14 nesnel görev doğru')&&sum().includes('İlk nesnel değerlendirme: 1 / 3 doğru; 11'));
 const L=w.EDU_R20;const gridSelect=i=>{get('gridSelect').value=String(i);get('gridSelect').onchange()},gridSet=(i,v)=>{const e=get('gridCards').children[i].children[0];e.checked=v;e.onchange()},gridCheck=()=>get('gridCheck').onclick();
 gridSelect(0);gridCheck();check('first grid attempt',sum().includes('İlk nesnel değerlendirme: 1 / 4 doğru; 10'));
 const key=L.gridQs[0][0];for(let i=0;i<L.grid.length;i++){const r=L.grid[i];gridSet(i,key==='false'?!r[1]:r[1]&&r[2].includes(key))}
 check('grid editing preserves first',sum().includes('İlk nesnel değerlendirme: 1 / 4 doğru; 10'));gridCheck();check('grid correct retry current only',sum().includes('4 / 14 nesnel görev doğru')&&sum().includes('İlk nesnel değerlendirme: 1 / 4 doğru; 10'));
 gridSelect(1);gridSelect(0);check('grid revisit retains first',sum().includes('İlk nesnel değerlendirme: 1 / 4 doğru; 10')&&sum().includes('4 / 14 nesnel görev doğru'));
 const mc=(i,j)=>get('mc').children[i+1].children.filter(e=>e?.tag==='button')[j].onclick();
 mc(0,(L.mc[0][2]+1)%L.mc[0][1].length);check('first MC attempt',sum().includes('İlk nesnel değerlendirme: 1 / 5 doğru; 9'));mc(0,L.mc[0][2]);check('MC retry current only',sum().includes('5 / 14 nesnel görev doğru')&&sum().includes('İlk nesnel değerlendirme: 1 / 5 doğru; 9'));
 for(let q=1;q<L.gridQs.length;q++){gridSelect(q);const k=L.gridQs[q][0];for(let i=0;i<L.grid.length;i++){const r=L.grid[i];gridSet(i,k==='false'?!r[1]:r[1]&&r[2].includes(k))}gridCheck()}
 for(let i=1;i<L.mc.length;i++)mc(i,L.mc[i][2]);check('full first and current separation',sum().includes('14 / 14 nesnel görev doğru')&&sum().includes('İlk nesnel değerlendirme: 10 / 14 doğru; 0'));check('mini first separate unchanged',sum().includes('İlk tahmin: 3 / 7 doğru')&&sum().includes('7 doğru güncel tahmin'));return results
}
if(typeof module!=='undefined')module.exports={exercise};
