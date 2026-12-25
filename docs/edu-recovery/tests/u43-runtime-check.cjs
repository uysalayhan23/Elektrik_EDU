const fs=require('fs'),vm=require('vm'),assert=require('assert');
const path=require('path'),root=path.resolve(__dirname,'../../..');const read=p=>fs.readFileSync(path.join(root,p),'utf8');
function test(key,entry=false){
 const nodes=new Map(),events={},mem=new Map(),messages=[];let reference=null;
 const mk=(tag='div')=>{let n={tagName:tag.toUpperCase(),children:[],childNodes:[],style:{setProperty(){}},dataset:{},classList:{add(){},toggle(){}},value:'',checked:false,disabled:false,hidden:false,textContent:'',attributes:{},append(...xs){this.children.push(...xs);for(const x of xs)if(typeof x==='object'){x.parentElement=this;if(x.id)nodes.set(x.id,x)}},replaceChildren(...xs){this.children=[];this.append(...xs)},setAttribute(k,v){this.attributes[k]=v},getAttribute(k){return this.attributes[k]},contains(){return false},after(...ns){this.parentElement?.append(...ns)},insertBefore(n){this.append(n);if(n.id)nodes.set(n.id,n)},focus(){},showModal(){this.open=true},close(){this.open=false},querySelector(){return mk('h3')},querySelectorAll(){return []},addEventListener(){},click(){if(!this.disabled)this.onclick?.()},set innerHTML(s){this.html=s;if(!s.startsWith('<svg'))parse(s)},get options(){return this.children.filter(c=>c.tagName==='OPTION')},get childElementCount(){return this.children.length}};return n};
 function parse(s){const stack=[mk('root')];for(const m of s.matchAll(/<(\/?)([\w-]+)\b([^>]*)>/g)){const [_,close,tag,attrs]=m;if(close){if(stack.length>1)stack.pop();continue;}const n=mk(tag),id=attrs.match(/\bid="([^"]+)"/)?.[1];if(id)n.id=id;if(attrs.includes('edu-narration-reference'))reference=n;n.checked=/\bchecked\b/.test(attrs);n.disabled=/\bdisabled\b/.test(attrs);stack.at(-1).append(n);if(!['input','br','img','link','meta'].includes(tag))stack.push(n);}}
 const doc={body:mk('body'),head:mk('head'),documentElement:mk('html'),currentScript:{src:'file:///edu/app/lesson-shell/common-workspace-adapter.js'},readyState:'complete',write:parse,createElement:mk,createElementNS:(_,tag)=>mk(tag),createTextNode:t=>({textContent:t}),getElementById:id=>nodes.get(id)||null,querySelectorAll:()=>[],querySelector:s=>s==='.edu-narration-reference'?reference:null,addEventListener(){}};
 doc.body.querySelector=()=>null;
 const parent={postMessage:m=>messages.push(m)};
 const ctx={document:doc,location:{search:'?lesson='+key+(entry==='overview'?'&entry=edu9-tee-4-6':entry?'&entry=edu9-tee-u4-app'+(key==='cos'?'5':key==='freq'?'4':key==='amp'?'3':'2'):''),pathname:'/edu/app/measurement/lesson.html'},URLSearchParams,URL,console,localStorage:{getItem:k=>mem.get(k)??null,setItem:(k,v)=>mem.set(k,v)},parent,addEventListener:(t,f)=>(events[t]??=[]).push(f),setInterval(){},queueMicrotask:f=>f(),MutationObserver:class{observe(){}},speechSynthesis:{addEventListener(){},getVoices(){return []}},EDU_FIRST_VOICE:{tolga:()=>null},EDU_CGI:{},EDU_R28_PBR:{presets:{},create:()=>({draw(s){ctx.draws++;ctx.lastState={...s}}})},draws:0};
 ctx.window=ctx;vm.createContext(ctx);const run=(p,src)=>vm.runInContext(src??read(p),ctx,{filename:p});
 for(const p of ['app/lesson-shell/components.js','app/lesson-shell/measurement-template.js','app/batch/models.js','app/measurement/content.js','app/measurement/models.js','app/guided-audio/registry.js'])run(p);
 ctx.EDU_AUDIO_CONTEXT=ctx.EDU_GUIDED_REGISTRY.contextForPage('measurement',key);
 run('app/guided-audio/adapter.js');
 const d=ctx.EDU_MEASURE.find(x=>x.key===key); if(!d)throw Error('bad key');
 // Simulate native select defaults; the runtime normally uses real option selection.
 const cue=nodes.get('cue');cue.value='0';
 if(['units','clamp','freq','watt','cos'].includes(key))mem.set('Elektrik_EDU:'+d.id+':measure:v1',JSON.stringify({version:1,lesson:d.id,answers:{0:0},note:'Önceki ders notu',observations:[ctx.EDU_MEASURE_MODEL.snapshot(ctx.EDU_MEASURE_MODEL.initial(key))]}));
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
 if(key==='units'){
  assert.equal(doc.body.dataset.eduGoldUnits,'true');assert(nodes.get('lessonHeading'));assert(nodes.get('edu-stage-caption'));
  assert.equal(nodes.get('note').value,'Önceki ders notu');assert.equal(nodes.get('score').textContent,'1 / 8 doğru (ana sorular)');
  assert(nodes.get('schematic').html.includes('data-type="meter"'));
  const checks=nodes.get('safety').children.filter(x=>x.tagName==='LABEL').map(x=>x.children[0]);checks.forEach(x=>{x.checked=true;x.onchange()});
  const ctl=nodes.get('controls').children,energy=ctl.find(x=>x.tagName==='BUTTON'),unit=ctl.find(x=>x.textContent.startsWith('Gösterim birimi')).children[0];
  energy.click();assert(ctx.lastState.enabled);assert(nodes.get('schematic').html.includes('0,5 A'));
  for(const [u,label] of [['mA','500 mA'],['µA','500.000 µA'],['kA','0,0005 kA'],['A','0,5 A']]){unit.value=u;unit.onchange();assert(ctx.lastState.enabled);assert.equal(ctx.lastState.displayUnit,u);assert(nodes.get('schematic').html.includes(label));assert.equal(nodes.get('measure').children[0].textContent,'Sanal gösterge: '+label)}
  unit.value='mA';unit.onchange();
  const conv=nodes.get('conversion').children,cv=conv.find(x=>x.tagName==='INPUT'),from=conv.find(x=>x.textContent.startsWith('Birim ')).children[0],to=conv.find(x=>x.textContent.startsWith('Hedef ')).children[0],copy=conv.find(x=>x.tagName==='BUTTON');
  to.value='µA';copy.click();assert.equal(cv.value,'500');assert.equal(from.value,'mA');assert(nodes.get('conversionResult').textContent.includes('× 1000 = 500.000 µA'));
  cv.value='320';from.value='µA';to.value='A';cv.oninput();assert(nodes.get('conversionResult').textContent.includes('÷ 1000 ÷ 1000 = 0,00032 A'));assert.equal(ctx.lastState.displayUnit,'mA');
  cv.value='invalid';cv.oninput();assert(nodes.get('conversionResult').textContent.includes('Geçerli sayı'));
  ctl.find(x=>x.textContent.startsWith('S3 ·')).children[0].checked=true;ctl.find(x=>x.textContent.startsWith('S3 ·')).children[0].onchange();assert.equal(nodes.get('measure').children[0].textContent,'Sanal gösterge: 1.000 mA');
  ctl.find(x=>x.textContent==='Ölçümü kaydet').click();const saved=JSON.parse(mem.get('Elektrik_EDU:'+d.id+':measure:v1'));assert.equal(saved.observations.length,2);assert.equal(saved.note,'Önceki ders notu');assert.equal(saved.answers[0],0);assert(!('displayUnit' in saved.observations[1]));
  const connection=ctl.find(x=>x.textContent.startsWith('Ölçüm bağlantısı')).children[0];connection.value='wrong';connection.onchange();assert(energy.disabled&&copy.disabled);assert(nodes.get('schematic').html.includes('Ölçüm yok'));
  ctl.find(x=>x.textContent==='Yeni sanal deney').click();assert.equal(unit.value,'A');assert(!ctx.lastState.enabled);
  while(!nodes.get('guidedNext').disabled)nodes.get('guidedNext').click();nodes.get('eduAssessmentOpen').onclick();assert(nodes.get('edu-assessment-dialog').open);nodes.get('edu-assessment-close').onclick();assert(!nodes.get('edu-assessment-dialog').open);
 }
 if(key==='clamp'){
  assert.equal(doc.body.dataset.eduGoldClamp,'true');assert(nodes.get('lessonHeading'));assert(nodes.get('edu-stage-caption'));
  assert.equal(nodes.get('note').value,'Önceki ders notu');assert.equal(nodes.get('score').textContent,(d.questions[0][2]===0?'1':'0')+' / 7 doğru (ana sorular)');
  const checks=nodes.get('safety').children.filter(x=>x.tagName==='LABEL').map(x=>x.children[0]);checks.forEach(x=>{x.checked=true;x.onchange()});
  const ctl=nodes.get('controls').children,energy=ctl.find(x=>x.tagName==='BUTTON'),sensor=ctl.find(x=>x.textContent.startsWith('Pens algılayıcı')).children[0],jaw=ctl.find(x=>x.textContent.startsWith('Çene içi')).children[0],source=ctl.find(x=>x.textContent.startsWith('Kaynak türü')).children[0];
  const M=ctx.EDU_MEASURE_MODEL,view=()=>M.calc(ctx.lastState),readout=()=>nodes.get('measure').children[0].textContent,choose=(el,v)=>{el.value=v;el.onchange()};
  energy.click();assert.equal(view().I,.5);assert.equal(readout(),'Sanal gösterge: 0,5 A');assert(nodes.get('schematic').html.includes('data-sense-count="1"'));
  choose(sensor,'ct');assert(ctx.lastState.enabled);assert.equal(view().reading,.5);
  choose(jaw,'both');assert(ctx.lastState.enabled);assert.equal(view().I,.5);assert.equal(readout(),'Sanal gösterge: 0 A');assert(nodes.get('schematic').html.includes('data-sense-count="2"'));
  const conv=nodes.get('conversion').children,cv=conv.find(x=>x.tagName==='INPUT'),copy=conv.find(x=>x.tagName==='BUTTON');copy.click();assert.equal(cv.value,'0');
  choose(source,'DC');assert(!ctx.lastState.enabled);energy.click();assert.equal(view().I,.5);assert.equal(view().reading,null);assert(copy.disabled);assert.equal(readout(),'Sanal gösterge: Ölçüm yok');assert(nodes.get('schematic').html.includes('Geçersiz ölçüm (DC)'));
  ctl.find(x=>x.textContent==='Ölçümü kaydet').click();
  choose(sensor,'hall');choose(jaw,'single');assert(ctx.lastState.enabled);assert.equal(view().reading,.5);assert(!copy.disabled);copy.click();assert.equal(cv.value,'0.5');
  const load=ctl.find(x=>x.textContent.startsWith('S2 ·')).children[0];load.checked=false;load.onchange();assert.equal(view().I,0);assert.equal(view().reading,0);assert(nodes.get('schematic').html.includes('S2 · 0'));
  const saved=JSON.parse(mem.get('Elektrik_EDU:'+d.id+':measure:v1'));assert.equal(saved.observations.length,2);assert.equal(saved.note,'Önceki ders notu');assert.equal(saved.answers[0],0);assert.equal(saved.observations[1].sensor,'ct');assert.equal(saved.observations[1].clamp,'both');
  ctl.find(x=>x.textContent==='Yeni sanal deney').click();assert.equal(sensor.value,'hall');assert.equal(jaw.value,'single');assert(!ctx.lastState.enabled);
  while(!nodes.get('guidedNext').disabled)nodes.get('guidedNext').click();nodes.get('eduAssessmentOpen').onclick();assert(nodes.get('edu-assessment-dialog').open);nodes.get('edu-assessment-close').onclick();assert(!nodes.get('edu-assessment-dialog').open);
 }
 if(key==='freq'){
  assert.equal(doc.body.dataset.eduGoldFreq,'true');assert(nodes.get('lessonHeading'));assert(nodes.get('edu-stage-caption'));assert.equal(nodes.get('note').value,'Önceki ders notu');assert.equal(nodes.get('score').textContent,'1 / 6 doğru (ana sorular)');
  const checks=nodes.get('safety').children.filter(x=>x.tagName==='LABEL').map(x=>x.children[0]);checks.forEach(x=>{x.checked=true;x.onchange()});
  const ctl=nodes.get('controls').children,energy=ctl.find(x=>x.tagName==='BUTTON'),freq=ctl.find(x=>x.textContent.startsWith('Frekans (Hz)')).children[0],source=ctl.find(x=>x.textContent.startsWith('Kaynak türü')).children[0],load=ctl.find(x=>x.textContent.startsWith('S2 ·')).children[0],main=ctl.find(x=>x.textContent.startsWith('S1 ·')).children[0],connection=ctl.find(x=>x.textContent.startsWith('Ölçüm bağlantısı')).children[0];
  const M=ctx.EDU_MEASURE_MODEL,view=()=>M.calc(ctx.lastState),readout=()=>nodes.get('measure').children[0].textContent,choose=(x,v)=>{x.value=v;x.onchange()};
  energy.click();assert.equal(readout(),'Sanal gösterge: 50 Hz');assert.equal(view().period,.02);assert(view().lampOn);assert(nodes.get('schematic').html.includes('5 çevrim / 100 ms'));
  load.checked=false;load.onchange();assert.equal(view().I,0);assert.equal(view().reading,50);assert(!view().lampOn);
  choose(freq,'100');assert(ctx.lastState.enabled);assert.equal(view().period,.01);assert(nodes.get('schematic').html.includes('10 çevrim / 100 ms'));
  choose(freq,'400');assert.equal(view().period,.0025);assert(nodes.get('schematic').html.includes('40 çevrim / 100 ms'));
  const conv=nodes.get('conversion').children,cv=conv.find(x=>x.tagName==='INPUT'),from=conv.find(x=>x.textContent.startsWith('Birim ')).children[0],to=conv.find(x=>x.textContent.startsWith('Hedef ')).children[0],copy=conv.find(x=>x.tagName==='BUTTON');
  copy.click();assert.equal(cv.value,'400');assert.equal(from.value,'Hz');assert(nodes.get('conversionResult').textContent.includes('÷ 1000 = 0,4 kHz'));
  cv.value='0,025';from.value='GHz';to.value='kHz';cv.oninput();assert(nodes.get('conversionResult').textContent.includes('× 1000 × 1000 = 25.000 kHz'));
  ctl.find(x=>x.textContent==='Ölçümü kaydet').click();
  main.checked=false;main.onchange();assert.equal(view().reading,null);assert(copy.disabled);assert(!nodes.get('schematic').html.includes('data-wave-kind='));
  main.checked=true;main.onchange();load.checked=true;load.onchange();choose(source,'DC');assert(!ctx.lastState.enabled);assert(freq.disabled);energy.click();assert.equal(view().I,.5);assert(view().lampOn);assert.equal(view().reading,null);assert(copy.disabled);assert(nodes.get('schematic').html.includes('data-wave-kind="dc"'));
  ctl.find(x=>x.textContent==='Ölçümü kaydet').click();const saved=JSON.parse(mem.get('Elektrik_EDU:'+d.id+':measure:v1'));assert.equal(saved.observations.length,3);assert.equal(saved.note,'Önceki ders notu');assert.equal(saved.answers[0],0);assert.equal(saved.observations[1].frequency,400);assert.equal(saved.observations[2].source,'DC');
  choose(connection,'wrong');assert(energy.disabled);assert(!ctx.lastState.enabled);assert(nodes.get('schematic').html.includes('data-from="FP" data-to="FN" data-type="meter"'));
  ctl.find(x=>x.textContent==='Yeni sanal deney').click();assert.equal(freq.value,'50');assert(!freq.disabled);assert.equal(source.value,'AC');assert(!ctx.lastState.enabled);
  while(!nodes.get('guidedNext').disabled)nodes.get('guidedNext').click();nodes.get('eduAssessmentOpen').onclick();assert(nodes.get('edu-assessment-dialog').open);nodes.get('edu-assessment-close').onclick();assert(!nodes.get('edu-assessment-dialog').open);
  if(entry)assert(nodes.get('title').textContent.includes('Uygulama 4.4'));
 }
 if(['watt','cos'].includes(key)){
  assert.equal(doc.body.dataset.eduGoldMeasure,'true');
  assert(nodes.get('edu-stage-caption'));
  assert.equal(nodes.get('note').value,'Önceki ders notu');
  const checks=nodes.get('safety').children.filter(x=>x.tagName==='LABEL').map(x=>x.children[0]);
  checks.forEach(x=>{x.checked=true;x.onchange()});
  const controls=nodes.get('controls').children;
  const control=(label)=>controls.find(x=>x.textContent.startsWith(label)).children[0];
  const source=control('Kaynak türü'), load=control('S2 ·'), connection=control('Ölçüm bağlantısı');
  const energize=controls.find(x=>x.textContent==='Sanal enerjiyi ver');
  if(key==='watt'){source.value='AC';source.onchange()}
  energize.click();
  const result=()=>ctx.EDU_MEASURE_MODEL.calc(ctx.lastState);
  assert.equal(result().P,6);
  assert.equal(result().pf,1);
  assert(nodes.get('schematic').html.includes('data-from="T" data-to="R" data-type="meterU" data-current="0"'));
  load.checked=false;load.onchange();
  assert.equal(result().U,12);
  assert.equal(result().I,0);
  assert.equal(result().pf,null);
  connection.value='wrong';connection.onchange();
  assert(energize.disabled);
  assert.equal(result().reading,null);
  assert(nodes.get('schematic').html.includes('data-from="UP" data-to="UN"'));
  while(!nodes.get('guidedNext').disabled)nodes.get('guidedNext').click();
  nodes.get('eduAssessmentOpen').onclick();
  assert(nodes.get('edu-assessment-dialog').open);
  if(entry==='overview')assert(nodes.get('title').textContent.startsWith('4.6 ·'));
  else if(entry)assert(nodes.get('title').textContent.includes('Uygulama 4.5'));
 }
 return {key,draws:ctx.draws,voiceStatus:nodes.get('voiceStatus').textContent};
}
for(const key of ['volt','amp','units','clamp','freq','watt','cos'])console.log('runtime stub',JSON.stringify(test(key)));console.log('runtime stub application',JSON.stringify(test('volt',true)));console.log('runtime stub application',JSON.stringify(test('amp',true)));console.log('runtime stub application',JSON.stringify(test('freq',true)));console.log('runtime stub application',JSON.stringify(test('cos',true)));console.log('runtime stub overview',JSON.stringify(test('watt','overview')));
// Shared outer shell controls must reach both topics, including evaluation at the last narration step.
for(const key of ['units','clamp','freq','watt','cos']){
 const calls=[],msgs=[],events={},nodes={};const node=(id,disabled=false,text='')=>nodes[id]={disabled,textContent:text,click(){calls.push(id)},style:{setProperty(){}},dataset:{}};
 for(const id of ['guidedWhole','stopVoice','guidedPrevious','guidedNext','speak','eduPrevStep','eduNextStep','eduAssessmentOpen'])node(id);
 nodes.eduAssessmentOpen.hidden=true;node('guidedCount',false,'Anlatım 3 / 22 · 1 / 2 paragraf');node('guidedSource',false,'Kayıt yok');nodes.guidedPrevious.disabled=true;
 const parent={postMessage:data=>msgs.push(data)},doc={currentScript:{src:'file:///root/app/lesson-shell/common-workspace-adapter.js'},head:{append(){}},createElement:()=>({}),getElementById:id=>nodes[id]||null,querySelector:()=>null,readyState:'complete',body:{dataset:{},querySelector:()=>({querySelector:()=>null,children:[],insertBefore(){}})},documentElement:{style:{setProperty(){}}}};
 const ctx={document:doc,location:{pathname:'/app/measurement/lesson.html',search:'?lesson='+key},URL,URLSearchParams,parent,MutationObserver:class{observe(){}},setInterval(){},localStorage:{getItem:()=>null},addEventListener:(t,f)=>(events[t]??=[]).push(f)};ctx.window=ctx;
 vm.runInNewContext(read('app/lesson-shell/common-workspace-adapter.js'),ctx);
 assert.equal(msgs.at(-1).progress,3);assert.equal(msgs.at(-1).max,22);
 for(const action of ['play','stop','prev','next'])for(const f of events.message)f({source:parent,data:{type:'edu:shared-control',action}});
 assert.deepEqual(calls,['guidedWhole','stopVoice','guidedNext']);
 nodes.guidedNext.disabled=true;for(const f of events.message)f({source:parent,data:{type:'edu:shared-control',action:'next'}});
 assert.equal(calls.at(-1),'eduAssessmentOpen');assert.equal(msgs.at(-1).nextLabel,'Alıştırmalara geç →');assert.equal(msgs.at(-1).disabled.next,false);assert.equal(nodes.eduAssessmentOpen.hidden,false);
 const reg={window:{}};vm.runInNewContext(read('app/lesson-shell/registry.js'),reg);const routes=reg.window.EDU_LESSON_SHELL_REGISTRY;assert.equal(routes.find(x=>x.id===(key==='watt'?'edu9-tee-4-6-1':key==='cos'?'edu9-tee-4-6-2':key==='freq'?'edu9-tee-4-5':'edu9-tee-4-4-'+(key==='units'?'1':'2'))).path,'../measurement/lesson.html?lesson='+key);assert.equal(routes.find(x=>x.id==='measurement:'+key).path,'../measurement/lesson.html?lesson='+key);
 const index=require(path.join(root,'app/learning-index/index.js'));
 assert(index.sharedShellPath({catalogId:'edu9-tee-u4-app5'}).includes('lessonId=edu9-tee-u4-app5'));
 assert.equal(routes.find(x=>x.id==='edu9-tee-u4-app5').path,'../measurement/lesson.html?lesson=cos&entry=edu9-tee-u4-app5');
 assert.equal(routes.find(x=>x.id==='edu9-tee-4-6').path,'../measurement/lesson.html?lesson=watt&entry=edu9-tee-4-6');
 const shell=read('app/lesson-shell/lesson.html');assert(shell.includes("'measurement:freq','edu9-tee-4-5','edu9-tee-u4-app4','measurement:watt','measurement:cos'"));assert.equal(routes.find(x=>x.id==='edu9-tee-u4-app4').path,'../measurement/lesson.html?lesson=freq&entry=edu9-tee-u4-app4');assert(read('app/learning-index/index.js').includes("'edu9-tee-u4-app2','edu9-tee-u4-app3','edu9-tee-u4-app4','edu9-tee-u4-app5'].includes(r.catalogId)"));
 console.log(key+' shared shell dispatch / progress / assessment and registry routes PASS');
}
