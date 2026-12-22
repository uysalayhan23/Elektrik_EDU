'use strict';
(function(){
 const D=window.EDU_BATCH,M=window.EDU_BATCH_MODEL,P=window.EDU_R28_PBR,$=id=>document.getElementById(id),el=(tag,t)=>{const n=document.createElement(tag);if(t!==undefined)n.textContent=t;return n};
 const d=D.find(x=>x.key===new URLSearchParams(location.search).get('lesson'))||D[0],state={key:d.key,kind:d.kind,stage:0,enabled:false,mode:'single',voltage:12,resistance:24,sw:[false,false,false,false,false]},fmt=n=>Number(n).toLocaleString('tr-TR',{maximumFractionDigits:3});
 const gold42=M.gold42(d.key);
 if(gold42){
  document.body.dataset.eduGold42='true';document.body.dataset.eduTopic42=d.key;
  $('scene').setAttribute('aria-label',M.topic42[d.key].scene);
  $('view').value='iso';$('zoom').value=d.key==='meters'?'7.4':'6.8';
  if(d.key==='terms'){state.range=20;state.resolution=.01;}
 }
 let renderer=null,voice=null,storage=null,raw=null,record={version:1,lesson:d.id,answers:{},note:'',observations:[]},views=[];
 const key='Elektrik_EDU:'+d.id+':batch:v1';
 function validate(x){if(!x||x.version!==1||x.lesson!==d.id||typeof x.note!=='string'||x.note.length>4000||!x.answers||typeof x.answers!=='object'||Array.isArray(x.answers)||!Array.isArray(x.observations)||x.observations.length>32)throw Error('Yedek geçersiz.');const a={};for(const [k,v] of Object.entries(x.answers)){if(!/^(0|[1-9]\d*)$/.test(k)||!d.questions[Number(k)]||!Number.isInteger(v)||v<0||v>=d.questions[Number(k)][1].length)throw Error('Geçersiz cevap.');a[k]=v}const observations=x.observations.map(o=>{if(!Array.isArray(o)||o.length!==5||!o.every(v=>typeof v==='boolean'))throw Error('Geçersiz gözlem');return o.slice()});return {version:1,lesson:d.id,answers:a,note:x.note,observations}}
 try{storage=window.localStorage;raw=storage.getItem(key);if(raw!==null){if(raw.length>100000)throw Error('size');record=validate(JSON.parse(raw))}$('saveStatus').textContent='Tarayıcı çalışma kaydı hazır.'}catch{storage=null;$('saveStatus').textContent='Yerel kayıt açılamadı; eski veri silinmedi. JSON yedeği kullanılabilir.'}
 function save(){if(!storage)return;try{if(storage.getItem(key)!==raw)throw Error('conflict');const val=JSON.stringify(record);storage.setItem(key,val);raw=val;$('saveStatus').textContent='Cevap, not ve uygun gözlemler kaydedildi.'}catch{storage=null;$('saveStatus').textContent='Kayıt engelli veya çakışıyor; eski kayıt silinmedi. JSON yedeği al.'}}
 $('title').textContent=d.order;$('lessonHeading').textContent=d.title;$('source').textContent='s. '+d.pages.join('–');$('goal').textContent=d.goal;$('bridge').textContent=d.bridge;document.title=d.title+' — Elektrik EDU';
 for(const x of D){const a=el('a',x.order+' '+x.title);a.href='lesson.html?lesson='+x.key;if(x===d)a.setAttribute('aria-current','page');$('nav').append(a)}
 d.sections.forEach(([h,t])=>{const a=el('article');a.append(el('h3',h),el('p',t));$('sections').append(a)});
 window.EDU_AUDIO_CONTEXT.titles.forEach((title,i)=>{const o=el('option',title);o.value=String(i);$('cue').append(o)});function stopVoice(){window.EDU_GUIDED_AUDIO.stop();if(voice){voice.onend=voice.onerror=null;voice=null;window.speechSynthesis?.cancel()}}function cue(){stopVoice();if(gold42)$('lessonHeading').textContent='s. '+d.pages.join('–')+' · '+window.EDU_AUDIO_CONTEXT.titles[Number($('cue').value)||0];$('caption').textContent=window.EDU_AUDIO_CONTEXT.groups[Number($('cue').value)||0][0].text;window.EDU_GUIDED_AUDIO.afterCue()}$('cue').onchange=cue;cue();
 
 const quizReview=el('div'),quizProgress=el('p'),reviewAll=el('button','Tüm soruları göster'),reviewNeeded=el('button','Eksik veya yanlış soruları tekrar çalış'),reviewNotice=el('p');let reviewMode=false;
 quizProgress.setAttribute('role','status');reviewNotice.setAttribute('role','status');reviewAll.type=reviewNeeded.type='button';quizReview.append(quizProgress,reviewAll,reviewNeeded,reviewNotice);$('quiz').append(quizReview);
 function needsReview(i){return record.answers[i]!==d.questions[i][2]}
 function filterReview(mode){reviewMode=mode;let visible=0;views.forEach((v,i)=>{v.article.hidden=mode&&!needsReview(i);if(!v.article.hidden)visible++});reviewAll.setAttribute('aria-pressed',String(!mode));reviewNeeded.setAttribute('aria-pressed',String(mode));reviewNotice.textContent=mode?(visible?visible+' soru tekrar çalışmak için gösteriliyor. Yeniden süzmek için aynı düğmeyi kullan.':'Tüm ana sorular doğru. İstersen bütün sorulara yeniden bakabilirsin.'):'Bütün ana sorular gösteriliyor.'}
 function answers(){let n=0,answered=0;views.forEach((v,i)=>{const j=record.answers[i],q=d.questions[i];if(Number.isInteger(j)&&j>=0&&j<q[1].length)answered++;if(j===q[2])n++;v.buttons.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===j)));v.f.textContent=j===undefined?'Bir seçenek seç.':(j===q[2]?'Doğru. ':'Bir daha düşünelim. ')+q[3]});$('score').textContent=n+' / '+d.questions.length+' doğru (ana sorular)';quizProgress.textContent=answered+' cevaplandı · '+(answered-n)+' yanlış · '+(d.questions.length-answered)+' boş';if(reviewMode)reviewNotice.textContent='Tekrar çalışılacak '+(d.questions.length-n)+' soru kaldı. Son cevabın ve açıklaman görünür; yeniden süzmek için tekrar çalış düğmesini kullan.'}
 d.questions.forEach(([q,opts],i)=>{const a=el('article'),f=el('p'),buttons=[];f.setAttribute('aria-live','polite');a.append(el('h3',(i+1)+'. '+q));opts.forEach((t,j)=>{const b=el('button',t);b.type='button';b.onclick=()=>{record.answers[i]=j;answers();save()};buttons.push(b);a.append(b)});a.append(f);views.push({buttons,f,article:a});$('quiz').append(a)});reviewAll.onclick=()=>filterReview(false);reviewNeeded.onclick=()=>filterReview(true);answers();filterReview(false);
 $('noteLabel').textContent=d.note||'Vaka değerlendirmesi ve kendi açıklamaların';$('note').value=record.note;$('note').oninput=()=>{record.note=$('note').value.slice(0,4000);save()};
 $('backup').onclick=()=>{try{const url=URL.createObjectURL(new Blob([JSON.stringify(record,null,2)],{type:'application/json'})),a=el('a');a.href=url;a.download=d.id+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);$('saveStatus').textContent='Yedek tarayıcıya gönderildi.'}catch{$('saveStatus').textContent='Yedek oluşturulamadı.'}};
 $('import').onchange=async()=>{const f=$('import').files?.[0];if(!f)return;try{if(f.size>100000)throw Error('Yedek çok büyük.');const x=validate(JSON.parse(await f.text()));if(!confirm('Bu dersin mevcut kayıtları yerine yedek açılsın mı?'))return;record=x;$('note').value=x.note;answers();filterReview(false);showObservations();save()}catch{$('saveStatus').textContent='Yedek reddedildi; mevcut veri korunuyor.'}finally{$('import').value=''}};
 function attachAudio(){window.EDU_GUIDED_AUDIO.attach({show(i){$('cue').value=String(i);$('cue').onchange()},current:()=>Number($('cue').value)||0,cancel(){stopVoice()},playFromCurrent:gold42,voiceIds:{"repeat":"speak","pause":"pauseVoice","resume":"resumeVoice","stop":"stopVoice"}});$('voiceEnabled').onchange=stopVoice;for(const id of ['rate','volume'])$(id).onchange=stopVoice;}
 // Preserve imported legacy five-switch observations without changing the record schema.
 function showObservations(){const p=$('observations');if(!p)return;p.replaceChildren();if(record.observations.length){p.append(el('h3','Önceki kayıtlı gözlemler'));const list=el('ol');for(const o of record.observations)list.append(el('li',o.map((v,i)=>'S'+(i+1)+': '+(v?'1':'0')).join(' · ')));p.append(list)}}
 if(d.kind==='review'){
  $('lab').hidden=true;const p=$('extra');p.append(el('h2','Yapılandırılmış kartlar'));for(const [name,opts,right] of d.grid){const f=el('fieldset'),legend=el('legend',name),result=el('p'),inputs=[];f.append(legend);opts.forEach(t=>{const l=el('label'),c=el('input');c.type='checkbox';inputs.push(c);l.append(c,document.createTextNode(' '+t));f.append(l)});const b=el('button','Kontrol et');b.onclick=()=>{const chosen=inputs.flatMap((x,i)=>x.checked?[i]:[]);result.textContent=JSON.stringify(chosen)===JSON.stringify(right)?'Doğru sınıflandırma.':'Seçimini yeniden değerlendir. Doğru grup: '+right.map(i=>opts[i]).join(', ')};f.append(b,result);p.append(f)}
  p.append(el('h2','Araç ve görev eşleştirme'));for(const [name,right] of d.matches){const l=el('label',name+' '),sel=el('select'),r=el('span');const opts=['Seç',...d.matches.map(x=>x[1]).sort((a,b)=>a.localeCompare(b,'tr'))];opts.forEach(t=>{const o=el('option',t);o.value=t;sel.append(o)});sel.onchange=()=>r.textContent=sel.value===right?' Doğru.':' Yeniden değerlendir.';l.append(sel,r);p.append(l)}
  p.append(el('h2','Vaka açıklamaları'));d.open.forEach(t=>p.append(el('p',t)));p.append(el('p','Açıklamaları aşağıdaki not alanında numaralayarak yaz. Kart ve eşleştirme seçimleri bu oturuma aittir; ana sorular ve notlar yedeklenir.'));attachAudio();return;
 }
 if(gold42){
  const diagram=el('div');diagram.id='liveDiagram';$('measure').parentElement.insertBefore(diagram,$('measure'));
  const h=$('measure').parentElement.querySelector('h3');h.textContent=M.topic42[d.key].title+' · canlı şema';
  const sceneTitle=$('lab').querySelector('figure h3');if(sceneTitle)sceneTitle.textContent=M.topic42[d.key].scene;
  const readout=el('strong');readout.id='circuitReadout';$('controls').after(readout);
  const note=el('p','Özgün pekiştirme · '+M.topic42[d.key].caption+' Temsilî sanal cihazlar; gerçek cihaz boyutları veya kitap görseli değildir.');note.className='gold42-model-note';$('lab').after(note);
 }
 const ctl=$('controls');function select(label,values,initial,fn){const l=el('label',label+' '),s=el('select');for(const [v,t] of values){const o=el('option',t);o.value=String(v);s.append(o)}s.value=String(initial);s.onchange=()=>{fn(s.value);update()};l.append(s);ctl.append(l);return s}
 let energy=null,confirmations=[],switchInputs=[];
 function guard(){return confirmations.every(c=>c.checked)}
 if(d.kind==='project'){
  const labHeading=$('labTitle')||$('lab').querySelector('h3');if(labHeading)labHeading.textContent='3D işlem basamakları';select('Görünüm',d.stages.map((t,i)=>[i,t]),0,v=>state.stage=Number(v));$('message').textContent='Basamak seçimi yalnız parçanın temsili durumunu gösterir; gerçek işlemi çalıştırmaz.';
 }else{
  ['Bağlantı ve uygun yük değerlendirildi','Yalnız ideal düşük gerilimli sanal devre'].forEach(t=>{const l=el('label'),c=el('input');c.type='checkbox';confirmations.push(c);c.onchange=()=>{if(!guard())state.enabled=false;update()};l.append(c,document.createTextNode(' '+t));$('safety').append(l)});
  {select('Bağlantı',[['single','Tek yük'],['open','Açık devre'],['series','İki seri yük'],['parallel','İki paralel yük'],['short','Kaynak kısa devre arıza uyarısı']],state.mode,v=>{state.mode=v;state.enabled=false});select('Kaynak (V)',[[6,'6'],[12,'12'],[18,'18']],12,v=>{state.voltage=Number(v);state.enabled=false});select('Her yük (Ω)',[[12,'12'],[24,'24'],[48,'48']],24,v=>{state.resistance=Number(v);state.enabled=false});if(d.key==='terms'){
   select('Analog V kademesi',[[10,'0–10 V'],[20,'0–20 V'],[200,'0–200 V']],state.range,v=>state.range=Number(v));
   select('Dijital örnek adımı',[[.01,'0,01 V'],[.1,'0,1 V']],state.resolution,v=>state.resolution=Number(v));
  }
  energy=el('button','Sanal enerjiyi ver / kes');energy.onclick=()=>{if(guard()&&state.mode!=='short')state.enabled=!state.enabled;update()};ctl.append(energy)}
 }
 function table(rows,heads){const t=el('table'),h=el('tr');heads.forEach(v=>h.append(el('th',v)));const thead=el('thead');thead.append(h);t.append(thead);const body=el('tbody');rows.forEach(row=>{const tr=el('tr');row.forEach(v=>tr.append(el('td',String(v))));body.append(tr)});t.append(body);return t}
 function draw(){if(!renderer)return;try{renderer.draw(state,{...P.presets[$('view').value],distance:Number($('zoom').value)})}catch{$('renderStatus').textContent='3D çizim açılamadı; öğretim ve sayısal çözüm kullanılabilir.'}}
 function explainCalculation(s,r){
if(s.kind==='project')return 'Görünüm basamağı '+(s.stage+1)+' / 4. Seçim, tamamlanmış fiziksel işçilik değil, parçanın temsilî aşamasını gösterir. Ölçü ve bağlantı kontrolü ayrı değerlendirilir.';
if(r.warning)return 'İdeal kısa devrede R = 0 olduğundan U/R için sonlu akım belirlenemez. Bu sanal modelde enerji engellenir.';
const i=r.source??r.i,p=r.loads.reduce((n,x)=>n+x.p,0),u=s.enabled?(Number(s.voltage)):0;
let t='Kaynak gücü = U × I = '+fmt(u)+' × '+fmt(i)+' = '+fmt(u*i)+' W; yük güçleri toplamı '+fmt(p)+' W. '+(s.mode==='open'?'Açık devrede akım sıfırdır. ':'');
if(s.key==='quantities')t+='İki saatlik sabit güç örneği E = P × 2 = '+fmt(p*2)+' Wh.';
if(s.key==='terms'){const v=M.instrument(s,r);t+='Analog sınıf 1,5: '+fmt(v.range)+' × 1,5 / 100 = '+fmt(v.analogError)+' V; aralık dışındaysa geçerli analog okuma yok.';}
return t+' İdeal modeldir; fiziksel ölçüm değildir.';}

