'use strict';
(function(){
 const D=window.EDU_INSTALL,M=window.EDU_INSTALL_MODEL,P=window.EDU_R28_PBR,$=id=>document.getElementById(id),el=(tag,t)=>{const n=document.createElement(tag);if(t!==undefined)n.textContent=t;return n};
 const d=D.find(x=>x.key===new URLSearchParams(location.search).get('lesson'))||D[0],state=M.initial(d.key),fmt=n=>Number(n).toLocaleString('tr-TR',{maximumFractionDigits:3});
 let renderer=null,voice=null,storage=null,raw=null,record={version:1,lesson:d.id,answers:{},note:'',observations:[]},views=[];
 const key='Elektrik_EDU:'+d.id+':install:v1';
 function validate(x){if(!x||x.version!==1||x.lesson!==d.id||typeof x.note!=='string'||x.note.length>4000||!x.answers||typeof x.answers!=='object'||Array.isArray(x.answers)||!Array.isArray(x.observations)||x.observations.length>32)throw Error('Yedek geçersiz.');const a={};for(const [k,v] of Object.entries(x.answers)){if(!/^(0|[1-9]\d*)$/.test(k)||!d.questions[Number(k)]||!Number.isInteger(v)||v<0||v>=d.questions[Number(k)][1].length)throw Error('Geçersiz cevap.');a[k]=v}const observations=x.observations.map(o=>{if(d.key!=='review'||!Array.isArray(o)||o.length!==10||!o.every(v=>typeof v==='boolean'))throw Error('Geçersiz gözlem');return o.slice()});return {version:1,lesson:d.id,answers:a,note:x.note,observations}}
 try{storage=window.localStorage;raw=storage.getItem(key);if(raw!==null){if(raw.length>100000)throw Error('size');record=validate(JSON.parse(raw))}$('saveStatus').textContent='Tarayıcı çalışma kaydı hazır.'}catch{storage=null;$('saveStatus').textContent='Yerel kayıt açılamadı; eski veri silinmedi. JSON yedeği kullanılabilir.'}
 function save(){if(!storage)return;try{if(storage.getItem(key)!==raw)throw Error('conflict');const val=JSON.stringify(record);storage.setItem(key,val);raw=val;$('saveStatus').textContent='Cevap, not ve uygun gözlemler kaydedildi.'}catch{storage=null;$('saveStatus').textContent='Kayıt engelli veya çakışıyor; eski kayıt silinmedi. JSON yedeği al.'}}
 $('title').textContent=d.orderText+' · '+d.title;$('source').textContent='Temel Elektrik-Elektronik 9 · s. '+d.pages.join('–');$('goal').textContent=d.goal;$('bridge').textContent=d.bridge;document.title=d.title+' — Elektrik EDU';
 const prior=el('a','← Elektrik sayacı');prior.href='../measurement/lesson.html?lesson=energy';$('nav').append(prior);for(const x of D){const a=el('a',x.orderText+' '+x.title);a.href='lesson.html?lesson='+x.key;if(x===d)a.setAttribute('aria-current','page');$('nav').append(a)}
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


 const ctl=$('controls'),ns='http://www.w3.org/2000/svg',svg=(t,attrs={},txt)=>{const n=document.createElementNS(ns,t);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));if(txt!==undefined)n.textContent=txt;return n};
 function select(k,title,opts){const l=el('label',title+' '),s=el('select');for(const [v,t] of opts){const o=el('option',t);o.value=String(v);s.append(o)}s.value=String(state[k]);s.onchange=()=>{state[k]=typeof state[k]==='number'?Number(s.value):s.value;update()};l.append(s);ctl.append(l)}
 function table(rows,heads){const t=el('table'),h=el('tr');heads.forEach(v=>{const th=el('th',v);th.scope='col';h.append(th)});const a=el('thead');a.append(h);t.append(a);const b=el('tbody');rows.forEach(row=>{const tr=el('tr');row.forEach(v=>tr.append(el('td',String(v))));b.append(tr)});t.append(b);return t}
 let predict=[],revealed=false,energy=null,capture=null;
 const p=$('measure'),sch=$('schematic');
 if(d.key==='review'){
  $('labTitle').textContent='Özgün 7 yük / 10 anahtar ağı';$('diagramNote').textContent='Bu özgün ağ kaynak sayfasındaki soru biçimini izler, kaynak çiziminin birebir çözümü değildir. Her yük 24 Ω, kaynak 12 V. S8 ve S9 bypass, S10 ortak düğüm bağlantısı.';
  for(let i=0;i<10;i++){const l=el('label','S'+(i+1)+' '),c=el('input');c.type='checkbox';c.onchange=()=>{state.sw[i]=c.checked;revealed=false;update()};l.append(c);ctl.append(l)}
  const safe=el('input');safe.type='checkbox';const l=el('label');l.append(safe,document.createTextNode(' Yalnız sanal 12 V direnç ağı olduğunu anladım.'));$('safety').append(l);safe.onchange=()=>{if(!safe.checked)state.enabled=false;revealed=false;update()};
  energy=el('button','Sanal enerjiyi ver');energy.onclick=()=>{if(safe.checked){state.enabled=!state.enabled;revealed=false;update()}};ctl.append(energy);
  const pred=el('fieldset');pred.append(el('legend','Hangi yükler güç alacak? Önce tahmin et.'));for(let i=0;i<7;i++){const l=el('label','L'+(i+1)+' '),c=el('input');c.type='checkbox';predict.push(c);c.onchange=()=>{revealed=false;update()};l.append(c);pred.append(l)}const reveal=el('button','Tahmini hesapla karşılaştır');reveal.onclick=()=>{revealed=true;update()};pred.append(reveal);$('safety').append(pred);
  capture=el('button','Anahtar durumunu kaydet');capture.onclick=()=>{if(!state.enabled||!revealed||record.observations.length>=32)return;record.observations.push(state.sw.slice());showObservations();save()};ctl.append(capture);
  const extra=$('extra');
  extra.append(el('h2','Özgün pekiştirme · Tanılayıcı karar ağacı'));
  const tree=[
   ['Açık devrede akım sıfır olabilir.',true,'Akım için kapalı bir yol gerekir. Açık kolda akım sıfır olsa da iki nokta arasında gerilim bulunabilir.'],
   ['Voltmetre paralel bağlanır.',true,'Voltmetre gerilimi, ölçülecek elemanın iki ayrı düğümü arasında okur.'],
   ['Pens iki zıt eşit akımda net sıfır görebilir.',true,'Pensin içinden geçen eşit gidiş ve dönüş akımları zıt yönlüdür. İşaretli toplamları sıfır olur.'],
   ['50 Hz periyot 20 ms’dir.',true,'Bir çevrim 1/50 saniye sürer. 0,02 s, 20 ms’ye eşittir.'],
   ['Akım girişi doğrudan kaynağa bağlanır.',false,'Akım ölçüm girişi düşük dirençlidir. Kaynağa paralel bağlanırsa kısa devre oluşabilir. Akım kanalı ölçülecek kola seri bağlanır.'],
   ['Güç katsayısı motor verimidir.',false,'Güç katsayısı aktif gücün görünür güce oranıdır. Motor verimi ise çıkıştaki mekanik gücün girişteki aktif güce oranıdır.'],
   ['Sayaç enerji biriktirir.',true,'Sayaç, güç kullanıldıkça tüketilen enerjiyi endekse ekler. Sabit güçte tüketim güç ile sürenin çarpımıdır.']
  ];
  const area=el('div'),feedback=el('p');
  feedback.setAttribute('role','status');
  let at=0,path=[],correct=0;
  function decision(moveFocus=false){
   area.replaceChildren();
   const heading=el('h3',at>=tree.length?'Çıkış '+(at-6):tree[at][0]);
   heading.tabIndex=-1;
   area.append(heading);
   if(at>=tree.length){
    area.append(el('p',correct+' / '+path.length+' karar doğru. '+path.join(' · ')));
    const retry=el('button','Yeniden dene');
    retry.type='button';
    retry.onclick=()=>{
     at=0;path=[];correct=0;
     feedback.textContent='';
     decision(true);
    };
    area.append(retry);
   }else{
    const [,right,reason]=tree[at];
    for(const v of [true,false]){
     const button=el('button',v?'Doğru':'Yanlış');
     button.type='button';
     button.onclick=()=>{
      const ok=v===right;
      if(ok)correct++;
      path.push((at+1)+': '+(ok?'doğru':'yanlış'));
      const result=ok?'Kararın doğru.':'Bu önerme '+(right?'doğru':'yanlış')+' olmalı.';
      feedback.textContent=result+' '+reason;
      at=2*at+(v?1:2);
      decision(true);
     };
     area.append(button);
    }
   }
   if(moveFocus)heading.focus();
  }
  extra.append(area,feedback);
  decision();
  window.reviewSafe=safe; // local page state only; no persisted safety flags
 }else{
  $('schematic').hidden=true;$('diagramNote').textContent='Ölçekli öğretim geometrisi: metal kesit alanı nominal, dış kılıf ve üretici ayrıntıları temsili. Kamera yakınlaştırması fiziksel ölçüleri değiştirmez.';
  if(d.key==='types')select('type','Kablo ailesi',Object.keys(M.specs).map(k=>[k,k==='DATA'?'CAT5e/CAT6 (4 çift)':k==='COAX'?'Koaksiyel':k]));
  else if(d.key!=='joints'){select('area','Metal kesiti (mm²)',[.5,.75,1.5,2.5,4,6].map(v=>[v,String(v)]));select('strands','İletken yapısı',[[1,'Tek tel'],[19,'19 tel (temsili)']])}
  if(d.key!=='joints'){const l=el('label','Boyuna kesit '),c=el('input');c.type='checkbox';c.checked=state.cut;c.onchange=()=>{state.cut=c.checked;update()};l.append(c);ctl.append(l)}
  if(d.key==='tools')select('stage','Hazırlama durumu',[['raw','Ham'],['stripped','Soyulmuş'],['damaged','Hasarlı'],['sleeve','Makaronlu']]);
  if(d.key==='joints'){select('joint','Bağlantı topolojisi',[['straight','Düz süreklilik'],['T','T dalı'],['terminal','Temsilî vidalı terminal']]);select('contact','Varsayılan temas direnci (Ω)',[[.001,'0,001'],[.01,'0,01'],[.1,'0,1'],[.5,'0,5']])}
  else select('length','Tek iletken uzunluğu (m)',[1,5,10,25,50].map(v=>[v,String(v)]));
  select('current','Varsayılan akım (A)',[.1,.5,1,2,5].map(v=>[v,String(v)]));
  if(d.key==='tools')$('message').textContent='Enerjisiz kablo durumlarını incele. Gerçek kesme, soyma, krimp ve ısıtma işlemi simüle edilmez.';
 }
 function showObservations(){const p=$('observations');p.replaceChildren();if(d.key!=='review')return;p.append(el('h3','Kayıtlı hesaplar (en fazla 32)'));if(record.observations.length)p.append(table(record.observations.map((sw,i)=>{const r=M.network(sw,true);return [i+1,sw.map((v,j)=>v?'S'+(j+1):null).filter(Boolean).join(', '),...r.loads.map(l=>fmt(l.p))]}),['No','Kapalı anahtarlar',...Array.from({length:7},(_,i)=>'L'+(i+1)+' W')]))}
 function draw(){if(!renderer)return;try{renderer.draw(d.key==='review'&&!revealed?{...state,enabled:false}:state,{...P.presets[$('view').value],distance:Number($('zoom').value)})}catch{$('renderStatus').textContent='3D çizim açılamadı; metin ve hesap kullanılabilir.'}}
 function explainStrandSection(s,r){
  const count=s.strands;
  const strandArea=r.area/count;
  const strandDiameter=r.d/Math.sqrt(count);
  const section=count===1
   ?'Tek yuvarlak telin metal alanı '+fmt(r.area)+' mm² ve çapı yaklaşık '+fmt(strandDiameter)+' mm.'
   :count+' eş telde tel başına metal alanı '+fmt(r.area)+' ÷ '+count+' ≈ '+fmt(strandArea)+' mm², tel çapı yaklaşık '+fmt(strandDiameter)+' mm. Yuvarlamadan önce bütün tellerin alanı toplam '+fmt(r.area)+' mm² eder.';
  return 'Özgün pekiştirme · '+section+' Aynı metal kesitinde tel sayısı değişse de ideal DC direnç hesabı değişmez. İzolasyon ve tel aralarındaki boşluklar metal alanına dahil değildir.';
 }
 function explainCableSelection(type){
  const spec=M.specs[type];
  const book={
   NYA:'NYA, sabit tesisat konusundaki tek damarlı örnektir.',
   NYAF:'NYAF, ince çok telli yapısıyla esnek tek damar örneğidir.',
   NYFAZ:'NYFAZ kordon tipi bir örnektir.',
   NYM:'NYM, dış kılıflı sabit tesisat kablosu örneğidir.',
   TTR:'NYMHY/TTR, esnek çok damarlı kablo örneğidir.',
   ZIL:'Zil teli, zayıf akım ve zil devresi konusuna örnektir.',
   DT8:'DT8, diyafon ve iletişim bağlantılarına örnektir.',
   DT12:'DT12, diyafon ve iletişim bağlantılarına örnektir.',
   TELEFON:'Telefon kablosu, ses ve sinyal iletimi konusuna örnektir.',
   COAX:'Koaksiyelde dielektrik, merkez iletken ile çevresindeki ekranı elektriksel olarak ayırır.',
   DATA:'Ağ kablosunda iletkenler bükümlü çiftler hâlindedir. CAT5e ve CAT6 sınıfı görünüşten belirlenemez.'
  };
  const model=spec.coax
   ?'Merkez iletken, dielektrik, ekran ve dış kılıf katmanlarına bak.'
   :spec.pair
    ?spec.n/2+' bükümlü çifti izle. Her çiftte iki yalıtılmış iletken var.'
    :spec.n+' damar ve damar başına '+spec.strands+' metal tel gösteriliyor.';
  return ['Kitap kapsamı · '+book[type], 'Özgün kesit modeli · '+model+' Ölçüler ve yapı bu örneğe aittir.'];
 }
 function explainPreparation(s,r){
  const states={
   raw:'Yalıtım iletkenin ucunu örtüyor.',
   stripped:'Uçta yalıtım kaldırılmış. Metal kesiti korunuyor.',
   damaged:'Uçta kopmuş teller gösteriliyor. Model, hesabın tüm uzunluğunda metal kesitinin yüzde 20 azaldığını varsayıyor.',
   sleeve:'Uçta ek yalıtım kılıfı gösteriliyor. Metal kesiti korunuyor.'
  };
  const lines=[
   'Kitap kapsamı · Kablo soyucu yalıtımı kaldırır, uygun krimp pensesi yüksük veya pabucu sıkar.',
   'Özgün sanal hazırlama · '+states[s.stage]
  ];
  if(s.stage==='damaged'){
   const intact=M.calc({...s,stage:'stripped'});
   lines.push('Aynı uzunlukta sağlam kesit '+fmt(intact.remaining)+' mm² ve direnç '+fmt(intact.r)+' Ω. Azaltılmış kesit '+fmt(r.remaining)+' mm² ve direnç '+fmt(r.r)+' Ω. Bu varsayımda direnç yüzde 25 artar. Gerçek kablonun ucundaki yerel hasarın direnci bu örnekten çıkarılamaz.');
  }
  return lines;
 }
 function explainJoint(s,r){
  const book={
   straight:'Düz ek aynı doğrultudaki iletkenleri birleştirir. Çift düz eki de ayrı bir ek düzeni olarak gösterir.',
   T:'T ek ana iletkenden bir dal alır. Düğümlü T ve çift T, dal bağlantısının farklı ek düzenleridir.',
   terminal:'Klemens iletkeni sıkıştırarak bağlar. Uygun yüksük veya pabuç uç hazırlığını destekler. Konnektör ayrılabilir bağlantı sağlar; makaron yalıtır.'
  };
  return ['Kitap kapsamı · '+book[s.joint],
   'Özgün temas modeli · '+(s.joint==='terminal'?'Vidalı terminal':'Sanal ek')+' için tek eşdeğer temas direnci varsayılır. Çizim bağlantı fikrini gösterir; gerçek ek veya sıkma talimatı değildir.',
   'Aynı '+fmt(s.current)+' A akımda temas üzerindeki gerilim düşümü '+Number(s.current*s.contact).toLocaleString('tr-TR',{maximumFractionDigits:6})+' V olur. Direnç iki katına çıkarsa akım sabitken kayıp da iki katına çıkar.'];
 }
 function explainCalculation(s,r){
if(s.key==='review'){const total=r.loads.reduce((n,x)=>n+x.p,0),u=s.enabled?12:0;return 'Güç kontrolü: U × I = '+fmt(u)+' × '+fmt(r.source)+' = '+fmt(u*r.source)+' W. Yedi ideal yükün güç toplamı '+fmt(total)+' W; fark '+fmt(u*r.source-total)+' W. Bu karşılaştırma yalnız tahmin açıldıktan sonra gösterilir.'}
if(s.key==='joints')return 'Temas kaybı = I² × R temas = '+fmt(s.current)+'² × '+fmt(s.contact)+' = '+fmt(r.contactLoss)+' W. Aynı akımda temas direnci büyürse kayıp aynı oranda artar; sıcaklık hesabı değildir.';
return 'R = ρL/A = 0,01724 × '+fmt(s.length)+' / '+fmt(r.remaining)+' = '+fmt(r.r)+' Ω. ΔU = I × R = '+fmt(s.current)+' × '+fmt(r.r)+' = '+fmt(r.drop)+' V. P = I²R = '+fmt(r.loss)+' W. '+(r.remaining<r.area?'Hesapta azaltılmış etkin kesit kullanıldı. ':'')+'Tek bakır iletken modeli; gidiş-dönüş toplamı veya akım taşıma sınırı değildir.';}

