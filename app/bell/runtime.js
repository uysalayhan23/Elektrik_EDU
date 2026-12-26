'use strict';
(function(){
 const D=window.EDU_BELL,M=window.EDU_BELL_MODEL,P=window.EDU_R28_PBR,$=id=>document.getElementById(id),el=(tag,t)=>{const n=document.createElement(tag);if(t!==undefined)n.textContent=t;return n};
 const d=D.find(x=>x.key===new URLSearchParams(location.search).get('lesson'))||D[0],state=M.initial(d.key),fmt=n=>Number(n).toLocaleString('tr-TR',{maximumFractionDigits:3});
 let renderer=null,voice=null,storage=null,raw=null,record={version:1,lesson:d.id,answers:{},note:'',observations:[]},views=[];
 const key='Elektrik_EDU:'+d.id+':bell:v1';
 function validate(x){if(!x||x.version!==1||x.lesson!==d.id||typeof x.note!=='string'||x.note.length>4000||!x.answers||typeof x.answers!=='object'||Array.isArray(x.answers)||!Array.isArray(x.observations)||x.observations.length>32)throw Error('Yedek geçersiz.');const a={};for(const [k,v] of Object.entries(x.answers)){if(!/^(0|[1-9]\d*)$/.test(k)||!d.questions[Number(k)]||!Number.isInteger(v)||v<0||v>=d.questions[Number(k)][1].length)throw Error('Geçersiz cevap.');a[k]=v}const observations=x.observations.map(o=>{if(!o||!Number.isInteger(o.variant)||o.variant<0||o.variant>(d.key==='basic'?3:['building','intercom'].includes(d.key)?2:0)||![8,12,24].includes(o.voltage)||!['none','supply','return','branch'].includes(o.fault)||!['power','protect','talk'].every(k=>typeof o[k]==='boolean')||!Array.isArray(o.buttons)||o.buttons.length!==10||!o.buttons.every(v=>typeof v==='boolean'))throw Error('Geçersiz gözlem');return {key:d.key,variant:o.variant,voltage:o.voltage,fault:o.fault,power:o.power,protect:o.protect,talk:o.talk,buttons:o.buttons.slice(),viewMode:'open'}});return {version:1,lesson:d.id,answers:a,note:x.note,observations}}
 try{storage=window.localStorage;raw=storage.getItem(key);if(raw!==null){if(raw.length>100000)throw Error('size');record=validate(JSON.parse(raw))}$('saveStatus').textContent='Tarayıcı çalışma kaydı hazır.'}catch{storage=null;$('saveStatus').textContent='Yerel kayıt açılamadı; eski veri silinmedi. JSON yedeği kullanılabilir.'}
 function save(){if(!storage)return;try{if(storage.getItem(key)!==raw)throw Error('conflict');const val=JSON.stringify(record);storage.setItem(key,val);raw=val;$('saveStatus').textContent='Cevap, not ve uygun gözlemler kaydedildi.'}catch{storage=null;$('saveStatus').textContent='Kayıt engelli veya çakışıyor; eski kayıt silinmedi. JSON yedeği al.'}}
 $('title').textContent=d.orderText+' · '+d.title;$('source').textContent='Temel Elektrik-Elektronik 9 · s. '+d.pages.join('–');$('goal').textContent=d.goal;$('bridge').textContent=d.bridge;document.title=d.title+' — Elektrik EDU';
 const prior=el('a','← Lamba ve armatür');prior.href='../install-apps/lesson.html?lesson=lamp';$('nav').append(prior);for(const x of D){const a=el('a',x.orderText+' '+x.title);a.href='lesson.html?lesson='+x.key;if(x===d)a.setAttribute('aria-current','page');$('nav').append(a)}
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




 const ctl=$('controls'),bar=el('div');bar.className='controls';let power,safe,keys=[];
 function release(){state.buttons.fill(false);keys.forEach(b=>b.setAttribute('aria-pressed','false'))}
 function select(title,opts,value,fn){const l=el('label',title+' '),s=el('select');for(const [v,t] of opts){const o=el('option',t);o.value=String(v);s.append(o)}s.value=String(value);s.onchange=()=>{release();fn(s.value);update()};l.append(s);ctl.append(l);return s}
 function flag(k,title){const l=el('label',title+' '),c=el('input');c.type='checkbox';c.checked=state[k];c.onchange=()=>{state[k]=c.checked;update()};l.append(c);ctl.append(l);return c}
 if(d.key==='basic'||['building','intercom'].includes(d.key)){const opts=d.key==='basic'?['Bir buton bir zil','Bir buton iki zil','İki buton bir zil','Kapı otomatiği']:['İki daire','Dört daire','İki daire ve bırakma maketi'];select('Devre',opts.map((v,i)=>[i,v]),0,v=>{state.variant=Number(v);state.power=false;power.checked=false;build()})}
 select('Sanal alıcı gerilimi (V)',[8,12,24].map(v=>[v,String(v)]),12,v=>{state.voltage=Number(v);state.power=false;power.checked=false});
 select('Arıza',[['none','Sağlam'],['supply','Besleme kopuk'],['return','Ortak dönüş kopuk'],['branch','İlk dal kopuk']],state.fault,v=>{state.fault=v;state.power=false;power.checked=false});
 select('Şema',[['open','Açık bağlantı'],['route','Kapalı güzergâh ilkesi']],state.viewMode,v=>state.viewMode=v);
 power=flag('power','Sanal enerji');flag('protect','Koruma yolu kapalı');if(d.key==='intercom')flag('talk','Görüşme isteği');
 safe=el('input');safe.type='checkbox';const lab=el('label');lab.append(safe,document.createTextNode(' Yalnız sanal düşük gerilim modeli olduğunu anladım.'));$('safety').append(lab);safe.onchange=()=>{if(!safe.checked){release();state.power=false;power.checked=false}update()};
 ctl.append(bar);
 function build(){bar.replaceChildren();keys=[];const c=M.config(state);for(const i of [...new Set(c.loads.flatMap(l=>l.buttons))].sort((a,b)=>a-b)){const t=c.building?(i<c.n?'Giriş '+(i+1):i<2*c.n?'Kat '+(i-c.n+1):'Bırakma '+(i-3)):'B'+(i+1),b=el('button',t);b.setAttribute('aria-pressed','false');const set=v=>{if(v&&!safe.checked)return;state.buttons[i]=v;b.setAttribute('aria-pressed',String(v));update()};b.onpointerdown=e=>{if(e.button===0){b.setPointerCapture(e.pointerId);set(true)}};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>set(false);b.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)set(true)}};b.onkeyup=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();set(false)}};b.onblur=()=>{if(state.buttons[i])set(false)};bar.append(b);keys.push(b)}}build();
 const capture=el('button','Çağrı örneğini kaydet');capture.onclick=()=>{if(!state.power||!safe.checked||record.observations.length>=32)return;const o={...state,buttons:state.buttons.slice()};if(!o.buttons.some(Boolean))o.buttons[M.config(state).loads[0].buttons[0]]=true;record.observations.push(o);showObservations();save();update()};ctl.append(capture);
 function table(rows,heads){const t=el('table'),head=el('thead'),h=el('tr'),b=el('tbody');heads.forEach(v=>{const x=el('th',v);x.scope='col';h.append(x)});head.append(h);t.append(head);rows.forEach(row=>{const tr=el('tr');row.forEach(v=>tr.append(el('td',String(v))));b.append(tr)});t.append(b);return t}
 function showObservations(){const p=$('observations');p.replaceChildren(el('h3','Kayıtlı gözlemler (en fazla 32)'));if(record.observations.length)p.append(table(record.observations.map((o,i)=>{const r=M.result(o);return [i+1,o.voltage,o.fault,o.buttons.flatMap((v,j)=>v?[j+1]:[]).join(', '),r.loads.filter(l=>l.on).map(l=>l.id).join(', ')||'Yok',fmt(r.current)]}),['No','V','Arıza','Buton indeksleri','Alıcılar','A']))}
 const ns='http://www.w3.org/2000/svg',svg=(t,a={},v)=>{const n=document.createElementNS(ns,t);for(const [k,x] of Object.entries(a))n.setAttribute(k,String(x));if(v!==undefined)n.textContent=v;return n};
 function schematic(r){const p=$('schematic');p.replaceChildren();const line=(x1,y1,x2,y2,col='#29485a',dash='')=>p.append(svg('line',{x1,y1,x2,y2,stroke:col,'stroke-width':3,'stroke-dasharray':dash})),txt=(x,y,t)=>p.append(svg('text',{x,y,fill:'#142a35','font-size':17,'text-anchor':'middle'},t)),rect=(x,y,w,h,t)=>{p.append(svg('rect',{x,y,width:w,height:h,rx:4,fill:'#f6f9fb',stroke:'#29485a','stroke-width':2}));txt(x+w/2,y+h/2+6,t)};
 const n=r.loads.length,ys=r.loads.map((_,i)=>70+i*(290/Math.max(n-1,1)));txt(400,25,'Sanal '+state.voltage+' V');
 if(state.viewMode==='route'){rect(25,175,130,60,'Kaynak');line(155,205,250,205,'#29485a','10 5');rect(250,175,100,60,'Buat');line(350,205,440,205,'#29485a','10 5');line(440,ys[0],440,Math.max(205,ys.at(-1)),'#29485a','10 5');for(let i=0;i<n;i++){line(440,ys[i],620,ys[i],'#29485a','10 5');rect(620,ys[i]-22,135,44,r.loads[i].id)}$('diagramNote').textContent='Kapalı güzergâh ilkesi; ayrıntılı boru iletken sayısı ve IEC çizim kabulü yok.';return}
 line(70,ys[0],70,ys.at(-1),'#29485a');line(730,ys[0],730,ys.at(-1),'#29485a');txt(70,ys[0]-25,'U1');txt(730,ys[0]-25,'U2');for(let i=0;i<n;i++){const y=ys[i],l=r.loads[i],col=l.on?'#28734d':'#29485a';if(state.key==='fuse'){
   line(70,y,98,y,col);
   line(122,y,145,y,col);
   p.append(svg('rect',{x:98,y:y-6,width:24,height:12,fill:'none',stroke:col,'stroke-width':2}));
   if(state.protect)line(98,y,122,y,col);
   else{line(98,y,106,y,col);line(114,y,122,y,col)}
   txt(110,y+24,state.protect?'F1 · Kapalı':'F1 · Açık');
  }else line(70,y,145,y,col);line(145,y,145,y+28*(l.buttons.length-1),col);line(410,y,410,y+28*(l.buttons.length-1),col);l.buttons.forEach((b,j)=>{const Y=y+28*j;line(145,Y,225,Y,col);line(265,Y,410,Y,col);line(225,Y,265,state.buttons[b]?Y:Y-14,col);txt(245,Y-17,'B'+(b+1))});line(410,y,515,y,col);rect(515,y-21,105,42,l.id);line(620,y,730,y,col);txt(675,y-10,fmt(l.i)+' A')}
 $('diagramNote').textContent=state.key==='fuse'
 ?'F1, buton ve alıcı ile aynı seri yol üzerinde. Açık F1, buton basılı olsa bile akımı keser. Arıza seçimi sayısal modeli etkiler.'
 :'İdeal alıcı dalları; aynı buton kimliği ortak kontağı temsil eder. Koruma ve arıza sayısal modelde etkindir. Üretici terminal şeması değildir.'}
 function draw(){if(!renderer)return;try{renderer.draw(state,{...P.presets[$('view').value],distance:Number($('zoom').value)})}catch{$('renderStatus').textContent='3D çizim açılamadı; hesap ve anlatım kullanılabilir.'}}
 function explainWeakCircuit(state, result){
  const load=result.loads[0];
  const reasons=[];
  if(!state.power)reasons.push('Sanal besleme kapalı');
  if(!state.protect)reasons.push('Koruma kontağı açık');
  const faults={supply:'Besleme hattı kesik',return:'Dönüş hattı kesik',branch:'Alıcı kolu kesik'};
  if(faults[state.fault])reasons.push(faults[state.fault]);
  if(!load.buttons.some(index=>state.buttons[index]))reasons.push('Buton bırakılmış');
  const diagnosis=load.on
   ?'Buton basılı ve akım yolu kapalı. Alıcı uçlarında '+fmt(load.u)+' V var ve alıcıdan '+fmt(load.i)+' A geçiyor.'
   :reasons.join('. ')+'. Alıcı uçlarında '+fmt(load.u)+' V ve alıcı akımı '+fmt(load.i)+' A.';
  return [
   'Kitap kapsamı · Zayıf akım tesisatında zil çağrı, diyafon ise haberleşme örneğidir.',
   'Özgün sanal deney · '+diagnosis
  ];
 }
 function explainBellButtons(state, result){
  const load=result.loads[0];
  const contacts=load.buttons.map(index=>'B'+(index+1)+' '+(state.buttons[index]?'kapalı':'açık'));
  const anyClosed=load.buttons.some(index=>state.buttons[index]);
  const cause=load.on
   ?'Kapalı kontak, ortak alıcıya akım yolu sağlıyor. İki buton da basılıyken alıcı akımı iki katına çıkmaz.'
   :anyClosed?'Kontak kapalı. Besleme, koruma veya hat durumu akımı engelliyor.'
   :'Her iki kontak açık. Buton bırakıldığında kontak yayla açılır.';
  return [
   'Kitap kapsamı · Normalde açık zil butonu basılınca kontağı kapatır, bırakılınca açar.',
   'Özgün sanal deney · '+contacts.join(', ')+'. '+cause+' Ortak alıcı akımı '+fmt(load.i)+' A.'
  ];
 }
 function explainTransformer(state, result){
  const secondaryVoltage=state.voltage;
  const primaryReference=230;
  const exampleRating=12;
  const turnsRatio=primaryReference/secondaryVoltage;
  const ratedCurrent=exampleRating/secondaryVoltage;
  return [
   'Kitap kapsamı · Zil trafosu alternatif gerilimle çalışır ve zil devresi için daha düşük alternatif gerilim sağlar.',
   'Özgün model · '+primaryReference+' V primer referansı ve '+secondaryVoltage+' V sekonder için N₁/N₂ = U₁/U₂ ≈ '+fmt(turnsRatio)+':1. Aynı primer geriliminde daha az sekonder sarımı daha düşük gerilim verir.',
   '12 VA örneğinde anma akımı S/U₂ = '+exampleRating+' / '+secondaryVoltage+' ≈ '+fmt(ratedCurrent)+' A. Bu değer örnek trafonun kapasitesini gösterir. 24 Ω ideal alıcının o anda çektiği akım '+fmt(result.current)+' A. Primer gerilimi yalnız hesapta kullanılır.'
  ];
 }
 function explainCalculation(s,r){
const n=r.loads.filter(x=>x.on).length,watts=r.loads.reduce((a,x)=>a+x.p,0);
let t='Modelde etkin alıcı '+n+' / '+r.loads.length+'. '+(r.live?'Besleme yolu etkin.':'Besleme veya dönüş yolu kesik.')+' Her etkin ideal alıcı için I = '+fmt(s.voltage)+' / 24 = '+fmt(s.voltage/24)+' A; toplam '+fmt(r.current)+' A, toplam güç '+fmt(watts)+' W.';
if(s.key==='intercom')t+=' Görüşme durumu '+(r.talk?'etkin':'etkin değil')+'; gerçek ses veya erişim protokolü yok.';
return t+' Yalnız sanal işlev ve güç hesabı.';}