function update(){const p=$('measure');p.replaceChildren();if(d.kind==='project'){p.append(el('p',d.stages[state.stage]+' · '+(state.stage===3?'Son biçim temsili; delik/bağlantı detayları imalat için kullanılmaz.':'Ham ölçüler kaynakla ilişkilidir; delik konumları temsili.')))}else{if(!guard()||state.mode==='short')state.enabled=false;energy.disabled=!guard()||state.mode==='short';energy.textContent=state.enabled?'Sanal enerjiyi kes':'Sanal enerjiyi ver';$('message').textContent=!guard()?'Önce iki sanal hazırlık kontrolünü değerlendir.':state.mode==='short'?'Kaynak kısa devresi: sanal enerji engellendi.':'Sanal enerji '+(state.enabled?'açık.':'kapalı.');const res=M.simple(state);if(gold42){$('liveDiagram').innerHTML=M.schematic(state);$('circuitReadout').textContent='U = '+fmt(res.u)+' V · I = '+fmt(res.i)+' A · P = '+fmt(res.p)+' W';}if(res.warning)p.append(el('p',res.warning));else{p.append(el('p','Kaynak akımı: '+fmt(res.source??res.i)+' A · yük toplam gücü: '+fmt(res.loads.reduce((a,l)=>a+l.p,0))+' W'));p.append(table(res.loads.map(l=>[d.key==='terms'?l.id.replace('L','R'):l.id,fmt(l.u),fmt(l.i),fmt(l.p),l.p>1e-8?'Güç alıyor':'Güç almıyor']),['Yük','U (V)','I (A)','P (W)','İdeal durum']));if(d.key==='quantities')p.append(el('p','2 saat için enerji: '+fmt(res.p*2)+' Wh · 50 Hz örneğinde periyot 20 ms.'));if(d.key==='terms'){const v=M.instrument(state,res);
 p.append(el('p','R1: '+fmt(v.voltage)+' V · Analog 0–'+v.range+' V: '+(v.overRange?'ARALIK DIŞI — geçerli okuma yok':fmt(v.voltage)+' V')+' · sınıf 1,5: ±'+fmt(v.analogError)+' V.'));
 p.append(el('p','Dijital karşılaştırma örneği (ayrı): '+v.digital.toFixed(v.step===.01?2:1).replace('.',',')+' V · adım '+fmt(v.step)+' V · ±(%1 okuma + 2 basamak) = ±'+fmt(v.digitalError)+' V.'));
 }if(d.key==='meters'){const v=M.instrument(state,res);p.append(el('p','V1 analog: '+fmt(v.voltage)+' V · V2 dijital: '+v.digital.toFixed(2).replace('.',',')+' V. Aynı iki düğüm; ideal sanal ölçüm.'))}}p.append(el('p',explainCalculation(state,res)))}if(d.kind==='project')p.append(el('p',explainCalculation(state,null)));draw()}
 $('view').onchange=draw;$('zoom').oninput=draw;window.addEventListener('resize',draw);document.addEventListener('visibilitychange',()=>{if(document.hidden){state.enabled=false;stopVoice();update()}});window.addEventListener('pagehide',e=>{state.enabled=false;stopVoice();if(!e.persisted)renderer?.dispose()});window.addEventListener('pageshow',e=>{if(e.persisted)update()});
 try{renderer=P.create($('scene'),t=>$('renderStatus').textContent=t,M.geometry,()=>({target:gold42?.22:.7}));}catch{$('renderStatus').textContent='3D erişilemiyor; sayısal çalışma kullanılabilir.'}showObservations();update();
attachAudio();
 if(gold42){
  const dialog=$('edu-assessment-dialog'),close=$('edu-assessment-close'),open=el('button','Alıştırmalara geç →');open.type='button';open.id='eduAssessmentOpen';open.hidden=true;
  $('lesson').append(open);
  open.onclick=()=>{stopVoice();if(!dialog.open)dialog.showModal()};close.onclick=()=>dialog.close();
  dialog.addEventListener('close',()=>open.focus());
  const reference=document.querySelector('.edu-narration-reference');if(reference){reference.classList.add('gold42-audio-settings');$('safety').after(reference);}
  // Keep the original comparison exercise accessible inside the assessment, not in a trailing legacy page.
  const comparison=$('eduMeasureCompare');if(comparison)dialog.append(comparison);
 }
})();
