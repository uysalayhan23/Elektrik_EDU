'use strict';
(function(){
 const D=window.EDU_BATCH,M=window.EDU_BATCH_MODEL,P=window.EDU_R28_PBR,$=id=>document.getElementById(id),el=(tag,t)=>{const n=document.createElement(tag);if(t!==undefined)n.textContent=t;return n};
 const d=D.find(x=>x.key===new URLSearchParams(location.search).get('lesson'))||D[0],state={key:d.key,kind:d.kind,stage:0,enabled:false,mode:'single',voltage:12,resistance:24,sw:[false,false,false,false,false],fault:'none',hours:2,hz:50,task:'dcU',instrument:'volt',meterMode:'DC',meterRange:20,accuracyClass:1.5,resolution:.01},fmt=n=>Number(n).toLocaleString('tr-TR',{maximumFractionDigits:3});
 let renderer=null,voice=null,storage=null,raw=null,record={version:1,lesson:d.id,answers:{},note:'',observations:[]},views=[];
 const key='Elektrik_EDU:'+d.id+':batch:v1';
 function validate(x){if(!x||x.version!==1||x.lesson!==d.id||typeof x.note!=='string'||x.note.length>4000||!x.answers||typeof x.answers!=='object'||Array.isArray(x.answers)||!Array.isArray(x.observations)||x.observations.length>32)throw Error('Yedek geçersiz.');const a={};for(const [k,v] of Object.entries(x.answers)){if(!/^(0|[1-9]\d*)$/.test(k)||!d.questions[Number(k)]||!Number.isInteger(v)||v<0||v>=d.questions[Number(k)][1].length)throw Error('Geçersiz cevap.');a[k]=v}const observations=x.observations.map(o=>{if(!Array.isArray(o)||o.length!==5||!o.every(v=>typeof v==='boolean'))throw Error('Geçersiz gözlem');return o.slice()});return {version:1,lesson:d.id,answers:a,note:x.note,observations}}
 try{storage=window.localStorage;raw=storage.getItem(key);if(raw!==null){if(raw.length>100000)throw Error('size');record=validate(JSON.parse(raw))}$('saveStatus').textContent='Tarayıcı çalışma kaydı hazır.'}catch{storage=null;$('saveStatus').textContent='Yerel kayıt açılamadı; eski veri silinmedi. JSON yedeği kullanılabilir.'}
 function save(){if(!storage)return;try{if(storage.getItem(key)!==raw)throw Error('conflict');const val=JSON.stringify(record);storage.setItem(key,val);raw=val;$('saveStatus').textContent='Cevap, not ve uygun gözlemler kaydedildi.'}catch{storage=null;$('saveStatus').textContent='Kayıt engelli veya çakışıyor; eski kayıt silinmedi. JSON yedeği al.'}}
 $('title').textContent=d.order+' · '+d.title;$('source').textContent='Temel Elektrik-Elektronik 9 · s. '+d.pages.join('–');$('goal').textContent=d.goal;$('bridge').textContent=d.bridge;document.title=d.title+' — Elektrik EDU';
 for(const x of D){const a=el('a',x.order+' '+x.title);a.href='lesson.html?lesson='+x.key;if(x===d)a.setAttribute('aria-current','page');$('nav').append(a)}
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
 if(d.kind==='review'){
  $('lab').hidden=true;const p=$('extra');p.append(el('h2','Yapılandırılmış kartlar'));for(const [name,opts,right] of d.grid){const f=el('fieldset'),legend=el('legend',name),result=el('p'),inputs=[];f.append(legend);opts.forEach(t=>{const l=el('label'),c=el('input');c.type='checkbox';inputs.push(c);l.append(c,document.createTextNode(' '+t));f.append(l)});const b=el('button','Kontrol et');b.onclick=()=>{const chosen=inputs.flatMap((x,i)=>x.checked?[i]:[]);result.textContent=JSON.stringify(chosen)===JSON.stringify(right)?'Doğru sınıflandırma.':'Seçimini yeniden değerlendir. Doğru grup: '+right.map(i=>opts[i]).join(', ')};f.append(b,result);p.append(f)}
  p.append(el('h2','Araç ve görev eşleştirme'));for(const [name,right] of d.matches){const l=el('label',name+' '),sel=el('select'),r=el('span');const opts=['Seç',...d.matches.map(x=>x[1]).sort((a,b)=>a.localeCompare(b,'tr'))];opts.forEach(t=>{const o=el('option',t);o.value=t;sel.append(o)});sel.onchange=()=>r.textContent=sel.value===right?' Doğru.':' Yeniden değerlendir.';l.append(sel,r);p.append(l)}
  p.append(el('h2','Vaka açıklamaları'));d.open.forEach(t=>p.append(el('p',t)));p.append(el('p','Açıklamaları aşağıdaki not alanında numaralayarak yaz. Kart ve eşleştirme seçimleri bu oturuma aittir; ana sorular ve notlar yedeklenir.'));return;
 }
 const ctl=$('controls');function select(label,values,initial,fn){const l=el('label',label+' '),s=el('select');for(const [v,t] of values){const o=el('option',t);o.value=String(v);s.append(o)}s.value=String(initial);s.onchange=()=>{fn(s.value);update()};l.append(s);ctl.append(l);return s}
 let energy=null,confirmations=[],switchInputs=[];
 function guard(){return confirmations.every(c=>c.checked)}
 if(d.kind==='project'){
  $('labTitle').textContent='3D işlem basamakları';select('Görünüm',d.stages.map((t,i)=>[i,t]),0,v=>state.stage=Number(v));$('message').textContent='Basamak seçimi yalnız parçanın temsili durumunu gösterir; gerçek işlemi çalıştırmaz.';
 }else{
  ['Bağlantı ve uygun yük değerlendirildi','Yalnız ideal düşük gerilimli sanal devre'].forEach(t=>{const l=el('label'),c=el('input');c.type='checkbox';confirmations.push(c);c.onchange=()=>{if(!guard())state.enabled=false;update()};l.append(c,document.createTextNode(' '+t));$('safety').append(l)});
  {select('Bağlantı',[['single','Tek yük'],['open','Açık devre'],['series','İki seri yük'],['parallel','İki paralel yük'],['short','Kaynak kısa devre arıza uyarısı']],state.mode,v=>{state.mode=v;state.enabled=false});select('Kaynak (V)',[[6,'6'],[12,'12'],[18,'18']],12,v=>{state.voltage=Number(v);state.enabled=false});select('Her yük (Ω)',[[12,'12'],[24,'24'],[48,'48']],24,v=>{state.resistance=Number(v);state.enabled=false});energy=el('button','Sanal enerjiyi ver / kes');energy.onclick=()=>{if(guard()&&state.mode!=='short')state.enabled=!state.enabled;update()};ctl.append(energy)}
  if(d.key==='quantities'){select('Enerji örneği süresi (saat)',[[.5,'0,5'],[1,'1'],[2,'2'],[4,'4']],2,v=>state.hours=Number(v));select('Bağımsız AC örneği (Hz)',[25,50,60,100].map(n=>[n,String(n)]),50,v=>state.hz=Number(v))}
  if(d.key==='terms'){select('Örnek ölçme alanı (V)',[10,20,50].map(n=>[n,'0–'+n]),20,v=>state.meterRange=Number(v));select('Analog doğruluk sınıfı',[.5,1,1.5,2.5].map(n=>[n,String(n)]),1.5,v=>state.accuracyClass=Number(v));select('Dijital çözünürlük (V)',[[.01,'0,01'],[.1,'0,1']],.01,v=>state.resolution=Number(v))}
  if(d.key==='meters'){select('Ölçme görevi',[['dcU','DC gerilim'],['acI','AC akım'],['res','Direnç'],['freq','AC frekans'],['power','DC güç'],['energy','AC enerji']],'dcU',v=>state.task=v);select('Örnek alet',[['volt','Voltmetre'],['amp','Ampermetre'],['ohm','Ohmmetre'],['multi','Multimetre'],['freq','Frekansmetre'],['watt','Wattmetre'],['energy','Elektrik sayacı'],['analyzer','Enerji analizörü']],'volt',v=>state.instrument=v);select('Ölçüm türü',[['DC','DC'],['AC','AC'],['OFF','Enerjisiz direnç']],'DC',v=>state.meterMode=v)}
 }
 function table(rows,heads){const t=el('table'),h=el('tr');heads.forEach(v=>h.append(el('th',v)));const thead=el('thead');thead.append(h);t.append(thead);const body=el('tbody');rows.forEach(row=>{const tr=el('tr');row.forEach(v=>tr.append(el('td',String(v))));body.append(tr)});t.append(body);return t}
 function compareObservations(a,b){const x=M.network(a),y=M.network(b),changed=a.flatMap((v,i)=>v!==b[i]?['S'+(i+1)]:[]),p=r=>r.loads.reduce((t,l)=>t+l.p,0);return 'Son − önceki: kaynak akımı farkı '+fmt(y.source-x.source)+' A; yük gücü farkı '+fmt(p(y)-p(x))+' W. '+(changed.length?'Değişen anahtarlar: '+changed.join(', ')+'.':'Anahtar durumları aynı.')+(changed.length>1?' Farkı tek anahtara bağlama.':'')+' İdeal devre modeli.'}
 function draw(){if(!renderer)return;try{renderer.draw(state,{...P.presets[$('view').value],distance:Number($('zoom').value)})}catch{$('renderStatus').textContent='3D çizim açılamadı; öğretim ve sayısal çözüm kullanılabilir.'}}
 function explainCalculation(s,r){
if(s.kind==='project')return 'Görünüm basamağı '+(s.stage+1)+' / 4. Seçim, tamamlanmış fiziksel işçilik değil, parçanın temsilî aşamasını gösterir. Ölçü ve bağlantı kontrolü ayrı değerlendirilir.';
if(r.warning)return 'İdeal kısa devrede R = 0 olduğundan U/R için sonlu akım belirlenemez. Bu sanal modelde enerji engellenir.';
const i=r.source??r.i,p=r.loads.reduce((n,x)=>n+x.p,0),u=s.enabled?(Number(s.voltage)):0;
let t='Kaynak gücü = U × I = '+fmt(u)+' × '+fmt(i)+' = '+fmt(u*i)+' W; yük güçleri toplamı '+fmt(p)+' W. '+(s.mode==='open'?'Açık devrede akım sıfırdır. ':'');
if(s.key==='quantities')t+=' Enerji, seçilen süre boyunca sabit güç varsayımıyla hesaplanır.';
if(s.key==='terms')t+=' Ölçü aleti hata sınırları seçilen örnek aralığa göre hesaplanır.';
return t+' İdeal modeldir; fiziksel ölçüm değildir.';}

function showCircuitDiagnostics(p,s){
 const d=M.simpleDiagnostics(s);
 p.append(el('h3','Sanal devre uçları'));
 if(d.blocked){p.append(el('p','Kaynak kısa devresi: eşdeğer direnç 0 Ω (ideal). Akım ve güç için sonlu değer yok; enerji verilmedi.'));return}
 p.append(table([['Kaynak uçları',fmt(d.sourceV)+' V'],['Anahtar uçları',fmt(d.switchV)+' V'],['Eşdeğer direnç',d.equivalentOhm===null?'Açık yol (∞ Ω)':fmt(d.equivalentOhm)+' Ω'],['Kaynak akımı',fmt(d.sourceA)+' A'],['Kaynak gücü',fmt(d.sourceW)+' W']],['Büyüklük','İdeal değer']));
 if(s.mode==='open'&&s.enabled)p.append(el('p','Akım sıfır, ancak açık anahtar uçlarında kaynak gerilimi var. Açık anahtar enerjisizlik kanıtı değildir.'));
 if(s.key!=='types')return;
 p.append(el('h3','Bağlantı ve açık arıza karşılaştırması'));
 const cases=M.topologyComparison(s);
 if(!cases.length){p.append(el('p','Karşılaştırma için güvenli sanal enerjiyi aç.'));return}
 p.append(el('p','Aşağıdaki ayrı ideal direnç devreleri seçili kaynak ve yük değerlerini kullanır; 3D sahnedeki tek devrenin ölçümü değildir. Açık arızalı yükün uçlarında gerilim bulunabilir.'));
 p.append(table(cases.map(c=>[c.label,c.req===null?'∞':fmt(c.req),fmt(c.sourceA),...['L1','L2','L3'].map(id=>{const l=c.loads.find(x=>x.id===id);return l?fmt(l.u)+' V / '+fmt(l.i)+' A'+(l.open?' (açık arıza)':''):'—'})]),['Devre','R eş (Ω)','I kaynak (A)','L1: U / I','L2: U / I','L3: U / I']));
}
function showFaultStudy(p,s){
 if(s.fault==='none')return;
 p.append(el('h3','Açık arıza karşılaştırması · '+s.fault));
 p.append(el('p','Ayrı sayısal senaryo; 3D sahne ve normal gözlem tablosu sağlam yükleri gösterir. Bu arıza gerçek bağlantıda oluşturulmaz.'));
 if(!s.enabled){p.append(el('p','Sanal enerjiyi açarak iki modeli karşılaştır.'));return}
 const f=M.faultStudy(s.sw,s.enabled,s.fault);
 const u=l=>l.u===null?'Belirsiz (yüzer düğüm)':fmt(Math.abs(l.u))+' V';
 p.append(table(f.before.loads.map(a=>{const b=f.after.loads.find(l=>l.id===a.id);return [a.id,fmt(a.p)+' W',fmt(b.p)+' W',u(b),b.open?'Açık arıza':b.p>1e-8?'Güç alıyor':'Güç almıyor']}),['Yük','Sağlam güç','Arızalı devrede güç','Arıza sonrası uç gerilimi','Durum']));
 p.append(el('p','Kaynak akımı: '+fmt(f.before.source)+' → '+fmt(f.after.source)+' A; toplam güç farkı '+fmt(f.deltaW)+' W. Açık arızalı yükte akım sıfır olsa da uç gerilimi olabilir.'));
}
function showQuantityStudy(p,s){
 const q=M.quantityStudy(s,s.hours,s.hz);
 p.append(el('h3','Elektriksel büyüklükleri birlikte oku'));
 if(q.dc)p.append(table([['U',fmt(q.dc.u),'V'],['I',fmt(q.dc.i),'A'],['R eş',q.dc.r===null?'∞':fmt(q.dc.r),'Ω'],['P',fmt(q.dc.p),'W'],['E',fmt(q.dc.wh),'Wh'],['E',q.dc.kwh.toLocaleString('tr-TR',{maximumFractionDigits:8}),'kWh']],['Sembol','Değer','Birim']));
 else p.append(el('p','Kaynak kısa devresi: DC hesap bloke.'));
 p.append(el('p','Sabit güçte süre '+fmt(q.hours)+' saat. Bağımsız AC frekans örneği: '+fmt(q.ac.hz)+' Hz → '+fmt(q.ac.periodMs)+' ms; DC sahneye AC uygulanmıyor.'));
}
function showMeterChoice(p,s){
 const q=M.measurementChoice(s.task,s.instrument,s.meterMode);
 p.append(el('h3','Ölçü aleti seçme çalışması'));
 p.append(el('p','Temsili alet sınıfları; gerçek cihazın işlevleri, girişleri ve güvenlik sınırları üretici kılavuzuyla doğrulanır. Bu bir ölçüm veya şebeke onayı değildir.'));
 p.append(el('p',q.name+' · '+q.unit+' · '+(q.ok?'Uygun örnek seçim.':(!q.toolOK?'Alet işlevi uygun değil. ':'')+(!q.modeOK?'Ölçüm türü uygun değil.':''))+' '+q.rule));
}
function showMeterTerms(p,s,r){
 p.append(el('h3','Ölçme alanı, çözünürlük ve doğruluk'));
 if(r.warning){p.append(el('p','Kısa devre engellendi; ölçüm sonucu üretilmedi.'));return}
 const q=M.meterTerms(Math.abs(r.loads[0]?.u||0),s.meterRange,s.accuracyClass,s.resolution);
 p.append(el('p','Örnek aletler: analog sınıf '+fmt(q.accuracyClass)+' (tam skala yüzdesi), dijital ±(%1 okuma + 2 basamak). Bunlar gerçek cihaz özellikleri değildir.'));
 p.append(table([['Ölçme alanı','0–'+fmt(q.range)+' V'],['Üst sınır',fmt(q.range)+' V'],['Çözünürlük',fmt(q.resolution)+' V'],['Analog hata sınırı','±'+fmt(q.analogLimit)+' V'],['Dijital gösterge',q.over?'OL (aralık dışı)':fmt(q.reading)+' V'],['Dijital hata sınırı',q.over?'—':'±'+fmt(q.digitalLimit)+' V'],['Örnek değer aralığı',q.over?'—':fmt(q.lower)+' … '+fmt(q.upper)+' V']],['Terim','Örnek değer']));
 p.append(el('p',q.over?'Aralık yetersiz; bu değer için sayısal okuma ve hata aralığı verilmez.':'Gösterge çözünürlüğü tek başına doğruluk değildir. Aralık uygunluğu güvenli giriş veya CAT uygunluğu anlamına gelmez.'));
}
function update(){const p=$('measure');p.replaceChildren();if(d.kind==='project'){p.append(el('p',d.stages[state.stage]+' · '+(state.stage===3?'Son biçim temsili; delik/bağlantı detayları imalat için kullanılmaz.':'Ham ölçüler kaynakla ilişkilidir; delik konumları temsili.')))}else{if(!guard()||state.mode==='short')state.enabled=false;energy.disabled=!guard()||state.mode==='short';energy.textContent=state.enabled?'Sanal enerjiyi kes':'Sanal enerjiyi ver';$('message').textContent=!guard()?'Önce iki sanal hazırlık kontrolünü değerlendir.':state.mode==='short'?'Kaynak kısa devresi: sanal enerji engellendi.':'Sanal enerji '+(state.enabled?'açık.':'kapalı.');const res=M.simple(state);if(res.warning)p.append(el('p',res.warning));else{p.append(el('p','Kaynak akımı: '+fmt(res.source??res.i)+' A · yük toplam gücü: '+fmt(res.loads.reduce((a,l)=>a+l.p,0))+' W'));p.append(table(res.loads.map(l=>[l.id,fmt(l.u),fmt(l.i),fmt(l.p),l.p>1e-8?'Güç alıyor':'Güç almıyor']),['Yük','U (V)','I (A)','P (W)','İdeal durum']));if(d.key==='meters')p.append(el('p','Gerilim: '+fmt(res.loads[0]?.u||0)+' V · kaynak akımı: '+fmt(res.i)+' A. Sayılar ideal modelden; gerçek cihaz ekranı değildir.'))}if(d.key==='elements'||d.key==='types')showCircuitDiagnostics(p,state);if(d.key==='five')showFaultStudy(p,state);if(d.key==='quantities')showQuantityStudy(p,state);if(d.key==='meters')showMeterChoice(p,state);if(d.key==='terms')showMeterTerms(p,state,res);p.append(el('p',explainCalculation(state,res)))}if(d.kind==='project')p.append(el('p',explainCalculation(state,null)));draw()}
 $('view').onchange=draw;$('zoom').oninput=draw;window.addEventListener('resize',draw);document.addEventListener('visibilitychange',()=>{if(document.hidden){state.enabled=false;stopVoice();update()}});window.addEventListener('pagehide',e=>{state.enabled=false;stopVoice();if(!e.persisted)renderer?.dispose()});window.addEventListener('pageshow',e=>{if(e.persisted)update()});
 try{renderer=P.create($('scene'),t=>$('renderStatus').textContent=t,M.geometry,()=>({target:.7}));}catch{$('renderStatus').textContent='3D erişilemiyor; sayısal çalışma kullanılabilir.'}showObservations();update();
window.EDU_GUIDED_AUDIO.attach({show(i){$('cue').value=String(i);$('cue').onchange()},current:()=>Number($('cue').value)||0,cancel(){stopVoice()},voiceIds:{"repeat":"speak","pause":"pauseVoice","resume":"resumeVoice","stop":"stopVoice"}});$('voiceEnabled').onchange=stopVoice;for(const id of ['rate','volume'])$(id).onchange=stopVoice;
})();