function update(){p.replaceChildren();if(d.key==='review'){if(!window.reviewSafe.checked)state.enabled=false;energy.disabled=!window.reviewSafe.checked;energy.textContent=state.enabled?'Sanal enerjiyi kes':'Sanal enerjiyi ver';capture.disabled=!state.enabled||!revealed||record.observations.length>=32;
  sch.replaceChildren();const nodes={P:[70,45],A:[160,45],B:[275,45],C:[390,45],D:[505,45],E:[275,190],F:[390,190],G:[505,190],H:[275,335],I:[390,335],J:[505,335],K:[620,335],N:[735,190]};const line=(a,b,color)=>sch.append(svg('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],stroke:color,'stroke-width':3}));const label=(x,y,t)=>sch.append(svg('text',{x,y,'font-size':15,fill:'#142a35','text-anchor':'middle'},t));
  function edge(a,b,t,on,load=false,bypass=false){const A=nodes[a],B=nodes[b],dx=B[0]-A[0],dy=B[1]-A[1],len=Math.hypot(dx,dy),x=(A[0]+B[0])/2,y=(A[1]+B[1])/2;if(bypass){const z=y-32;line(A,[A[0],z],'#385c70');line(B,[B[0],z],'#385c70');const h=15;line([A[0],z],[x-h,z],'#385c70');line([x+h,z],[B[0],z],'#385c70');line([x-h,z],[x+h,on?z:z-12],'#385c70');label(x,z-10,t);return}const h=load?19:15,L=[x-dx/len*h,y-dy/len*h],R=[x+dx/len*h,y+dy/len*h];line(A,L,'#385c70');line(R,B,'#385c70');if(load){sch.append(svg('circle',{cx:x,cy:y,r:19,fill:'#fff',stroke:'#385c70','stroke-width':2}));label(x,y+5,t)}else{line(L,on?R:[R[0]-dy/len*12,R[1]+dx/len*12],'#385c70');label(x,y-10,t)}}
  M.swEdges.forEach(([a,b],i)=>edge(a,b,'S'+(i+1),state.sw[i],false,i===7||i===8));M.loadEdges.forEach(([a,b],i)=>edge(a,b,'L'+(i+1),true,true));for(const [k,[x,y]] of Object.entries(nodes)){sch.append(svg('circle',{cx:x,cy:y,r:4,fill:'#203744'}));label(x,y+20,k)}label(80,400,'P: +12 V');label(700,400,'N: 0 V');$('message').textContent='P ve N kaynak uçlarıdır. Şema bağlantı grafiğidir; kesişen çizgiler yalnız ortak harfli düğümde bağlıdır.';
  if(revealed){const r=M.network(state.sw,state.enabled);p.append(el('p','Kaynak akımı: '+fmt(r.source)+' A'));p.append(table(r.loads.map((l,i)=>[l.id,fmt(l.u),fmt(l.i),fmt(l.p),predict[i].checked===(l.p>1e-9)?'Tahmin doğru':'Tahmini gözden geçir']),['Yük','V','A','W','Tahmin']));p.append(el('p',explainCalculation(state,r)))}else p.append(el('p','Önce tahminini işaretle, sonra hesapla karşılaştır. 3D göstergeler hesap açıklanana kadar nötr.'))
 }else{const r=M.calc(state);p.append(el('p',explainCalculation(state,r)));
  if(d.key==='structure')p.append(el('p',explainStrandSection(state,r)));
  if(d.key==='types')p.append(...explainCableSelection(state.type).map(text=>el('p',text)));
  if(d.key==='tools')p.append(...explainPreparation(state,r).map(text=>el('p',text)));
  if(d.key==='joints')p.append(...explainJoint(state,r).map(text=>el('p',text)));else{p.append(table([[fmt(r.area),fmt(r.d),fmt(r.r),fmt(r.drop),fmt(r.loss)]],['Nominal mm²','Eşdeğer katı tel çapı mm','İdeal Ω','Düşüm V','Kayıp W']));p.append(el('p','Bakır 20 °C, tek iletken, R=ρL/A. Gerçek kablo akım kapasitesi hesaplanmaz. '+(d.key==='tools'&&state.stage==='damaged'?'Tabloda nominal alan gösterilir; direnç hesabında azaltılmış alan kullanılır.':'Damar başına nominal alan.')));if(d.key==='types'&&['COAX','DATA'].includes(state.type))p.append(el('p','Sinyal kablosunun empedansı ve iletim kalitesi bu DC metal direnciyle belirlenmez.'))}}
 draw()}
 $('view').onchange=draw;$('zoom').oninput=draw;window.addEventListener('resize',draw);document.addEventListener('visibilitychange',()=>{if(document.hidden){state.enabled=false;revealed=false;stopVoice();update()}});window.addEventListener('pagehide',e=>{state.enabled=false;stopVoice();if(!e.persisted)renderer?.dispose()});window.addEventListener('pageshow',e=>{if(e.persisted)update()});
 try{renderer=P.create($('scene'),t=>$('renderStatus').textContent=t,M.geometry,()=>({target:.65}));}catch{$('renderStatus').textContent='3D erişilemiyor; sayısal çalışma kullanılabilir.'}showObservations();update();
window.EDU_GUIDED_AUDIO.attach({show(i){$('cue').value=String(i);$('cue').onchange()},current:()=>Number($('cue').value)||0,cancel:stopVoice,voiceIds:{"repeat":"speak","pause":"pauseVoice","resume":"resumeVoice","stop":"stopVoice"}});$('voiceEnabled').onchange=stopVoice;for(const id of ['rate','volume'])$(id).onchange=stopVoice;
})();
