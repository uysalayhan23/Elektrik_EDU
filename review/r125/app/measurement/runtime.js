'use strict';
(function(){
 if(window.__EDU_R125_REDIRECTING)return;
 const D=window.EDU_MEASURE,M=window.EDU_MEASURE_MODEL,P=window.EDU_R28_PBR,$=id=>document.getElementById(id),el=(tag,t)=>{const n=document.createElement(tag);if(t!==undefined)n.textContent=t;return n};
 const selectedQuery=new URLSearchParams(location.search),requestedLesson=selectedQuery.get('lesson'),entryId=selectedQuery.get('entry'),entries=Object.freeze({"edu9-tee-u4-app2":{"lesson":"volt","title":"Gerilim ölçme uygulaması","order":"Uygulama 4.2","pages":[93,95]},"edu9-tee-u4-app3":{"lesson":"amp","title":"Akım ölçme uygulaması","order":"Uygulama 4.3","pages":[98,100]},"edu9-tee-u4-app4":{"lesson":"freq","title":"Frekans ölçme uygulaması","order":"Uygulama 4.4","pages":[102,103]},"edu9-tee-u4-app5":{"lesson":"cos","title":"Güç ve güç katsayısı uygulaması","order":"Uygulama 4.5","pages":[106,108]},"edu9-tee-u4-app6":{"lesson":"energy","title":"Elektrik sayacıyla enerji ölçme uygulaması","order":"Uygulama 4.6","pages":[111,112]}}),entry=entryId&&Object.hasOwn(entries,entryId)?entries[entryId]:null;
 const selected=D.find(x=>x.key===requestedLesson);
 if((requestedLesson!==null&&!selected)||(entryId!==null&&(!entry||entry.lesson!==requestedLesson))){document.title='Ders bağlantısı geçersiz — Elektrik EDU';$('title').textContent='Seçilen ders bulunamadı';$('source').textContent='Yanlış konu açılmadı. Kitaplıktan doğru sayfayı seç.';document.querySelector('main').hidden=true;return}
 const d=selected||D[0],state=M.initial(d.key),fmt=n=>Number(n).toLocaleString('tr-TR',{maximumFractionDigits:3});
 if(d.key==='energy'){$('view').value='top';$('zoom').value='8.4'}
 let guidedPilot=null;let renderer=null,voice=null,storage=null,raw=null,record={version:1,lesson:d.id,answers:{},note:'',observations:[]},views=[];
 const key='Elektrik_EDU:'+d.id+':measure:v1';
 function validate(x){if(!x||x.version!==1||x.lesson!==d.id||typeof x.note!=='string'||x.note.length>4000||!x.answers||typeof x.answers!=='object'||Array.isArray(x.answers)||!Array.isArray(x.observations)||x.observations.length>32)throw Error('Yedek geçersiz.');const a={};for(const [k,v] of Object.entries(x.answers)){if(!/^(0|[1-9]\d*)$/.test(k)||!d.questions[Number(k)]||!Number.isInteger(v)||v<0||v>=d.questions[Number(k)][1].length)throw Error('Geçersiz cevap.');a[k]=v}const observations=x.observations.map(o=>M.validSnapshot(o,d.key));return {version:1,lesson:d.id,answers:a,note:x.note,observations}}
 try{storage=window.localStorage;raw=storage.getItem(key);if(raw!==null){if(raw.length>100000)throw Error('size');record=validate(JSON.parse(raw))}$('saveStatus').textContent='Tarayıcı çalışma kaydı hazır.'}catch{storage=null;$('saveStatus').textContent='Yerel kayıt açılamadı; eski veri silinmedi. JSON yedeği kullanılabilir.'}
 function save(){if(!storage)return;try{if(storage.getItem(key)!==raw)throw Error('conflict');const val=JSON.stringify(record);storage.setItem(key,val);raw=val;$('saveStatus').textContent='Cevap, not ve uygun gözlemler kaydedildi.'}catch{storage=null;$('saveStatus').textContent='Kayıt engelli veya çakışıyor; eski kayıt silinmedi. JSON yedeği al.'}}
 $('title').textContent=entry?entry.order+' · '+entry.title:d.orderText+' · '+d.title;const printed=entry?entry.pages:d.pages;$('source').textContent='Temel Elektrik-Elektronik 9 · s. '+(printed[0]===printed[1]?printed[0]:printed.join('–'))+(entry?' · Ortak laboratuvar: '+d.orderText+' '+d.title:'');$('goal').textContent=d.goal;$('bridge').textContent=d.bridge;document.title=(entry?entry.title:d.title)+' — Elektrik EDU';
 const prior=el('a','← Ölçü aleti terimleri');prior.href='../batch/lesson.html?lesson=terms';$('nav').append(prior);for(const x of D){const a=el('a',x.orderText+' '+x.title);a.href='lesson.html?lesson='+x.key;if(x===d)a.setAttribute('aria-current','page');$('nav').append(a)}
 d.sections.forEach(([h,t])=>{const a=el('article');a.append(el('h3',h),el('p',t));$('sections').append(a)});
 window.EDU_AUDIO_CONTEXT.titles.forEach((title,i)=>{const o=el('option',title);o.value=String(i);$('cue').append(o)});function stopVoice(){window.EDU_GUIDED_AUDIO.stop();if(voice){voice.onend=voice.onerror=null;voice=null;window.speechSynthesis?.cancel()}}function cue(){stopVoice();$('caption').textContent=window.EDU_AUDIO_CONTEXT.groups[Number($('cue').value)||0][0].text;window.EDU_GUIDED_AUDIO.afterCue()}$('cue').onchange=cue;cue();
 
 const quizReview=el('div'),quizProgress=el('p'),reviewAll=el('button','Tüm soruları göster'),reviewNeeded=el('button','Eksik veya yanlış soruları tekrar çalış'),reviewNotice=el('p');let reviewMode=false;
 quizProgress.setAttribute('role','status');reviewNotice.setAttribute('role','status');reviewAll.type=reviewNeeded.type='button';quizReview.append(quizProgress,reviewAll,reviewNeeded,reviewNotice);$('quiz').append(quizReview);
 function needsReview(i){return record.answers[i]!==d.questions[i][2]}
 function filterReview(mode){reviewMode=mode;let visible=0;views.forEach((v,i)=>{v.article.hidden=mode&&!needsReview(i);if(!v.article.hidden)visible++});reviewAll.setAttribute('aria-pressed',String(!mode));reviewNeeded.setAttribute('aria-pressed',String(mode));reviewNotice.textContent=mode?(visible?visible+' soru tekrar çalışmak için gösteriliyor. Yeniden süzmek için aynı düğmeyi kullan.':'Tüm ana sorular doğru. İstersen bütün sorulara yeniden bakabilirsin.'):'Bütün ana sorular gösteriliyor.'}
 function answers(){let n=0,answered=0;views.forEach((v,i)=>{const j=record.answers[i],q=d.questions[i];if(Number.isInteger(j)&&j>=0&&j<q[1].length)answered++;if(j===q[2])n++;v.buttons.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===j)));v.f.textContent=j===undefined?'Bir seçenek seç.':(j===q[2]?'Doğru. ':'Bir daha düşünelim. ')+q[3]});$('score').textContent=n+' / '+d.questions.length+' doğru (ana sorular)';quizProgress.textContent=answered+' cevaplandı · '+(answered-n)+' yanlış · '+(d.questions.length-answered)+' boş';if(reviewMode)reviewNotice.textContent='Tekrar çalışılacak '+(d.questions.length-n)+' soru kaldı. Son cevabın ve açıklaman görünür; yeniden süzmek için tekrar çalış düğmesini kullan.'}
 d.questions.forEach(([q,opts],i)=>{const a=el('article'),f=el('p'),buttons=[];f.setAttribute('aria-live','polite');a.append(el('h3',(i+1)+'. '+q));opts.forEach((t,j)=>{const b=el('button',t);b.type='button';b.onclick=()=>{record.answers[i]=j;answers();save()};buttons.push(b);a.append(b)});a.append(f);views.push({buttons,f,article:a});$('quiz').append(a)});reviewAll.onclick=()=>filterReview(false);reviewNeeded.onclick=()=>filterReview(true);answers();filterReview(false);
 $('noteLabel').textContent=d.note||'Vaka değerlendirmesi ve kendi açıklamaların';$('note').value=record.note;$('note').oninput=()=>{record.note=$('note').value.slice(0,4000);save()};
 $('backup').onclick=()=>{try{const url=URL.createObjectURL(new Blob([JSON.stringify(record,null,2)],{type:'application/json'})),a=el('a');a.href=url;a.download=d.id+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);$('saveStatus').textContent='Yedek tarayıcıya gönderildi.'}catch{$('saveStatus').textContent='Yedek oluşturulamadı.'}};
 $('import').onchange=async()=>{const f=$('import').files?.[0];if(!f)return;try{if(f.size>100000)throw Error('Yedek çok büyük.');const x=validate(JSON.parse(await f.text()));if(!confirm('Bu dersin mevcut kayıtları yerine yedek açılsın mı?'))return;record=x;$('note').value=x.note;answers();filterReview(false);showObservations();save()}catch{$('saveStatus').textContent='Yedek reddedildi; mevcut veri korunuyor.'}finally{$('import').value=''}};

 const ctl=$('controls'),checks=[],inputs={};
 function guidedLab(){return {voltage:state.voltage,resistance:state.resistance,source:state.source,main:state.main,load1:state.load1,enabled:state.enabled,connection:state.connection,energy:state.energy,minutes:state.minutes,prepared:guard()}}
 function guard(){return checks.every(c=>c.checked)&&!M.gate(state)}
 function recoverGuided(plan){if(d.key!=='energy'||!window.EDU_R125_PEDAGOGY.validRecovery(plan))return false;Object.assign(state,M.initial('energy'),{energy:plan.energy,minutes:plan.minutes,load1:plan.load1,enabled:false});checks.forEach(c=>c.checked=false);for(const [k,v] of Object.entries(inputs)){if(v.type==='checkbox')v.checked=state[k];else v.value=String(state[k])}update();return true}
 function select(k,title,opts){const l=el('label',title+' '),s=el('select');for(const [v,t] of opts){const o=el('option',t);o.value=String(v);s.append(o)}s.value=String(state[k]);s.onchange=()=>{state.enabled=false;state[k]=typeof state[k]==='number'?Number(s.value):s.value;update()};l.append(s);ctl.append(l);inputs[k]=s}
 function flag(k,title){const l=el('label',title+' '),c=el('input');c.type='checkbox';c.checked=state[k];c.onchange=()=>{state[k]=c.checked;update()};l.append(c);ctl.append(l);inputs[k]=c}
 select('source','Kaynak türü',[['DC','DC'],['AC','Sinüzoidal AC (etkin değer)']]);select('voltage','Sanal kaynak (V)',[6,12,18].map(v=>[v,String(v)]));select('resistance','Her direnç (Ω)',[12,24,48].map(v=>[v,String(v)]));
 if(d.key==='freq')select('frequency','Frekans (Hz)',[20,50,60,100,400].map(v=>[v,String(v)]));
 if(['watt','cos'].includes(d.key))select('xRatio','Yük karakteri (AC)',[[0,'Omik'],[.75,'Endüktif: X=+0,75R'],[-.75,'Kapasitif: X=−0,75R']]);
 if(d.key==='clamp'){select('sensor','Pens algılayıcı',[['hall','AC/DC ideal Hall'],['ct','Yalnız AC akım trafolu']]);select('clamp','Çene içi',[['single','Tek gidiş iletkeni'],['both','Gidiş + dönüş']])}
 if(d.key!=='clamp')select('connection','Ölçüm bağlantısı',[['correct',['volt','freq'].includes(d.key)?'Paralel algılama':['amp','units'].includes(d.key)?'Seri akım kanalı':'Seri I + paralel U'],['wrong','Hatalı bağlantı (engelli)']]);
 flag('main','S1 · ana besleme');flag('load1','S2 · yük 1');if(['amp','units'].includes(d.key))flag('load2','S3 · yük 2');
 for(const t of ['Yalnız sanal düşük gerilimli ölçüm','Uygun ölçüm kanalı ve bağlantı değerlendirildi']){const l=el('label'),c=el('input');c.type='checkbox';checks.push(c);l.append(c,document.createTextNode(' '+t));$('safety').append(l);c.onchange=()=>{if(!guard())state.enabled=false;update()}}
 const power=el('button','Sanal enerjiyi ver');power.onclick=()=>{if(guard())state.enabled=!state.enabled;update()};ctl.append(power);
 if(d.key==='energy'){for(const min of [1,10]){const b=el('button','+'+min+' sanal dakika');b.onclick=()=>{if(guard()&&state.minutes+min<=10000000){const before=guidedLab(),n=M.step(state,min);if(n.energy<=10000){Object.assign(state,n);update();guidedPilot?.observeStep(before,guidedLab(),min)}else update()}};ctl.append(b)}}
 const capture=el('button','Ölçümü kaydet');capture.onclick=()=>{if(!state.enabled||!guard()||record.observations.length>=32)return;record.observations.push(M.snapshot(state));showObservations();save()};ctl.append(capture);
 const clear=el('button','Yeni sanal deney');clear.onclick=()=>{Object.assign(state,M.initial(d.key));checks.forEach(c=>c.checked=false);for(const [k,v] of Object.entries(inputs)){if(v.type==='checkbox')v.checked=state[k];else v.value=String(state[k])}update()};ctl.append(clear);
 const ns='http://www.w3.org/2000/svg',svg=(t,attrs={},txt)=>{const n=document.createElementNS(ns,t);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));if(txt!==undefined)n.textContent=txt;return n};
 function schematic(){const p=$('schematic');p.replaceChildren();const xy=a=>[400+a[0]*105,210+a[1]*95],line=(a,b)=>p.append(svg('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],stroke:'#253844','stroke-width':3})),text=(x,y,t)=>p.append(svg('text',{x,y,'font-size':17,'font-weight':600,fill:'#142a35','text-anchor':'middle'},t));for(const e of M.diagram(state)){const a=xy(e.a),b=xy(e.b),x=(a[0]+b[0])/2,y=(a[1]+b[1])/2,dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),u=[dx/l,dy/l];if(e.type==='wire'){line(a,b);continue}const h=e.type==='switch'?22:27,L=[x-u[0]*h,y-u[1]*h],R=[x+u[0]*h,y+u[1]*h];line(a,L);line(R,b);if(e.type==='switch'){line(L,e.closed?R:[R[0]+u[1]*18,R[1]-u[0]*18]);for(const j of [L,R])p.append(svg('circle',{cx:j[0],cy:j[1],r:4,fill:'#fff',stroke:'#253844','stroke-width':2}));text(x+u[1]*28,y-u[0]*22,e.label)}else if(e.type==='load'){p.append(svg('rect',{x:x-20,y:y-27,width:40,height:54,rx:2,fill:'#f4f7f9',stroke:'#253844','stroke-width':2}));text(x,y+5,e.label)}else{p.append(svg('circle',{cx:x,cy:y,r:27,fill:'#f4f7f9',stroke:'#253844','stroke-width':2}));text(x,y+5,e.label)}}
 const counts=new Map();for(const e of M.diagram(state))for(const v of [e.a,e.b]){const k=v.join(',');counts.set(k,(counts.get(k)||0)+1)}for(const [k,n] of counts)if(n>2){const [x,y]=xy(k.split(',').map(Number));p.append(svg('circle',{cx:x,cy:y,r:4,fill:'#253844'}))}
 $('diagramNote').textContent=(d.key==='clamp'?'Pens ve iki iletken ayrı algılama incelemesidir; kırmızı gidiş +I, mavi dönüş −I. ':'')+'Şema doğru işlevsel bağlantıyı gösterir; hatalı seçimde enerji verilmez. U/I kanalları gerçek klemens numaraları değildir.'}
 function wave(r){const panel=$('wavePanel');panel.hidden=!(r.ac&&r.live);if(panel.hidden)return;const w=$('wave');w.replaceChildren(svg('line',{x1:45,y1:120,x2:770,y2:120,stroke:'#617480'}));for(const [i,phase,col,label,amp] of [[0,0,'#a32a21','u/Utepe',1],[1,r.phi,'#165a87','i/Itepe',r.I>0?1:0]]){const pts=Array.from({length:181},(_,j)=>[45+725*j/180,120-85*amp*Math.sin(4*Math.PI*j/180-phase)]);w.append(svg('polyline',{points:pts.map(v=>v.join(',')).join(' '),fill:'none',stroke:col,'stroke-width':3}),svg('text',{x:55+i*180,y:20,fill:col,'font-size':17},label))}$('waveCaption').textContent='İki periyot; genlikler ayrı normalize edildi. Toplam süre '+fmt(2000/state.frequency)+' ms. Faz açısı '+fmt(r.phi*180/Math.PI)+'°. Osiloskop ölçümü değildir.'}
 function table(rows,heads){const t=el('table'),h=el('tr');heads.forEach(v=>{const th=el('th',v);th.scope='col';h.append(th)});const thead=el('thead');thead.append(h);t.append(thead);const b=el('tbody');rows.forEach(row=>{const tr=el('tr');row.forEach(v=>tr.append(el('td',String(v))));b.append(tr)});t.append(b);return t}
 const fmtRead=r=>r.reading===null?'Ölçüm yok':(d.key==='energy'?r.reading.toFixed(6).replace('.',','):fmt(r.reading))+' '+r.unit;
 function compareObservations(a,b){const x={...M.initial(d.key),...a,enabled:true},y={...M.initial(d.key),...b,enabled:true},r=M.calc(x),s=M.calc(y);if(M.gate(x)||M.gate(y)||r.reading===null||s.reading===null||!Number.isFinite(r.reading)||!Number.isFinite(s.reading)||r.unit!==s.unit)return 'Engelli veya tanımsız ölçümlerden sayısal fark çıkarılmaz.';if(d.key==='energy'&&(y.energy<x.energy||y.minutes<x.minutes))return 'Endeks veya süre geriledi; aynı sayaç oturumu doğrulanamadığı için tüketim farkı çıkarılmaz.';const changed=['source','voltage','resistance','frequency','xRatio','main','load1','load2','clamp','sensor'].filter(k=>x[k]!==y[k]);const difference=d.key==='energy'?'Sayısal endeks farkı (aynı deney oturumu varsayımı) '+(1000*(y.energy-x.energy)).toLocaleString('tr-TR',{maximumSignificantDigits:8})+' Wh; süre farkı '+(y.minutes-x.minutes)+' dk.':'Gösterge farkı '+fmt(s.reading-r.reading)+' '+s.unit+'; akım farkı '+fmt(s.I-r.I)+' A; aktif güç farkı '+fmt(s.P-r.P)+' W.';return 'Son − önceki: '+difference+' '+(changed.length>1?'Birden fazla koşul değişti; tek neden çıkarılmaz.':'Model koşullarını birlikte değerlendir.')+' İdeal sanal ölçümdür.'}
 function showObservations(){const p=$('observations');p.replaceChildren(el('h3','Kayıtlı sanal ölçümler (en fazla 32)'));if(record.observations.length)p.append(table(record.observations.map((x,i)=>{const r=M.calc({...M.initial(d.key),...x,enabled:true});return [i+1,x.source,x.voltage,x.resistance,[x.main,x.load1,x.load2].map(b=>b?'K':'A').join('/'),fmtRead(r),fmt(r.I),fmt(r.P),x.energy.toFixed(6)]}),['No','Tür','V','Ω','S1/S2/S3','Gösterge','A','W','Δ kWh']));if(record.observations.length>=2)p.append(el('p',compareObservations(record.observations.at(-2),record.observations.at(-1))))}
 const group=d.key==='volt'?M.groups[0]:['amp','units','clamp'].includes(d.key)?M.groups[1]:d.key==='freq'?M.groups[2]:d.key==='energy'?M.groups[4]:M.groups[3];
 const conv=$('conversion'),cv=el('input');cv.type='text';cv.inputMode='decimal';cv.maxLength=48;cv.placeholder='Örn. 1,5';cv.value='1';cv.setAttribute('aria-label','Dönüştürülecek değer');conv.append(cv);
 function unitSelect(name){const l=el('label',name+' '),s=el('select');for(const g of group){const o=el('option',g);o.value=g;s.append(o)}l.append(s);conv.append(l);return s}const from=unitSelect('Birim'),to=unitSelect('Hedef');to.selectedIndex=1;
 function convert(){const v=M.parseDecimal(cv.value),n=v===null?null:M.convert(v,from.value,to.value);$('conversionResult').textContent=n===null?'Geçerli sayı gir (ör. 1,5 veya 1.5; binlik ayırıcı kullanma).':n.toLocaleString('tr-TR',{maximumSignificantDigits:12})+' '+to.value}cv.oninput=from.onchange=to.onchange=convert;
 const copy=el('button',d.key==='energy'?'Tüketim farkını (kWh) aktar':d.key==='cos'?'Aktif gücü (W) aktar':'Gösterge değerini aktar');copy.onclick=()=>{const r=M.calc(state),n=d.key==='energy'?state.energy:d.key==='cos'?r.P:r.reading,u=d.key==='energy'?'kWh':d.key==='cos'?'W':r.unit;if(n===null||!group.includes(u))return;cv.value=String(n);from.value=u;convert()};conv.append(copy);convert();
 if(d.key==='volt'||d.key==='units'||d.key==='freq'||d.key==='watt'||d.key==='energy'){
 const practice=el('section');practice.append(el('h3','Birim dönüşümü alıştırması'));
 const choice=el('select');choice.setAttribute('aria-label','Alıştırma seç');for(let i=0;i<5;i++){const q=M.conversionExercise(d.key,i,''),o=el('option',String(q.value).replace('.',',')+' '+q.from+' → '+q.to);o.value=String(i);choice.append(o)}
 const answer=el('input');answer.type='text';answer.inputMode='decimal';answer.maxLength=48;answer.setAttribute('aria-label','Birim dönüşümü cevabı');
 const feedback=el('p','Bir sayı gir ve kontrol et.');feedback.setAttribute('role','status');const check=el('button','Cevabı kontrol et');check.type='button';check.onclick=()=>{const q=M.conversionExercise(d.key,Number(choice.value),answer.value);feedback.textContent=!q.valid?'Geçerli sayı gir.':q.correct?'Doğru. '+q.expected.toLocaleString('tr-TR',{maximumSignificantDigits:12})+' '+q.to:'Tekrar düşün: birim çarpanlarını karşılaştır.'};
 choice.onchange=()=>{answer.value='';feedback.textContent='Bir sayı gir ve kontrol et.'};answer.oninput=()=>{feedback.textContent='Cevabı kontrol et.'};practice.append(choice,answer,check,feedback);conv.append(practice);
 }
 if(d.key==='energy')buildEnergyPractice(conv);
 let mainCamera=null;
 function mainBase(){return {...P.presets[$('view').value],distance:Number($('zoom').value)}}
 function draw(){if(!renderer)return null;try{return renderer.draw(renderState(),mainCamera?mainCamera.view():mainBase())||null}catch{$('renderStatus').textContent='3D çizim açılamadı; şema ve sayısal ölçümler kullanılabilir.';return null}}
function explainMeasurement(s,r){const v=fmt;if(r.status)return 'Yorum: '+r.status;const n=Number(s.load1)+(['amp','units'].includes(s.key)?Number(s.load2):0);
if(s.key==='volt')return 'Yorum: Ana besleme '+(r.live?'bağlı':'kesik')+'; ideal gösterge '+v(r.reading)+' V. Yükün açık olması tek başına kaynak gerilimini kaldırmaz.';
if(['amp','units'].includes(s.key))return 'Hesap: '+n+' etkin yük yolu × '+v(r.branch)+' A = '+v(r.I)+' A. Açık yol akım taşımaz.';
if(s.key==='clamp')return 'Yorum: '+(s.clamp==='both'?'İdeal gidiş ve dönüş akımları birbirini götürür.':'Tek iletkenin ideal akımı '+v(r.branch)+' A.')+' Sıfır okuma gerilimsizlik kanıtı değildir.';
if(s.key==='freq')return 'Hesap: T = 1 / '+v(r.reading)+' Hz = '+v(r.period*1000)+' ms. Yük açıldığında kaynak sinyali varsa frekans değişmez.';
if(['watt','cos'].includes(s.key))return 'Hesap: S = U × I = '+v(r.S)+' VA; P = I²R = '+v(r.P)+' W; Q = I²X = '+v(r.Q)+' var. '+(r.pf===null?'Sıfır görünür güçte P/S tanımsız.':'P/S = '+v(r.pf)+'.')+' Bunlar ideal tek yük değerleridir.';
return 'Hesap: ΔE = P × Δt / 60000 (P watt, Δt dakika). Son endeks − ilk endeks = '+v(s.energy)+' kWh. Güç sıfırsa tüketim artmaz.'}
function showVoltageStudy(p,s){
 const q=M.voltageStudy(s);
 p.append(el('h3','S1 ve S2 gerilim karşılaştırması'));
 if(q.blocked){p.append(el('p','Hatalı bağlantı: sonuçlar gösterilmez.'));return}
 if(!s.enabled){p.append(el('p','Karşılaştırma için sanal enerjiyi aç.'));return}
 p.append(el('p','Aşağıdaki dört satır ayrı ideal anahtar durumlarıdır. AC değerler etkin değerdir; tepe değeri yalnız sinüzoidal örnek için gösterilir.'));
 p.append(table(q.rows.map(x=>[x.main?'Kapalı':'Açık',x.load1?'Kapalı':'Açık',x.reading===null?'Tanımsız':fmt(x.reading),fmt(x.loadV),fmt(x.loadA),fmt(x.loadW),x.peak===null?'—':fmt(x.peak)]),['S1','S2','Voltmetre (V)','Yük U (V)','Yük I (A)','Yük P (W)','AC tepe (V)']));
 p.append(el('p','S1 kapalı, S2 açık: yük akımı sıfır olsa da voltmetre kaynak gerilimini gösterir. Açık anahtar gerçek gerilimsizlik kanıtı değildir.'));
}
function showPolarity(p,s){
 p.append(el('h3','Ayrı prob yönü karşılaştırması'));
 const a=M.voltagePolarity(s,'normal'),b=M.voltagePolarity(s,'reverse');
 if(a.status!=='ok'){p.append(el('p',a.status==='blocked'?'Hatalı bağlantı engellendi.':a.status==='off'?'Sanal enerjiyi aç.':'Yüzer düğüm: gösterge tanımsız.'));return}
 p.append(el('p','Bu bağımsız hesap, ana 3D göstergeyi ve kayıtlı ölçümü değiştirmez.'));
 p.append(table([['Normal',fmt(a.reading),a.phase===null?'—':fmt(a.phase),a.peak===null?'—':fmt(a.peak)],['Ters',fmt(b.reading),b.phase===null?'—':fmt(b.phase),b.peak===null?'—':fmt(b.peak)]],['Prob yönü','Gösterge (V)','Göreli faz (°)','Sinüs tepe (V)']));
 p.append(el('p',s.source==='DC'?'DC ölçümünde prob yönü işareti değiştirir; yük akımı değişmez.':'Sinüzoidal AC etkin değer negatif olmaz; prob değişimi işaretli dalganın fazını tersine çevirir. Sıfır genlikte faz tanımsızdır.'));
}
function showCurrentStudy(p,s){
 const q=M.currentStudy(s);p.append(el('h3','Ana akım ve ayrı dal akımları'));
 if(q.status!=='ok'){p.append(el('p',q.status==='blocked'?'Hatalı bağlantı engellendi.':'Sanal enerjiyi aç.'));return}
 p.append(el('p','Ayrı ideal anahtar durumları; S1 mevcut konumda sabit. Ampermetre ana akım yolunda seridir.'));
 p.append(table(q.rows.map(x=>[x.a?'Kapalı':'Açık',x.b?'Kapalı':'Açık',fmt(x.i1),fmt(x.i2),fmt(x.total),x.req===null?'∞':fmt(x.req),fmt(x.p)]),['S2','S3','I1 (A)','I2 (A)','I toplam (A)','R eş (Ω)','P (W)']));
 p.append(el('p','Mevcut durum: '+fmt(q.actual.i1)+' + '+fmt(q.actual.i2)+' = '+fmt(q.actual.total)+' A. Akım girişini kaynağa paralel bağlama.'));
}
function showClampStudy(p,s){
 const q=M.clampStudy(s);p.append(el('h3','Pens algılayıcı ve iletken karşılaştırması'));
 if(q.status!=='ok'){p.append(el('p',q.status==='blocked'?'Hatalı bağlantı engellendi.':'Sanal enerjiyi aç.'));return}
 p.append(el('p','Ayrı ideal karşılaştırma: aynı omik yük ve aynı DC/AC etkin gerilim kullanılır. Gidiş (+) ve dönüş (−) değerleri DC işareti veya eş fazlı AC için işaretli etkin akım referansıdır. Ana 3D ve kayıtlı ölçüm değişmez.'));
 p.append(table(q.rows.map(x=>[x.source,x.sensor==='hall'?'Hall':'Akım trafosu',x.jaw==='single'?'Gidiş':x.jaw==='return'?'Dönüş':'İkisi',fmt(x.out),fmt(x.back),fmt(x.net),x.valid?fmt(x.reading):'Uyumsuz',x.dcSigned===null?'—':fmt(x.dcSigned),x.acPeak===null?'—':fmt(x.acPeak)]),['Tür','Algılayıcı','Çene','Gidiş (A)','Dönüş (A)','Net (A)','Büyüklük (A)','DC işaretli (A)','AC tepe (A)']));
 p.append(el('p','Eşit zıt akımlar birlikte sıfır net oluşturur. Bu, yükün enerjisiz olduğunu kanıtlamaz. Hall DC sıfırlama ve gerçek cihaz sınırları ayrıca önemlidir; akım trafosu DC ölçümü yapmaz. Kaçak akım testi bu ideal modelin kapsamı dışındadır.'));
}
function showCurrentApplication(p,s){
 const q=M.currentApplication(s);p.append(el('h3','Kitap uygulaması 4.3 · Tablo 4.5'));
 if(q.status!=='ok'){p.append(el('p',q.status==='main-open'?'S1 ana beslemeyi kapat (kitaptaki S).':q.status==='blocked'?'Hatalı bağlantı engellendi.':'Sanal enerjiyi aç.'));return}
 p.append(el('p','Kitap S/S1/S2 = sanal S1/S2/S3. Ayrı DC ve AC örnekleri aynı düşük gerilim ve eşit omik yük kullanır; 230 V şebeke veya LED sürücüsü modellenmez. AC akımlar etkin değerdir.'));
 p.append(table(q.rows.map(x=>[x.source,x.load2?'K / K / K':'K / K / A',fmt(x.i1),fmt(x.i2),fmt(x.total),fmt(x.req),fmt(x.p)]),['Kaynak','S/S1/S2','Dal 1 (A)','Dal 2 (A)','Ampermetre (A)','R eş (Ω)','P (W)']));
 p.append(el('p','İkinci eşit paralel yük eklendiğinde ana akım '+fmt(q.deltaA)+' A artar. Bu sonuç ideal sabit gerilim kaynağı ve eşit omik yükler içindir.'));
}
function showFrequencyStudy(p,s){
 const q=M.frequencyStudy(s);p.append(el('h3','Kitap uygulaması 4.4 · Tablo 4.7'));
 if(q.status!=='ok'){const msg={blocked:'Hatalı bağlantı engellendi.',dc:'Sabit DC: tekrarlayan AC sinyali yok; frekans göstergesi geçersiz.',off:'Sanal enerjiyi aç.', 'no-signal':'S1 açık: ölçüm düğümünde geçerli AC sinyali yok.', 'out-of-range':'Örnek 20–400 Hz ölçme alanı dışında.'};p.append(el('p',msg[q.status]));return}
 p.append(el('p','S1 kapalı, ideal sabit frekanslı kaynak; S2 yükü açıp kapatır. Ayrı düşük gerilimli iki durum karşılaştırılır; gerçek 230 V ölçümü değildir.'));
 p.append(table(q.rows.map(x=>[x.load1?'Kapalı · yük devrede':'Açık · yük devre dışı',fmt(x.reading),fmt(x.periodMs),fmt(x.current),fmt(x.power)]),['S2 / yük','Frekans (Hz)','T (ms)','Yük I (A)','Yük P (W)']));
 p.append(el('h3','Frekans ve periyot: sayım süresi deneyi'));
 p.append(el('p','T = 1/f; bir saniyedeki döngü sayısı '+fmt(q.frequency)+', periyot '+fmt(q.periodMs)+' ms. Örnek ideal sayaç, pozitif yönlü sıfır geçişiyle başlayan (0, süre] penceresindeki sonraki tam çevrimleri sayar.'));
 p.append(table(q.counters.map(x=>[fmt(x.windowMs),fmt(x.cycles),String(x.edges),fmt(x.estimateHz),fmt(x.errorHz),fmt(x.stepHz)]),['Pencere (ms)','Çevrim','Sayım','N/t (Hz)','Fark (Hz)','Sayım adımı (Hz)']));
 p.append(el('p','Kısa pencere tam olmayan çevrimi kaçırabilir. Sayım adımı cihaz doğruluğu değildir; gerçek frekansmetre farklı yöntem ve zaman tabanı kullanabilir. Yükün açılması bu ideal kaynağın frekansını değiştirmez.'));
}
function showPowerStudy(p,s){
 const q=M.powerStudy(s);p.append(el('h3','DC ve AC güç karşılaştırması'));
 if(q.status!=='ok'){p.append(el('p',q.status==='blocked'?'Hatalı veya uyumsuz bağlantı engellendi.':q.status==='main-open'?'S1 açık: kaynak bağlantısı yok.':'Sanal enerjiyi aç.'));return}
 const a=q.actual,ff=v=>v===null?'—':fmt(v),names=['DC omik','AC omik','AC endüktif','AC kapasitif'];
 p.append(el('p','Ayrı ideal tek fazlı örnekler; aynı gerilim büyüklüğü, direnç ve yük anahtarı kullanılır. AC değerleri etkindir. Akım kanalı seri, gerilim kanalı paraleldir.'));
 p.append(table(q.rows.map((x,i)=>[names[i],fmt(x.I),fmt(x.P),fmt(x.Q),fmt(x.S),ff(x.pf),ff(x.phiDeg),fmt(x.mean)]),['Örnek','I (A)','P (W)','Q (var)','S (VA)','P/S (AC)','φ (°)','Ort. u·i (W)']));
 p.append(el('h3','Seçili yük: güç üçgeni ve anlık güç'));
 if(a.S>0&&a.source==='AC'){
 const g=svg('svg',{viewBox:'0 0 340 236',role:'img','aria-label':'Güç üçgeni: P '+fmt(a.P)+' W, Q '+fmt(a.Q)+' var, S '+fmt(a.S)+' VA'}),scale=120/a.S,x=60,y=118,px=x+a.P*scale,py=y-a.Q*scale;
 g.append(svg('line',{x1:20,y1:y,x2:320,y2:y,stroke:'#78909c','stroke-width':1}),svg('line',{x1:x,y1:18,x2:x,y2:218,stroke:'#78909c','stroke-width':1}),svg('line',{x1:x,y1:y,x2:px,y2:y,stroke:'#176b92','stroke-width':4}),svg('line',{x1:px,y1:y,x2:px,y2:py,stroke:'#b36b19','stroke-width':4}),svg('line',{x1:x,y1:y,x2:px,y2:py,stroke:'#397341','stroke-width':3}),svg('text',{x:10,y:15,fill:'#52606a','font-size':13},'+Q'),svg('text',{x:10,y:233,fill:'#52606a','font-size':13},'−Q'),svg('text',{x:305,y:y-8,fill:'#52606a','font-size':13},'+P'));
 p.append(g);
 }
 p.append(el('p','P = '+fmt(a.P)+' W · Q = '+fmt(a.Q)+' var · S = '+fmt(a.S)+' VA · '+(a.source==='DC'?'DC: faz ve cosφ uygulanmaz.':a.pf===null?'S = 0: güç katsayısı tanımsız.':'cosφ = '+fmt(a.pf)+'; φ = '+fmt(a.phiDeg)+'°.')+' Anlık gücün 128 eşit faz örneği ortalaması '+fmt(a.mean)+' W; örnek min/maks '+fmt(a.min)+' / '+fmt(a.max)+' W.'));
 p.append(el('p','P² + Q² = S² (sinüzoidal tek fazlı ideal örnek). Q pozitif endüktif, negatif kapasitiftir. Güç katsayısı motor verimi değildir; örnek ortalama bağımsız cihaz ölçümü değildir.'));
 if(!q.application)return;
 const t=q.application;
 p.append(el('h3','Kitap uygulaması 4.5 · Tablo 4.9'));
 p.append(table([['4.22',fmt(t.voltmeter),fmt(t.ammeter),'—',fmt(t.wattmeter),'—','—'],['4.23',fmt(t.voltmeter),'—',fmt(t.clamp),'—',ff(t.cos),ff(t.calculated)]],['Sanal deney','V','A','Pens (A)','W','cosφ','Hesap P (W)']));
 p.append(el('p',t.difference===null?'S = 0: cosφ ile güç hesabı tanımsız.':'Wattmetre − hesap farkı: '+fmt(t.difference)+' W. İdeal modelde seri ampermetre ve tek iletken pens akımı eşittir.'));
 p.append(el('p','İki tablo satırı aynı ideal R+jX yükünün model değerleridir; gerçek motor, 230 V devre ve ölçüm hatası modellenmez. Tablo 4.9 pens birimi A olarak kullanılır.'));
}
function showEnergyStudy(p,s){
 const q=M.energyStudy(s),f=n=>n.toLocaleString('tr-TR',{maximumFractionDigits:6});
 p.append(el('h3','Sanal sayaç · mevcut deney'));
 p.append(el('p','3B sahnedeki ayrı eğitim ekranı, aynı sanal toplam sayaç endeksini kWh cinsinden gösterir. Bu ekran fiziksel bir sayaç gövdesi veya klemens planı değildir; I ve U ölçüm kanalları ayrı kalır.'));
 p.append(table([[f(q.initial),f(q.last),f(q.kWh),f(q.Wh),f(q.J),String(q.minutes),f(q.powerW)]],['İlk (kWh)','Son (kWh)','Tüketim (kWh)','Wh','J','Sanal süre (dk)','Anlık P (W)']));
 p.append(el('p',q.status==='ok'?'Etkin yük tüketimi yalnız süre düğmesine basınca artar.':q.status==='blocked'?'Bağlantı engellendi; önceki tüketim korunur.':q.status==='off'?'Sanal enerji kapalı; birikim değişmez.':'Açık anahtar: anlık tüketim sıfır; önceki endeks korunur.'));
 p.append(el('h3','Kitap uygulaması 4.6 · Tablo 4.11'));
 const t=q.book;p.append(table([[String(t.minutes),f(t.initial),f(t.last),f(t.kWh)]],['Süre (dk)','İlk endeks (kWh)','Son endeks (kWh)','Fark (kWh)']));
 p.append(el('p','Bağımsız hesap örneği: 1000 W × 10/60 h = 1/6 kWh. İlk endeks 100 kWh varsayılmıştır; gerçek 230 V sayaç bağlantısı veya kalibrasyon değildir.'));
}
function buildEnergyPractice(conv){
 const f=n=>n.toLocaleString('tr-TR',{maximumFractionDigits:6}),p=el('section');p.append(el('h3','Endeks farkı ve değişken yük çalışması'));
 const field=(name,value)=>{const l=el('label',name+' '),v=el('input');v.type='text';v.inputMode='decimal';v.maxLength=20;v.value=value;v.setAttribute('aria-label',name);l.append(v);p.append(l);return v;};
 const first=field('İlk endeks (kWh)','100'),last=field('Son endeks (kWh)','100,166667'),indexResult=el('p');indexResult.setAttribute('role','status');p.append(indexResult);
 function updateIndex(){const q=M.indexDifference(first.value,last.value);indexResult.textContent=q.status==='invalid'?'0–1.000.000 kWh arasında, en fazla 6 ondalık basamaklı sayı gir.':q.status==='decrease'?'Son endeks ilk endeksten küçük: tüketim çıkarılamaz; sıfırlama/değişim ayrıca incelenir.':'Fark: '+f(q.kWh)+' kWh = '+f(q.Wh)+' Wh = '+f(q.J)+' J.';}
 first.oninput=last.oninput=updateIndex;updateIndex();
 const pick=(name,values,initial)=>{const l=el('label',name+' '),v=el('select');for(const x of values){const o=el('option',String(x));o.value=String(x);v.append(o)}v.value=String(initial);l.append(v);p.append(l);return v;};
 const a=pick('Birinci yük (W)',[0,500,1000,1500,2000],1000),ta=pick('Birinci süre (dk)',[10,30,60,120],10),b=pick('İkinci yük (W)',[0,500,1000,1500,2000],500),tb=pick('İkinci süre (dk)',[10,30,60,120],30);
 const schedule=el('div');p.append(schedule);
 function updateSchedule(){const q=M.energySchedule(100,[{powerW:Number(a.value),minutes:Number(ta.value)},{powerW:0,minutes:10},{powerW:Number(b.value),minutes:Number(tb.value)}]);schedule.replaceChildren(table(q.rows.map((x,i)=>[String(i+1),f(x.powerW),String(x.minutes),f(x.Wh),f(x.index)]),['Adım','P (W)','Süre (dk)','Enerji (Wh)','Endeks (kWh)']),el('p','Toplam '+f(q.kWh)+' kWh = '+f(q.Wh)+' Wh; süre '+q.minutes+' dk. Aradaki 10 dakika yük kapalıdır. Bu ayrı senaryo kayıtlı sanal sayacı değiştirmez.'));}
 for(const v of [a,ta,b,tb])v.onchange=updateSchedule;updateSchedule();conv.append(p);
}

 let energyReference=null,richVisual=null,richPlans=null,richPose=null;const rich3D=window.EDU_R125_3D_CUE;
 const renderState=()=>richPose?{...state,eduRichPose:richPose}:state;
 const cueGeometry=(base,kind)=>s=>rich3D&&s.eduRichPose?rich3D.decorate(base(s),window.EDU_CGI,s.eduRichPose,kind):base(s);
 function setRichPose(next){const old=richPose;richPose=next;return !old!==!next||!!(old&&next&&(old.target!==next.target||old.phase!==next.phase))}
 function clearRichPose(){if(setRichPose(null)){draw();energyReference?.draw()}}
 function mountEnergyReference(){
  if(d.key!=='energy')return;
  const section=el('section'),heading=el('h3','Endüstriyel sayaç · boyut ve gösterge incelemesi'),intro=el('p','Eastron SDM120-M V1.0 kılavuzu: dış ölçüler 18 × 118 × 64 mm (G × Y × D), 35 mm DIN rayı, beyaz arka aydınlatmalı LCD. Örnek LCD arka ışığı eğitim amaçlı sabit ışık yayımıyla gösterilir; gerçek cihazın parlaklığı veya enerjili durumu ölçülmüş değildir. Dış gövde kademeleri, boyuna LCD, düğme ve görünür vida yuvaları üretici fotoğrafına göre modellenmiştir. Metal yüzeylerdeki ince işleme dokusu ve stüdyo yansımaları görsel eğitim amaçlıdır; ölçülmüş yüzey pürüzlülüğü veya gerçek ürün kaplaması değildir. İkincil boyutlar temsilîdir; bağlantı uçları numaralandırılmaz, iç yapı ve iletken kanalları modellenmez.');
  const source=el('a','Üretici kılavuzu (isteğe bağlı internet)');source.href=M.energyReferenceDimensions.source;source.target='_blank';source.rel='noopener noreferrer';const photo=el('a','Üretici ürün fotoğrafı (isteğe bağlı internet)');photo.href=M.energyReferenceDimensions.photo;photo.target='_blank';photo.rel='noopener noreferrer';
  const detail=el('details'),summary=el('summary','3B sayaç yakın incelemesini aç'),view=el('select'),label=el('label','Görünüm '),canvas=el('canvas'),status=el('p'),reading=el('p');canvas.id='energyReferenceScene';canvas.setAttribute('aria-label','Boyut kaynaklı temsili DIN ray enerji sayacı, eğitim amaçlı kWh göstergesi');canvas.style.maxWidth='720px';canvas.style.margin='12px auto';reading.id='energyReferenceReading';reading.style.fontSize='1.3rem';reading.style.fontWeight='700';status.id='energyReferenceStatus';status.setAttribute('role','status');
  for(const [value,title] of [['top','Ön yüz'],['macro','Yatay yakın inceleme'],['iso','İzometrik'],['right','Yan']]){const o=el('option',title);o.value=value;view.append(o)}label.append(view);
  detail.append(summary,label,canvas,status);section.append(heading,intro,source,el('p'),photo,reading,el('p','Bu örnek ekran iki ondalığa (10.000 kWh ve üzerinde bir ondalığa) yuvarlanır; LCD üzerindeki kWh birim etiketi eğitim amaçlıdır; gerçek ürün yazılımı taklit edilmez. Altı ondalıklı sanal endeks bağımsız olarak korunur. Düşük tüketim örnek ekranda henüz görünmeyebilir.'),detail);
  $('measure').after(section);
  let instance=null,disposed=false,refCamera=null;
  const refBase=()=>view.value==='macro'?{...P.presets.top,yaw:Math.PI/2,distance:2.2}:{...P.presets[view.value],distance:6.6};
  function drawRef(){if(disposed)return;reading.textContent='Sanal kesin endeks: '+M.energyDisplayText(state)+' kWh · Örnek cihaz ekranı: '+M.energyReferenceReading(state)+' kWh';if(!detail.open)return;if(!instance)try{instance=P.create(canvas,t=>status.textContent=t,cueGeometry(s=>{const base=M.energyReferenceGeometry(s);return new URLSearchParams(location.search).get('narration')==='rich-v1'&&window.EDU_R125_METER_FINISH?window.EDU_R125_METER_FINISH.refine(base,window.EDU_CGI):base},'reference'),()=>({target:1.6,panelFit:true}))}catch{status.textContent='3B inceleme açılamadı; ölçüler kullanılabilir.'}try{return instance?.draw(renderState(),refCamera?refCamera.view():refBase())}catch{status.textContent='3B çizim açılamadı; ölçüler kullanılabilir.'}}
  function release(){instance?.dispose();instance=null}
  detail.addEventListener('toggle',()=>{if(detail.open)drawRef();else release()});view.onchange=()=>{refCamera?.reset(false);drawRef()};
  if(window.EDU_DIRECT_CAMERA){label.hidden=true;refCamera=window.EDU_DIRECT_CAMERA.attach(canvas,{base:refBase,redraw:drawRef,min:2,max:18});const tip=el('small','Sürükle: döndür · Tekerlek: yakınlaş/uzaklaş · Çift tık: ders görünümü');canvas.after(tip)}
  energyReference={draw:drawRef,focus(name){if(disposed||!['top','macro','iso','right'].includes(name))return null;detail.open=true;view.value=name;refCamera?.reset(false);return drawRef()},visible:()=>detail.open,dispose(){disposed=true;refCamera?.dispose();release()}};
 }
 let embeddedSentence=-1;
 function update(){if(!guard())state.enabled=false;power.disabled=!guard();power.textContent=state.enabled?'Sanal enerjiyi kes':'Sanal enerjiyi ver';capture.disabled=!state.enabled||record.observations.length>=32;$('message').textContent=M.gate(state)||(!guard()?'Önce sanal hazırlık kontrollerini değerlendir.':state.enabled?'Sanal enerji açık.':'Sanal enerji kapalı.');const r=M.calc(state),p=$('measure');p.replaceChildren(el('h3','Sanal gösterge: '+fmtRead(r)),el('p',r.status),table([[fmt(r.U),fmt(r.I),fmt(r.branch),fmt(r.P),fmt(r.Q),fmt(r.S),r.pf===null?'—':fmt(r.pf)]],['U (V)','I (A)','Dal (A)','P (W)','Q (var)','S (VA)','P/S']));p.append(el('p',explainMeasurement(state,r)));if(d.key==='volt'){showVoltageStudy(p,state);showPolarity(p,state)}if(d.key==='amp'||d.key==='units')showCurrentStudy(p,state);if(d.key==='amp')showCurrentApplication(p,state);if(d.key==='clamp')showClampStudy(p,state);if(d.key==='energy')showEnergyStudy(p,state);if(d.key==='freq')showFrequencyStudy(p,state);if(d.key==='watt'||d.key==='cos')showPowerStudy(p,state);if(d.key==='clamp')p.append(el('p','İşaretli net akım: '+(state.clamp==='both'?'+I − I = 0':'tek iletken +I')+'; uyumsuz sensörde ölçüm geçersiz.'));schematic();wave(r);draw();energyReference?.draw();if(window.parent!==window&&embeddedSentence>=0)window.parent.postMessage({type:'edu:r125:measurement-reading',version:1,topic:d.key,stage:'live',sentence:embeddedSentence,voltage:r.U,current:r.I,power:r.P,frequency:r.live&&r.ac?state.frequency:null,pf:r.pf,energy:state.energy,enabled:state.enabled},'*')}
 // Embedded R125 sentence bridge. Safety gates and manual energization remain authoritative.
 if(window.parent!==window)window.addEventListener('message',event=>{
  if(event.source!==window.parent||!event.data||event.data.version!==1||!['edu:r125:measurement-preset','edu:r125:measurement-step'].includes(event.data.type))return;
  if(event.data.type==='edu:r125:measurement-step'&&event.data.version===1&&d.key==='energy'){
   const min=event.data.minutes;
   if(![1,10].includes(min))return;
   const before=state.energy;
   if(guard()&&state.enabled&&state.main&&state.load1&&state.minutes+min<=10000000){
    const next=M.step(state,min);
    if(next.energy<=10000){Object.assign(state,next);update()}
   }
   const r=M.calc(state);
   window.parent.postMessage({type:'edu:r125:measurement-reading',version:1,topic:d.key,stage:'time',sentence:event.data.sentence,voltage:r.U,current:r.I,power:r.P,frequency:r.live&&r.ac?state.frequency:null,pf:r.pf,energy:state.energy,minutes:state.minutes,delta:state.energy-before,enabled:state.enabled},'*');
   return;
  }
  const cue=event.data.preset;
  if(!cue||cue.topic!==d.key||!Number.isInteger(cue.sentence)||cue.sentence<0||cue.sentence>100||!['prepare','open','load','observe'].includes(cue.stage))return;
  embeddedSentence=cue.sentence;
  // A sentence cue must not repeatedly cut student-approved virtual power.
  // Only an explicit open/prepare transition changes the switch; other cues
  // preserve the student's circuit and all accumulated meter readings.
  if(cue.stage==='open'||cue.stage==='prepare'){
   state.enabled=false;
   state.main=false;
   state.load1=cue.stage!=='open';
   if('load2'in inputs)state.load2=false;
   for(const k of ['main','load1','load2'])if(k in inputs)inputs[k].checked=state[k];
  }
  update();
  const r=M.calc(state);
  window.parent.postMessage({type:'edu:r125:measurement-reading',version:1,topic:d.key,stage:cue.stage,sentence:cue.sentence,voltage:r.U,current:r.I,power:r.P,frequency:r.live&&r.ac?state.frequency:null,pf:r.pf,energy:state.energy,enabled:state.enabled},'*');
 });
 $('view').onchange=$('zoom').oninput=()=>{mainCamera?.reset(false);draw()};window.addEventListener('resize',()=>{draw();energyReference?.draw()});document.addEventListener('visibilitychange',()=>{if(document.hidden){state.enabled=false;stopVoice();update()}});window.addEventListener('pagehide',e=>{state.enabled=false;stopVoice();if(!e.persisted){mainCamera?.dispose();renderer?.dispose();energyReference?.dispose()}});window.addEventListener('pageshow',e=>{if(e.persisted)update()});
 if(d.key==='energy')$('zoom').value='7.4';
 try{renderer=P.create($('scene'),t=>$('renderStatus').textContent=t,cueGeometry(M.geometry,'main'),()=>({target:.45,panelFit:d.key==='energy'}));}catch{$('renderStatus').textContent='3D erişilemiyor; şema ve ölçümler kullanılabilir.'}if(d.key==='energy'&&window.EDU_DIRECT_CAMERA){mainCamera=window.EDU_DIRECT_CAMERA.attach($('scene'),{base:mainBase,redraw:draw,min:3,max:24});const dock=$('view').closest('details');if(dock)dock.hidden=true;ctl.before($('scene'));const tip=el('small','Sürükle: döndür · Tekerlek: yakınlaş/uzaklaş · Çift tık: ders görünümü');$('scene').after(tip)}mountEnergyReference();showObservations();update();
window.EDU_GUIDED_AUDIO.attach({show(i){$('cue').value=String(i);$('cue').onchange()},current:()=>Number($('cue').value)||0,cancel(){stopVoice()},voiceIds:{"repeat":"speak","pause":"pauseVoice","resume":"resumeVoice","stop":"stopVoice"}});$('voiceEnabled').onchange=stopVoice;for(const id of ['rate','volume'])$(id).onchange=stopVoice;
 if(d.key==='energy'&&window.EDU_R125_GUIDED_PILOT){const host=el('section');host.id='eduNineStage';$('lab').before(host);guidedPilot=window.EDU_R125_GUIDED_PILOT.mount({ctx:window.EDU_AUDIO_CONTEXT,d,M,host,readLab:guidedLab,recoverLab:recoverGuided,currentPart:()=>window.EDU_GUIDED_AUDIO.currentPart(),inspectVisual:()=>{energyReference?.focus('macro');$('energyReferenceScene')?.scrollIntoView({block:'center'})},selectPart:id=>window.EDU_GUIDED_AUDIO.selectPart(id),subscribePart:f=>window.EDU_GUIDED_AUDIO.subscribePart(f),makeShell:()=>window.EDU_GOLDEN_SHELL.mount({host,lab:$('lab'),teacher:$('caption').closest('section'),goal:$('goal').closest('section'),assessment:$('quiz').closest('section'),compare:$('eduMeasureCompare'),title:d.title,source:$('source').textContent,stopVoice,redraw:()=>{draw();energyReference?.draw()},focusPart:(id,detail)=>{if(detail){if(detail.clear){clearRichPose();richVisual?.clear();delete $('renderStatus').dataset.richSentence;delete $('renderStatus').dataset.richRendered;return}const V=window.EDU_R125_SENTENCE_VISUAL;if(!V)return;richPlans??=V.plans();const sentencePlan=richPlans.get(detail.cue?.id),f=V.frame(sentencePlan,detail.cue,detail.time,detail.mode);if(!f){clearRichPose();richVisual?.clear();delete $('renderStatus').dataset.richSentence;delete $('renderStatus').dataset.richRendered;return}richVisual??=V.mount($('scene'));richVisual.update(f);const moved=setRichPose(rich3D?.pose(f)||null);if(!detail.camera){if(moved){const m=draw(),v=energyReference?.visible()?energyReference.draw():null;$('renderStatus').dataset.richRendered=String(!!(m?.width>0&&m?.height>0&&(!sentencePlan.reference||v?.width>0&&v?.height>0)))}return;}$('view').value=sentencePlan.view;mainCamera?.reset(false);const mainReceipt=draw(),refReceipt=sentencePlan.reference?energyReference?.focus(sentencePlan.reference):energyReference?.visible()?energyReference.draw():null;const status=$('renderStatus');status.dataset.richSentence=sentencePlan.id;status.dataset.richRendered=String(!!(mainReceipt?.width>0&&mainReceipt?.height>0&&(!sentencePlan.reference||refReceipt?.width>0&&refReceipt?.height>0)));return}clearRichPose();richVisual?.clear();delete $('renderStatus').dataset.richSentence;delete $('renderStatus').dataset.richRendered;const plan=window.EDU_R125_PEDAGOGY.focus(id);if(!plan)return;let info=$('guidedCueFocus');if(!info){info=el('p');info.id='guidedCueFocus';info.className='keypoint';$('scene').before(info)}info.textContent=plan.note;$('view').value=plan.view;mainCamera?.reset(false);draw();if(plan.reference)energyReference?.focus(plan.reference);$('renderStatus').dataset.guidedCue=id}}),renderReady:()=>{const main=draw(),ref=energyReference?.visible()?energyReference.draw():null;return !!(main?.width>0&&main?.height>0&&ref?.width>0&&ref?.height>0)},focus:id=>$(id)?.scrollIntoView({block:'center'})});}
})();
