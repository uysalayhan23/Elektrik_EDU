const fs=require('fs'),vm=require('vm'),assert=require('assert');
const path=require('path'),root=path.resolve(__dirname,'../../..');const read=p=>fs.readFileSync(path.join(root,p),'utf8');
function test(key,entry=false){
 const nodes=new Map(),events={},mem=new Map(),messages=[];let reference=null;
 const mk=(tag='div')=>{let n={tagName:tag.toUpperCase(),children:[],childNodes:[],style:{setProperty(){}},dataset:{},classList:{add(){},toggle(){}},value:'',checked:false,disabled:false,hidden:false,textContent:'',attributes:{},append(...xs){this.children.push(...xs);for(const x of xs)if(typeof x==='object'){x.parentElement=this;if(x.id)nodes.set(x.id,x)}},replaceChildren(...xs){this.children=[];this.append(...xs)},setAttribute(k,v){this.attributes[k]=v},getAttribute(k){return this.attributes[k]},contains(){return false},after(...ns){this.parentElement?.append(...ns)},insertBefore(n){this.append(n);if(n.id)nodes.set(n.id,n)},focus(){},showModal(){this.open=true},close(){this.open=false},querySelector(){return mk('h3')},querySelectorAll(){return []},addEventListener(){},click(){if(!this.disabled)this.onclick?.()},set innerHTML(s){this.html=s;if(!s.startsWith('<svg'))parse(s)},get options(){return this.children.filter(c=>c.tagName==='OPTION')},get childElementCount(){return this.children.length}};return n};
 function parse(s){const stack=[mk('root')];for(const m of s.matchAll(/<(\/?)([\w-]+)\b([^>]*)>/g)){const [_,close,tag,attrs]=m;if(close){if(stack.length>1)stack.pop();continue;}const n=mk(tag),id=attrs.match(/\bid="([^"]+)"/)?.[1];if(id)n.id=id;if(attrs.includes('edu-narration-reference'))reference=n;n.checked=/\bchecked\b/.test(attrs);n.disabled=/\bdisabled\b/.test(attrs);stack.at(-1).append(n);if(!['input','br','img','link','meta'].includes(tag))stack.push(n);}}
 const doc={body:mk('body'),head:mk('head'),documentElement:mk('html'),currentScript:{src:'file:///edu/app/lesson-shell/common-workspace-adapter.js'},readyState:'complete',write:parse,createElement:mk,createElementNS:(_,tag)=>mk(tag),createTextNode:t=>({textContent:t}),getElementById:id=>nodes.get(id)||null,querySelectorAll:()=>[],querySelector:s=>s==='.edu-narration-reference'?reference:null,addEventListener(){}};
 doc.body.querySelector=()=>null;
 const parent={postMessage:m=>messages.push(m)};
 const ctx={document:doc,location:{search:'?lesson='+key+(entry?'&entry=edu9-tee-u4-app'+(key==='amp'?'3':'2'):''),pathname:'/edu/app/measurement/lesson.html'},URLSearchParams,URL,console,localStorage:{getItem:k=>mem.get(k)??null,setItem:(k,v)=>mem.set(k,v)},parent,addEventListener:(t,f)=>(events[t]??=[]).push(f),setInterval(){},queueMicrotask:f=>f(),MutationObserver:class{observe(){}},speechSynthesis:{addEventListener(){},getVoices(){return []}},EDU_FIRST_VOICE:{tolga:()=>null},EDU_CGI:{},EDU_R28_PBR:{presets:{},create:()=>({draw(){ctx.draws++}})},draws:0};
 ctx.window=ctx;vm.createContext(ctx);const run=(p,src)=>vm.runInContext(src??read(p),ctx,{filename:p});
 for(const p of ['app/lesson-shell/components.js','app/lesson-shell/measurement-template.js','app/batch/models.js','app/measurement/content.js','app/measurement/models.js','app/guided-audio/registry.js'])run(p);
 ctx.EDU_AUDIO_CONTEXT=ctx.EDU_GUIDED_REGISTRY.contextForPage('measurement',key);
 run('app/guided-audio/adapter.js');
 const d=ctx.EDU_MEASURE.find(x=>x.key===key); if(!d)throw Error('bad key');
 // Simulate native select defaults; the runtime normally uses real option selection.
 const cue=nodes.get('cue');cue.value='0';
 run('app/measurement/runtime.js');
 assert.equal(typeof nodes.get('speak').onclick,'function');
 assert.equal(typeof nodes.get('stopVoice').onclick,'function');
 assert(nodes.get('guidedCount').textContent.includes('1 / '));
 if(d.kind!=='review')assert(ctx.draws>0);
 // The actual guided adapter must move between paragraphs, even without a voice installed.
 const old=nodes.get('guidedCount').textContent;nodes.get('guidedNext').click();assert.notEqual(nodes.get('guidedCount').textContent,old);
 nodes.get('guidedPrevious').click();assert.equal(nodes.get('guidedCount').textContent,old);
 nodes.get('stopVoice').onclick();assert.equal(nodes.get('voiceStatus').textContent,'Anlatım durduruldu.');
 if(key==='volt'){
  assert(nodes.get('schematic').html.includes('data-type="meter"'));
  assert.equal(doc.body.dataset.eduGoldVolt,'true');
  const checks=nodes.get('safety').children.filter(x=>x.tagName==='LABEL').map(x=>x.children[0]);checks.forEach(x=>{x.checked=true;x.onchange()});
  const energy=nodes.get('controls').children.find(x=>x.tagName==='BUTTON');energy.click();assert(nodes.get('schematic').html.includes('I = 0,5 A'));
  const load=nodes.get('controls').children.find(x=>x.textContent.startsWith('S2 ·')).children[0];load.checked=false;load.onchange();assert(nodes.get('schematic').html.includes('U = 12 V  ·  I = 0 A'));
  nodes.get('controls').children.find(x=>x.textContent==='Ölçümü kaydet').click();
  assert.equal(JSON.parse(mem.get('Elektrik_EDU:'+d.id+':measure:v1')).observations.length,1);
  const connection=nodes.get('controls').children.find(x=>x.textContent.startsWith('Ölçüm bağlantısı')).children[0];connection.value='wrong';connection.onchange();assert(energy.disabled);assert(nodes.get('schematic').html.includes('Bağlı değil'));
  while(!nodes.get('guidedNext').disabled)nodes.get('guidedNext').click();nodes.get('eduAssessmentOpen').onclick();assert(nodes.get('edu-assessment-dialog').open);nodes.get('edu-assessment-close').onclick();assert(!nodes.get('edu-assessment-dialog').open);
  nodes.get('note').value='Korunan öğrenci notu';nodes.get('note').oninput();assert.equal(JSON.parse(mem.get('Elektrik_EDU:'+d.id+':measure:v1')).note,'Korunan öğrenci notu');
  if(entry)assert(nodes.get('title').textContent.includes('Uygulama 4.2'));
 }
 if(key==='amp'){
  assert.equal(doc.body.dataset.eduGoldAmp,'true');assert(nodes.get('schematic').html.includes('data-type="meter"'));
  const checks=nodes.get('safety').children.filter(x=>x.tagName==='LABEL').map(x=>x.children[0]);checks.forEach(x=>{x.checked=true;x.onchange()});
  const energy=nodes.get('controls').children.find(x=>x.tagName==='BUTTON');energy.click();assert(nodes.get('schematic').html.includes('0,5 + 0 = 0,5 A'));
  const load2=nodes.get('controls').children.find(x=>x.textContent.startsWith('S3 ·')).children[0];load2.checked=true;load2.onchange();assert(nodes.get('schematic').html.includes('0,5 + 0,5 = 1 A'));
  nodes.get('controls').children.find(x=>x.textContent==='Ölçümü kaydet').click();assert.equal(JSON.parse(mem.get('Elektrik_EDU:'+d.id+':measure:v1')).observations.length,1);
  const load1=nodes.get('controls').children.find(x=>x.textContent.startsWith('S2 ·')).children[0];load1.checked=false;load1.onchange();assert(nodes.get('schematic').html.includes('0 + 0,5 = 0,5 A'));
  const connection=nodes.get('controls').children.find(x=>x.textContent.startsWith('Ölçüm bağlantısı')).children[0];connection.value='wrong';connection.onchange();assert(energy.disabled);assert(nodes.get('schematic').html.includes('Devreden ayrıldı'));
  while(!nodes.get('guidedNext').disabled)nodes.get('guidedNext').click();nodes.get('eduAssessmentOpen').onclick();assert(nodes.get('edu-assessment-dialog').open);nodes.get('edu-assessment-close').onclick();assert(!nodes.get('edu-assessment-dialog').open);
  nodes.get('note').value='Akım gözlem notu';nodes.get('note').oninput();assert.equal(JSON.parse(mem.get('Elektrik_EDU:'+d.id+':measure:v1')).note,'Akım gözlem notu');
  if(entry)assert(nodes.get('title').textContent.includes('Uygulama 4.3'));
 }
 return {key,draws:ctx.draws,voiceStatus:nodes.get('voiceStatus').textContent};
}
for(const key of ['volt','amp','units','clamp','freq','watt','cos'])console.log('runtime stub',JSON.stringify(test(key)));console.log('runtime stub application',JSON.stringify(test('volt',true)));console.log('runtime stub application',JSON.stringify(test('amp',true)));