function update(){if(!safe.checked){state.power=false;power.checked=false}power.disabled=!safe.checked;const r=M.result(state),p=$('measure');p.replaceChildren(el('h3','Toplam ideal akım: '+fmt(r.current)+' A'),table(r.loads.map(l=>[l.id,fmt(l.u),fmt(l.i),fmt(l.p),l.on?'Etkin':'Kapalı']),['Alıcı','V','A','W','Durum']));if(d.key==='trafo')p.append(...explainTransformer(state,r).map(line=>el('p',line)));if(d.key==='intercom')p.append(el('p',r.talk?'Sanal görüşme isteği etkin.':'Sanal görüşme yok. Gerçek ses/protokol yok.'));if(d.key==='fuse')p.append(
 el('p','Kitap kapsamı · Sigorta koruduğu devreye seri bağlanır ve aşırı akım koşulunda akım yolunu keser.'),
 el('p','Özgün sanal deney · F1 '+(state.protect?'kapalı':'açık')+'. Alıcı akımı '+fmt(r.current)+' A. F1 durumu elle seçilir. Açma süresi hesaplanmaz.')
 );if(d.key==='weak')p.append(...explainWeakCircuit(state,r).map(line=>el('p',line)));if(d.key==='button')p.append(...explainBellButtons(state,r).map(line=>el('p',line)));p.append(el('p',explainCalculation(state,r)));$('message').textContent='Butonu basılı tut ve bırak. 24 Ω ideal alıcı; gerçek zil sürücüsü, sigorta eğrisi veya kapı erişimi değildir.';capture.disabled=!safe.checked||!state.power||record.observations.length>=32;schematic(r);draw()}
 $('view').onchange=draw;$('zoom').oninput=draw;window.addEventListener('resize',draw);window.addEventListener('blur',()=>{release();update()});document.addEventListener('visibilitychange',()=>{if(document.hidden){state.power=false;power.checked=false;release();stopVoice();update()}});window.addEventListener('pagehide',e=>{state.power=false;release();stopVoice();if(!e.persisted)renderer?.dispose()});window.addEventListener('pageshow',e=>{if(e.persisted){power.checked=false;update()}});
 try{renderer=P.create($('scene'),t=>$('renderStatus').textContent=t,M.geometry,()=>({target:.55}));}catch{$('renderStatus').textContent='3D erişilemiyor; sayısal çalışma kullanılabilir.'}showObservations();update();
window.EDU_GUIDED_AUDIO.attach({show(i){$('cue').value=String(i);$('cue').onchange()},current:()=>Number($('cue').value)||0,cancel:stopVoice,voiceIds:{"repeat":"speak","pause":"pauseVoice","resume":"resumeVoice","stop":"stopVoice"}});$('voiceEnabled').onchange=stopVoice;for(const id of ['rate','volume'])$(id).onchange=stopVoice;
})();
