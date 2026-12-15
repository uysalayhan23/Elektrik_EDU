'use strict';
(function(){
 const D=window.EDU_EARTH10,M=window.EDU_EARTH10_MODEL,P=window.EDU_R28_PBR,$=id=>document.getElementById(id),el=(tag,t)=>{const n=document.createElement(tag);if(t!==undefined)n.textContent=t;return n};
 const d=D.find(x=>x.key===new URLSearchParams(location.search).get('lesson'))||D[0],state=M.initial(d.key),fmt=n=>Number(n).toLocaleString('tr-TR',{maximumFractionDigits:3});
 let renderer=null,voice=null,storage=null,raw=null,record={version:1,lesson:d.id,answers:{},note:'',observations:[]},views=[];
 const key='Elektrik_EDU:'+d.id+':earth10:v1';
 function validate(x){if(!x||x.version!==1||x.lesson!==d.id||typeof x.note!=='string'||x.note.length>4000||!x.answers||typeof x.answers!=='object'||Array.isArray(x.answers)||!Array.isArray(x.observations)||x.observations.length>32)throw Error('Yedek geçersiz.');const a={};for(const [k,v] of Object.entries(x.answers)){if(!/^(0|[1-9]\d*)$/.test(k)||!d.questions[Number(k)]||!Number.isInteger(v)||v<0||v>=d.questions[Number(k)][1].length)throw Error('Geçersiz cevap.');a[k]=v}const observations=x.observations.map(o=>{if(!o||o.key!==d.key||typeof o.power!=='boolean'||Object.entries(M.choices).some(([k,v])=>!v.includes(o[k])))throw Error('Geçersiz gözlem');return Object.fromEntries(Object.keys(M.initial(d.key)).map(k=>[k,o[k]]))});return {version:1,lesson:d.id,answers:a,note:x.note,observations}}
 try{storage=window.localStorage;raw=storage.getItem(key);if(raw!==null){if(raw.length>100000)throw Error('size');record=validate(JSON.parse(raw))}$('saveStatus').textContent='Tarayıcı çalışma kaydı hazır.'}catch{storage=null;$('saveStatus').textContent='Yerel kayıt açılamadı; eski veri silinmedi. JSON yedeği kullanılabilir.'}
 function save(){if(!storage)return;try{if(storage.getItem(key)!==raw)throw Error('conflict');const val=JSON.stringify(record);storage.setItem(key,val);raw=val;$('saveStatus').textContent='Cevap, not ve uygun gözlemler kaydedildi.'}catch{storage=null;$('saveStatus').textContent='Kayıt engelli veya çakışıyor; eski kayıt silinmedi. JSON yedeği al.'}}
 $('title').textContent=d.orderText+' · '+d.title;$('source').textContent='Tesisat Atölyesi 10 · s. '+d.pages.join('–');$('goal').textContent=d.goal;$('bridge').textContent=d.bridge;document.title=d.title+' — Elektrik EDU';
 const prior=el('a','← Temel Elektrik-Elektronik');prior.href='../book-end/lesson.html?lesson=review';$('nav').append(prior);for(const x of D){const a=el('a',x.orderText+' '+x.title);a.href='lesson.html?lesson='+x.key;if(x===d)a.setAttribute('aria-current','page');$('nav').append(a)}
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

















 const ctl=$('controls'),safe=el('input');safe.type='checkbox';const l=el('label');l.append(safe,document.createTextNode(' Yalnız sanal 12 V örnek devre ve montaj maketi.'));$('safety').append(l);let power=null;const f=n=>Number(n).toLocaleString('tr-TR',{maximumFractionDigits:3}),electrical=['importance','definition','care'].includes(d.key),app=['rodapp','stripapp'].includes(d.key),foundation=['foundation','ring'].includes(d.key);
 function select(k,t,vs,names={}){const l=el('label',t+' '),s=el('select');vs.forEach(v=>{const o=el('option',names[v]||String(v));o.value=String(v);s.append(o)});s.value=String(state[k]);s.onchange=()=>{state[k]=typeof state[k]==='number'?Number(s.value):s.value;if(app&&['pe','joint','part'].includes(k))state.stage=0;update()};l.append(s);ctl.append(l)}
 function btn(t,fn){const b=el('button',t);b.onclick=()=>{fn();update()};ctl.append(b);return b}
 const peNames={good:'Sağlam',loose:'Gevşek',corroded:'Korozyonlu',open:'Kopuk'};
 if(electrical||app)select('pe','Koruma yolu',M.choices.pe,peNames);
 if(electrical){select('fault','Yalıtım arızası',M.choices.fault,{0:'Yok',1:'Var'});power=el('input');power.type='checkbox';const p=el('label','Sanal kaynak ');p.append(power);ctl.append(p);power.onchange=()=>{state.power=power.checked;update()}}
 if(d.key==='types')select('topology','Topoloji',M.choices.topology,{single:'Tekil',star:'Yıldız',multiple:'Çoklu',mesh:'Ağ'});
 if(foundation){select('ring','Çevre',M.choices.ring,{0:'Kesik',1:'Kapalı'});select('cross','İç bağlantı',M.choices.cross,{0:'Yok',1:'Var'});select('rho','Özdirenç Ω·m',M.choices.rho);select('length','Çubuk boyu m',M.choices.length);select('diam','Çap m',M.choices.diam)}
 if(d.key==='equipment'||d.key==='rodapp')select('part','Ekipman',d.key==='rodapp'?['rod','clamp']:M.choices.part,{rod:'Çubuk',strip:'Şerit',braid:'Örgü',clamp:'Kelepçe'});
 if(d.key==='stripapp')select('joint','Bağlantı',M.choices.joint,{strips:'Şerit–şerit',rebar:'Şerit–donatı'});
 if(app||d.key==='equipment')select('explode','Parçaları ayır',M.choices.explode,{0:'Birleşik',.4:'Yakın',.8:'Ayrılmış'});
 if(app){['Hazırlık','Uyum kontrolü','Sanal birleşim','Süreklilik kontrolü'].forEach((t,i)=>btn(t,()=>{$('message').textContent=safe.checked&&M.step(state,i)?'Sanal adım kaydedildi.':'Adım sırası veya bağlantı uygun değil.'}));btn('Başa dön',()=>{state.stage=0})}
 safe.onchange=()=>{if(!safe.checked){state.power=false;state.stage=0}update()};
 const capture=btn('Gözlemi kaydet',()=>{if(safe.checked&&record.observations.length<32){record.observations.push({...state});showObservations();save()}});
 function table(rows,heads){const t=el('table'),h=el('tr');heads.forEach(v=>h.append(el('th',v)));t.append(h);rows.forEach(row=>{const tr=el('tr');row.forEach(v=>tr.append(el('td',String(v))));t.append(tr)});return t}
 function compareObservations(a,b){if(a.key!==b.key)return 'Farklı deneyler karşılaştırılmaz.';const x=M.calc(a),y=M.calc(b);return 'Son − önceki: model arıza akımı farkı '+f(y.i-x.i)+' A; gövde gerilimi farkı '+f(y.v-x.v)+' V; ideal çubuk direnci farkı '+f(y.rod-x.rod)+' Ω. '+(b.pe==='open'?'PE yolu açık; sıfır arıza akımı güvenlik göstergesi değildir. ':'')+'Gerçek topraklama veya dokunma güvenliği kabulü değildir.'}
 function showObservations(){const p=$('observations');p.replaceChildren(el('h3','Kayıtlı deneyler'));if(record.observations.length)p.append(table(record.observations.map((s,i)=>{const r=M.calc(s);return [i+1,peNames[s.pe],f(r.i),f(r.v),f(r.rod),s.stage]}),['No','PE','A','V','Çubuk Ω','Adım']));if(record.observations.length>=2)p.append(el('p',compareObservations(record.observations.at(-2),record.observations.at(-1))))}
 function draw(){if(!renderer)return;try{renderer.draw(state,{...P.presets[$('view').value],distance:Number($('zoom').value)})}catch{$('renderStatus').textContent='3D açılamadı; hesap kullanılabilir.'}}
 function explainCalculation(s,r){
if(['importance','definition','care'].includes(s.key)){if(!s.power||!s.fault)return 'Sanal arıza etkin değil; arıza akımı ve gövde potansiyeli sıfır. Bu değerler gerçek tesisat güvenliği kanıtı değildir.';if(s.pe==='open')return 'İdeal PE yolu açık: akım sıfır, model gövde potansiyeli '+f(r.v)+' V. Akım olmaması güvenli temas anlamına gelmez.';const R={good:.1,loose:2,corroded:10}[s.pe];return 'İdeal çevrim: 12 / (2 + '+f(R)+') = '+f(r.i)+' A. Gövde potansiyeli I × R = '+f(r.v)+' V; örnek PE kaybı I²R = '+f(r.loss)+' W. Gerçek dokunma sınırı veya koruma koordinasyonu hesaplanmaz.'}
if(['foundation','ring'].includes(s.key))return 'Geometrik şerit boyu 40'+(s.cross?' + 8':'')+' = '+r.ringLength+' m; çevre '+(r.continuous?'kapalı':'açık')+'. Tek çubuk için mevcut yaklaşık model: ρ/(2πL) × ln(4L/d) = '+f(r.rod)+' Ω. Zemin homojen varsayılır; ring veya birleşik elektrot direnci değildir.';
if(s.key==='equipment')return 'Örnek şerit kesiti 30 × 3,5 = '+r.area+' mm². Bu geometrik alan, mevzuat uygunluğu veya taşıma kapasitesi hesabı değildir.';
if(s.key==='types')return 'Topoloji seçimi: '+({single:'tekil',star:'yıldız',multiple:'çoklu',mesh:'ağ'}[s.topology])+'. Ortak bağlantı noktalarını karşılaştır; bu geometri gerçek TN/TT/IT sistemi veya sayısal elektrot ağı çözümü değildir.';
return 'Sanal adım '+s.stage+' / 4; bağlantı durumu '+(s.pe==='good'?'modelde uygun varsayılıyor':'modelde kusurlu')+'. '+(r.accepted?'Örnek karar dizisi tamamlandı.':'Örnek karar dizisi henüz tamamlanmadı.')+' Fiziksel montaj, tork ve süreklilik kabulü yerine geçmez.';}

function update(){if(!safe.checked)state.power=false;if(power){power.checked=state.power;power.disabled=!safe.checked}const r=M.calc(state),p=$('measure');p.replaceChildren();if(electrical)p.append(el('h3','Sanal direnç devresi'),table([['Arıza akımı A',f(r.i)],['Gövde potansiyeli V',f(r.v)],['Örnek PE kaybı W',f(r.loss)]],['Büyüklük','Değer']),el('p','Açma cihazı, insan vücudu veya gerçek TN/TT/IT devresi modellenmemiştir.'));
 if(foundation)p.append(el('h3','Örnek temel ve elektrot'),table([['Geometrik şerit boyu m',r.ringLength],['Çevre',r.continuous?'Kapalı':'Açık'],['Tek çubuk yaklaşık Ω',f(r.rod)]],['Kontrol','Değer']),el('p','Ring direnci ve çoklu elektrot etkileşimi hesaplanmaz.'));
 if(d.key==='types')p.append(el('h3','Seçilen topoloji: '+({single:'Tekil',star:'Yıldız',multiple:'Çoklu',mesh:'Ağ'}[state.topology])),el('p','Ortak düğüm ve bağlantı biçimi bir öğretim maketidir.'));
 if(d.key==='equipment')p.append(el('h3','Örnek şerit kesiti: '+r.area+' mm²'),el('p','Ölçek ve parça ayrımı öğretim amaçlıdır.'));
 if(app)p.append(el('h3','Sanal montaj '+state.stage+'/4'),el('p',r.accepted?'Örnek karar dizisi uygun; fiziksel kabul değildir.':'Süreklilik ve doğru adım bekleniyor.'));
 p.append(el('p',explainCalculation(state,r)));$('diagramNote').textContent='Temsilî 3D maket ve ayrı sanal hesap; gerçek montaj, ölçü, koruma koordinasyonu veya mevzuat uygunluğu değildir.';capture.disabled=!safe.checked||record.observations.length>=32;draw()}
 $('schematic').hidden=true;$('labTitle').textContent='Topraklama sanal eğitim tezgâhı';$('view').onchange=draw;$('zoom').oninput=draw;window.addEventListener('resize',draw);document.addEventListener('visibilitychange',()=>{if(document.hidden){state.power=false;stopVoice();update()}});window.addEventListener('pagehide',e=>{state.power=false;stopVoice();if(!e.persisted)renderer?.dispose()});window.addEventListener('pageshow',e=>{if(e.persisted)update()});try{renderer=P.create($('scene'),t=>$('renderStatus').textContent=t,M.geometry,()=>({target:.45}))}catch{$('renderStatus').textContent='3D erişilemiyor; hesap kullanılabilir.'}showObservations();update();
window.EDU_GUIDED_AUDIO.attach({show(i){$('cue').value=String(i);$('cue').onchange()},current:()=>Number($('cue').value)||0,cancel:stopVoice,voiceIds:{"repeat":"speak","pause":"pauseVoice","resume":"resumeVoice","stop":"stopVoice"}});$('voiceEnabled').onchange=stopVoice;for(const id of ['rate','volume'])$(id).onchange=stopVoice;
})();